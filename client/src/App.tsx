import { useEffect, useMemo, useState } from 'react';
import {
  useInfiniteQuery,
  useMutation,
  useQueryClient
} from '@tanstack/react-query';
import { createTodo, deleteTodo, fetchTodos, toggleTodo, updateTodo } from './api/todos';
import type { Todo, TodoFilters, TodoPayload } from './types/todo';
import { TodoComposer } from './components/TodoComposer';
import { TodoList } from './components/TodoList';
import './App.css';

function App() {
  const queryClient = useQueryClient();
  const [filters, setFilters] = useState<TodoFilters>({ status: 'all', search: '' });
  const [searchInput, setSearchInput] = useState('');
  const [busyIds, setBusyIds] = useState<Set<string>>(new Set());
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);

  const doneFilter = filters.status === 'all' ? undefined : filters.status === 'done';

  const todosQuery = useInfiniteQuery({
    queryKey: ['todos', filters],
    queryFn: ({ pageParam }) =>
      fetchTodos({
        cursor: pageParam,
        limit: 20,
        done: doneFilter,
        search: filters.search
      }),
    getNextPageParam: (lastPage) => (lastPage.hasMore ? lastPage.nextCursor ?? undefined : undefined),
    initialPageParam: undefined
  });

  const todos = useMemo(() => {
    if (!todosQuery.data) return [];
    return todosQuery.data.pages.flatMap((page) => page.data);
  }, [todosQuery.data]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFilters((prev) => (prev.search === searchInput ? prev : { ...prev, search: searchInput }));
    }, 300);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const setBusy = (id: string, value: boolean) => {
    setBusyIds((prev) => {
      const next = new Set(prev);
      if (value) {
        next.add(id);
      } else {
        next.delete(id);
      }
      return next;
    });
  };

  const invalidateTodos = () => queryClient.invalidateQueries({ queryKey: ['todos'] });

  const createMutation = useMutation({
    mutationFn: createTodo,
    onSuccess: () => invalidateTodos()
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: Partial<TodoPayload> }) =>
      updateTodo(id, payload),
    onMutate: ({ id }) => setBusy(id, true),
    onSuccess: (_data, variables) => {
      setBusy(variables.id, false);
      invalidateTodos();
      setEditingTodo(null);
    },
    onError: (_err, variables) => setBusy(variables.id, false)
  });

  const toggleMutation = useMutation({
    mutationFn: (id: string) => toggleTodo(id),
    onMutate: (id) => setBusy(id, true),
    onSuccess: (_data, id) => {
      setBusy(id, false);
      invalidateTodos();
    },
    onError: (_err, id) => setBusy(id, false)
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteTodo(id),
    onMutate: (id) => setBusy(id, true),
    onSuccess: (_data, id) => {
      setBusy(id, false);
      invalidateTodos();
    },
    onError: (_err, id) => setBusy(id, false)
  });

  const handleToggle = (todo: Todo) => {
    toggleMutation.mutate(todo.id);
  };

  const handleDelete = (todo: Todo) => {
    if (!window.confirm('Delete this TODO?')) return;
    deleteMutation.mutate(todo.id);
  };

  const handleEdit = (todo: Todo) => setEditingTodo(todo);

  const handleCreate = async (payload: { title: string; description?: string }) => {
    await createMutation.mutateAsync(payload);
  };

  const handleUpdate = async (payload: { title: string; description?: string }) => {
    if (!editingTodo) return;
    await updateMutation.mutateAsync({ id: editingTodo.id, payload });
  };

  const loading = todosQuery.isLoading;
  const errorMessage = todosQuery.error instanceof Error ? todosQuery.error.message : null;
  const createError = createMutation.error instanceof Error ? createMutation.error.message : null;
  const updateError = updateMutation.error instanceof Error ? updateMutation.error.message : null;

  return (
    <div className="app-shell">
      <header>
        <h1>Full-stack TODO (React + Express + MongoDB)</h1>
        <p>Full-stack demo with pagination and MongoDB.</p>
      </header>

      <section className="control-panel">
        <div className="filters">
          <button
            className={filters.status === 'all' ? 'active' : ''}
            onClick={() =>
              setFilters((prev) => (prev.status === 'all' ? prev : { ...prev, status: 'all' }))
            }
          >
            All
          </button>
          <button
            className={filters.status === 'active' ? 'active' : ''}
            onClick={() =>
              setFilters((prev) => (prev.status === 'active' ? prev : { ...prev, status: 'active' }))
            }
          >
            Active
          </button>
          <button
            className={filters.status === 'done' ? 'active' : ''}
            onClick={() =>
              setFilters((prev) => (prev.status === 'done' ? prev : { ...prev, status: 'done' }))
            }
          >
            Completed
          </button>
        </div>
        <input
          type="search"
          placeholder="Search TODOs"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
        />
      </section>

      {errorMessage ? <p className="error">{errorMessage}</p> : null}

      <div className="grid">
        <TodoComposer
          onSubmit={handleCreate}
          loading={createMutation.isPending}
          serverError={createError}
        />
        {editingTodo ? (
          <TodoComposer
            mode="edit"
            initialTodo={editingTodo}
            onSubmit={handleUpdate}
            loading={updateMutation.isPending}
            onCancel={() => setEditingTodo(null)}
            serverError={updateError}
          />
        ) : null}
      </div>

      {loading ? (
        <p>Loading TODOs…</p>
      ) : (
        <TodoList
          todos={todos}
          onToggle={handleToggle}
          onDelete={handleDelete}
          onEdit={handleEdit}
          hasMore={Boolean(todosQuery.hasNextPage)}
          loadMore={() => todosQuery.fetchNextPage()}
          loadingMore={todosQuery.isFetchingNextPage}
          busyIds={busyIds}
        />
      )}
    </div>
  );
}

export default App;

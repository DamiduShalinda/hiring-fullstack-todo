import type { Todo } from '../types/todo';
import { TodoItem } from './TodoItem';

interface TodoListProps {
  todos: Todo[];
  onToggle: (todo: Todo) => void;
  onDelete: (todo: Todo) => void;
  onEdit: (todo: Todo) => void;
  hasMore: boolean;
  loadMore: () => void;
  loadingMore: boolean;
  busyIds: Set<string>;
}

export function TodoList({
  todos,
  onToggle,
  onDelete,
  onEdit,
  hasMore,
  loadMore,
  loadingMore,
  busyIds
}: TodoListProps) {
  return (
    <section>
      {todos.length === 0 ? (
        <p className="empty-state">No TODOs found. Try adding one!</p>
      ) : (
        <div className="todo-list">
          {todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={onToggle}
              onDelete={onDelete}
              onEdit={onEdit}
              busy={busyIds.has(todo.id)}
            />
          ))}
        </div>
      )}
      {hasMore && (
        <button className="secondary full-width" onClick={loadMore} disabled={loadingMore}>
          {loadingMore ? 'Loading…' : 'Load more'}
        </button>
      )}
    </section>
  );
}

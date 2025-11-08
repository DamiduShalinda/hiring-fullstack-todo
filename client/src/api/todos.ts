import { apiFetch } from '../lib/api';
import type { PaginatedTodos, Todo, TodoPayload } from '../types/todo';

interface FetchParams {
  cursor?: string;
  limit?: number;
  done?: boolean;
  search?: string;
}

export async function fetchTodos(params: FetchParams): Promise<PaginatedTodos> {
  return apiFetch<PaginatedTodos>('/todos', {
    method: 'GET',
    query: {
      cursor: params.cursor,
      limit: params.limit ?? 20,
      done: params.done,
      search: params.search
    }
  });
}

export async function createTodo(payload: TodoPayload): Promise<Todo> {
  return apiFetch<Todo>('/todos', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
}

export async function updateTodo(id: string, payload: Partial<TodoPayload>): Promise<Todo> {
  return apiFetch<Todo>(`/todos/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload)
  });
}

export async function toggleTodo(id: string): Promise<Todo> {
  return apiFetch<Todo>(`/todos/${id}/done`, {
    method: 'PATCH'
  });
}

export async function deleteTodo(id: string): Promise<void> {
  await apiFetch<void>(`/todos/${id}`, { method: 'DELETE' });
}

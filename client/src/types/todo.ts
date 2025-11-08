export interface Todo {
  id: string;
  title: string;
  description?: string;
  done: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface PaginatedTodos {
  data: Todo[];
  nextCursor: string | null;
  hasMore: boolean;
}

export interface TodoFilters {
  status: 'all' | 'active' | 'done';
  search: string;
}

export interface TodoPayload {
  title: string;
  description?: string;
}

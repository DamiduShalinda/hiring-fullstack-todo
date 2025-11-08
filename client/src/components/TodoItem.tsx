import type { Todo } from '../types/todo';

interface TodoItemProps {
  todo: Todo;
  onToggle: (todo: Todo) => void;
  onDelete: (todo: Todo) => void;
  onEdit: (todo: Todo) => void;
  busy?: boolean;
}

export function TodoItem({ todo, onToggle, onDelete, onEdit, busy = false }: TodoItemProps) {
  return (
    <article className={`todo-item ${todo.done ? 'done' : ''}`}>
      <div>
        <label className="toggle">
          <input
            type="checkbox"
            checked={todo.done}
            onChange={() => onToggle(todo)}
            disabled={busy}
          />
          <span></span>
        </label>
        <div className="content">
          <h3>{todo.title}</h3>
          {todo.description ? <p>{todo.description}</p> : null}
          <small>
            Updated {new Date(todo.updatedAt).toLocaleString()} • Created{' '}
            {new Date(todo.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </small>
        </div>
      </div>
      <div className="item-actions">
        <button className="secondary" onClick={() => onEdit(todo)} disabled={busy}>
          Edit
        </button>
        <button className="danger" onClick={() => onDelete(todo)} disabled={busy}>
          Delete
        </button>
      </div>
    </article>
  );
}

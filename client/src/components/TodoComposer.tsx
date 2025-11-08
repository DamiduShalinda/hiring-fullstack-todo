import { useEffect, useState } from 'react';
import type { Todo } from '../types/todo';
import { todoSchema, type TodoFormData } from '../validation/todo';

interface TodoComposerProps {
  mode?: 'create' | 'edit';
  onSubmit: (payload: TodoFormData) => Promise<void> | void;
  initialTodo?: Todo;
  loading?: boolean;
  onCancel?: () => void;
  serverError?: string | null;
}

const defaultState: TodoFormData = { title: '', description: undefined };

export function TodoComposer({
  mode = 'create',
  onSubmit,
  initialTodo,
  loading = false,
  onCancel,
  serverError
}: TodoComposerProps) {
  const [form, setForm] = useState<TodoFormData>(defaultState);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (initialTodo) {
      setForm({
        title: initialTodo.title,
        description: initialTodo.description ?? ''
      });
    } else {
      setForm(defaultState);
    }
  }, [initialTodo]);

  const handleChange = (field: keyof TodoFormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    const parsed = todoSchema.safeParse(form);
    if (!parsed.success) {
      setError(parsed.error.errors[0]?.message ?? 'Validation error');
      return;
    }
    await onSubmit(parsed.data);
    if (mode === 'create') {
      setForm(defaultState);
    }
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>{mode === 'create' ? 'Create a TODO' : 'Edit TODO'}</h2>
      <label>
        Title
        <input
          type="text"
          name="title"
          maxLength={160}
          value={form.title}
          onChange={(e) => handleChange('title', e.target.value)}
          placeholder="Pay rent"
          required
        />
      </label>
      <label>
        Description
        <textarea
          name="description"
          value={form.description ?? ''}
          onChange={(e) => handleChange('description', e.target.value)}
          placeholder="Optional details"
          rows={3}
        />
      </label>
      {error ? <p className="form-error">{error}</p> : null}
      {!error && serverError ? <p className="form-error">{serverError}</p> : null}
      <div className="form-actions">
        {onCancel && (
          <button type="button" className="secondary" onClick={onCancel} disabled={loading}>
            Cancel
          </button>
        )}
        <button type="submit" disabled={loading}>
          {loading ? 'Saving…' : mode === 'create' ? 'Add TODO' : 'Save Changes'}
        </button>
      </div>
    </form>
  );
}

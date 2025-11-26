'use client';
import React, { useState } from 'react';
import classNames from 'classnames';

export type TodoLite = { id: string; title: string; completed: boolean };

type Props = {
  todo: TodoLite;
  onToggle(id: string): void;
  onDelete(id: string): void;
  onEdit(id: string, title: string): void;
};

export function TodoItem({ todo, onToggle, onDelete, onEdit }: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(todo.title);

  const commit = () => {
    const next = draft.trim();
    if (next.length === 0) {
      onDelete(todo.id);
    } else if (next !== todo.title) {
      onEdit(todo.id, next);
    }
    setIsEditing(false);
  };

  return (
    <li className="flex items-center gap-3 py-2">
      <input
        type="checkbox"
        className="h-4 w-4 rounded border-gray-300 text-blue-600"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        aria-label={`Toggle ${todo.title}`}
      />

      {isEditing ? (
        <input
          className="input flex-1"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={commit}
          onKeyDown={(e) => {
            if (e.key === 'Enter') commit();
            if (e.key === 'Escape') {
              setDraft(todo.title);
              setIsEditing(false);
            }
          }}
          autoFocus
        />
      ) : (
        <button
          className={classNames('flex-1 text-left', {
            'line-through text-gray-400': todo.completed,
          })}
          onDoubleClick={() => setIsEditing(true)}
          aria-label={`Edit ${todo.title}`}
        >
          {todo.title}
        </button>
      )}

      <button
        className="btn btn-secondary"
        onClick={() => setIsEditing(true)}
        aria-label={`Edit ${todo.title}`}
      >
        Edit
      </button>
      <button
        className="btn bg-red-600 text-white hover:bg-red-700"
        onClick={() => onDelete(todo.id)}
        aria-label={`Delete ${todo.title}`}
      >
        Delete
      </button>
    </li>
  );
}

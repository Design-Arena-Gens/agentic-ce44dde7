'use client';
import React, { useEffect, useMemo, useState } from 'react';
import { loadFromStorage, saveToStorage } from '../lib/storage';
import { TodoItem, TodoLite } from './TodoItem';
import classNames from 'classnames';

type Todo = TodoLite & { createdAt: number };

type Filter = 'all' | 'active' | 'completed';
const STORAGE_KEY = 'todos-v1';

export function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>(
    () => loadFromStorage<Todo[]>(STORAGE_KEY, [])
  );
  const [filter, setFilter] = useState<Filter>('all');
  const [input, setInput] = useState('');

  useEffect(() => {
    saveToStorage(STORAGE_KEY, todos);
  }, [todos]);

  const remaining = useMemo(
    () => todos.filter((t) => !t.completed).length,
    [todos]
  );

  const filteredTodos = useMemo(() => {
    switch (filter) {
      case 'active':
        return todos.filter((t) => !t.completed);
      case 'completed':
        return todos.filter((t) => t.completed);
      default:
        return todos;
    }
  }, [todos, filter]);

  function addTodo(title: string) {
    const t = title.trim();
    if (!t) return;
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      title: t,
      completed: false,
      createdAt: Date.now(),
    };
    setTodos((prev) => [newTodo, ...prev]);
    setInput('');
  }

  function toggleTodo(id: string) {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }

  function deleteTodo(id: string) {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }

  function editTodo(id: string, title: string) {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, title } : t)));
  }

  function clearCompleted() {
    setTodos((prev) => prev.filter((t) => !t.completed));
  }

  return (
    <div className="card">
      <h1 className="mb-6 text-2xl font-semibold">To-Do List</h1>

      <div className="mb-4 flex gap-2">
        <input
          className="input flex-1"
          placeholder="What needs to be done?"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addTodo(input)}
          aria-label="New todo"
        />
        <button
          className="btn btn-primary"
          onClick={() => addTodo(input)}
          disabled={input.trim().length === 0}
        >
          Add
        </button>
      </div>

      <div className="mb-4 flex items-center justify-between">
        <div className="text-sm text-gray-600">
          {remaining} item{remaining !== 1 ? 's' : ''} left
        </div>
        <div className="flex gap-2">
          {(['all', 'active', 'completed'] as Filter[]).map((f) => (
            <button
              key={f}
              className={classNames('btn btn-secondary', {
                '!bg-blue-600 !text-white hover:!bg-blue-700': filter === f,
              })}
              onClick={() => setFilter(f)}
            >
              {f[0].toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <ul className="divide-y divide-gray-200">
        {filteredTodos.length === 0 ? (
          <li className="py-6 text-center text-sm text-gray-500">
            No todos to show
          </li>
        ) : (
          filteredTodos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
              onEdit={editTodo}
            />
          ))
        )}
      </ul>

      <div className="mt-6 flex justify-end">
        <button
          className="btn btn-secondary"
          onClick={clearCompleted}
          disabled={!todos.some((t) => t.completed)}
        >
          Clear completed
        </button>
      </div>
    </div>
  );
}

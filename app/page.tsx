"use client";

import { useEffect, useState } from "react";

type Todo = {
  id: number;
  text: string;
  done: boolean;
};

export default function Page() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [text, setText] = useState("");

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("todos");
    if (saved) {
      setTodos(JSON.parse(saved));
    }
  }, []);

  // Save whenever changed
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  function addTodo(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim()) return;

    setTodos((prev) => [
      { id: Date.now(), text: text.trim(), done: false },
      ...prev,
    ]);

    setText("");
  }

  function toggleDone(id: number) {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    );
  }

  function clearCompleted() {
    setTodos((prev) => prev.filter((t) => !t.done));
  }

  return (
    <main className="max-w-lg mx-auto p-6">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">
        Offline Todo PWA
      </h1>

      <form onSubmit={addTodo} className="flex gap-2">
        <input
          className="flex-1 px-3 py-2 border rounded-md outline-none"
          placeholder="Add todo..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button
          type="submit"
          className="px-4 py-2 bg-teal-600 text-white rounded-md"
        >
          Add
        </button>
      </form>

      <button
        onClick={clearCompleted}
        className="mt-4 text-sm text-red-600 hover:underline"
      >
        Clear completed
      </button>

      <ul className="mt-6 space-y-3">
        {todos.map((todo) => (
          <li key={todo.id} className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={todo.done}
              onChange={() => toggleDone(todo.id)}
            />
            <span
              className={`text-lg ${
                todo.done ? "line-through text-gray-400" : "text-gray-800"
              }`}
            >
              {todo.text}
            </span>
          </li>
        ))}
      </ul>
    </main>
  );
}

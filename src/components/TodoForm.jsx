import React, { useState } from "react";

const TodoForm = ({ todos, setTodos }) => {
  const [title, setTitle] = useState("");

  //   console.log(todos);

  const handleSubmit = (e) => {
    e.preventDefault();
    setTodos([
      ...todos,
      {
        id: Date.now(),
        title,
        todoStatus: "InProgress",
      },
    ]);
    setTitle("");
    alert("Todo Added!");
  };

  return (
    <div className="mt-10 max-w-md mx-auto">
      {/* Badges */}
      <div className="flex justify-between mb-6">
        <div className="bg-gray-200 px-3 py-1 rounded">
          Total: {todos.length}
        </div>

        <div className="bg-yellow-200 px-3 py-1 rounded">
          Pending: {todos.filter((t) => t.todoStatus === "Pending").length}
        </div>

        <div className="bg-green-200 px-3 py-1 rounded">
          Completed: {todos.filter((t) => t.todoStatus == "Completed").length}
        </div>
      </div>

      {/* Todo Form */}
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          placeholder="Enter a todo..."
          className="flex-1 border rounded px-3 py-2 outline-none"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Add
        </button>
      </form>
    </div>
  );
};

export default TodoForm;

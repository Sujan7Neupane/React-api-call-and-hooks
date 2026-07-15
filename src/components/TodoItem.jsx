import React, { useState } from "react";
import { CircleCheck, Loader, Play, Trash } from "lucide-react";

const TodoItem = ({ todos, setTodos }) => {
  console.log("Todo items:", todos);
  // console.log(typeof todos);

  const onStatusChange = (id, todoStatus) => {
    // console.log(id);
    // console.log(todoStatus);

    const newTodos = [...todos];
    const todo = newTodos.find((t) => t.id === id);

    todo.todoStatus = todoStatus;

    setTodos(newTodos);

    // todo.status = todoStatus;
    // console.log(newTodo);
  };

  const handleDelete = (id) => {
    // console.log(id);

    const allTodos = [...todos];

    const deleteTodo = allTodos.filter((t) => t.id !== id);

    setTodos(deleteTodo);
  };

  return (
    <>
      <div className="mt-10 max-w-md mx-auto">
        <h1 className="text-3xl font-semibold mb-2">Todo Lists</h1>
        <hr />
        {todos.length === 0 ? (
          <div className="mt-4 border border-gray-400 h-10 px-4">
            No Todos Available
          </div>
        ) : (
          todos.map((todo) => (
            <div
              key={todo.id}
              className="flex items-center justify-between border rounded p-3 mb-3 mt-5"
            >
              {todo.todoStatus === "Completed" ? (
                <span className="line-through decoration-red-500">
                  {todo.title}
                </span>
              ) : (
                <span className="font-semibold">{todo.title}</span>
              )}

              <div className="flex gap-2">
                {todo.todoStatus === "Pending" ? (
                  <div className="flex flex-col justify-center items-center">
                    <button className="bg-green-500 text-white px-3 py-1 rounded cursor-pointer">
                      <Loader />
                    </button>
                    <span className="text-xs text-center text-green-500 font-bold">
                      In Progress
                    </span>
                  </div>
                ) : (
                  <>
                    {todo.todoStatus === "InProgress" && (
                      <div className="flex flex-col justify-center items-center">
                        <button
                          onClick={() => onStatusChange(todo.id, "Pending")}
                          className="bg-green-500 text-white px-3 py-1 rounded cursor-pointer"
                        >
                          <Play />
                        </button>
                        <span className="text-xs text-center text-green-500 font-bold">
                          Start
                        </span>
                      </div>
                    )}
                  </>
                )}

                <div className="flex flex-col justify-center items-center">
                  <button
                    onClick={() => onStatusChange(todo.id, "Completed")}
                    className="bg-orange-500 text-white px-3 py-1 rounded cursor-pointer"
                    disabled={todo.todoStatus !== "Pending"}
                  >
                    <CircleCheck />
                  </button>
                  <span className="text-xs text-center text-red-400 font-bold">
                    Complete
                  </span>
                </div>

                <div className="flex flex-col justify-center items-center">
                  <button
                    onClick={() => handleDelete(todo.id)}
                    className="bg-red-500 text-white px-2 py-1 rounded cursor-pointer"
                  >
                    <Trash />
                  </button>
                  <span className="text-xs text-center text-red-400 font-bold">
                    Delete
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </>
  );
};

export default TodoItem;

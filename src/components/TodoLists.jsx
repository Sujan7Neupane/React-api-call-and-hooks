import React from "react";
import TodoForm from "./TodoForm";
import TodoItem from "./TodoItem";

const TodoLists = ({ todos, setTodos }) => {
  // console.log("Todo Lists:", todos);
  // console.log(typeof todos);

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 space-y-6">
      <TodoForm todos={todos} setTodos={setTodos} />
      <TodoItem todos={todos} setTodos={setTodos} />
    </div>
  );
};

export default TodoLists;

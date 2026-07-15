import React, { useState } from "react";
import Header from "./components/Header";
import TodoLists from "./components/TodoLists";
import Footer from "./components/Footer";
import { Outlet } from "react-router";

const App = () => {
  const [todos, setTodos] = useState([
    {
      // default value of the todo
      id: Date.now(),
      title: "Default Todo",
      todoStatus: "InProgress", //InProgress Pending Completed
    },
  ]);

  // console.log("App", typeof todos);
  // console.log("App", todos);

  return (
    // <div className="max-w-7xl mx-auto px-4">
    //   <Header />

    //   <TodoLists todos={todos} setTodos={setTodos} />
    // </div>

    <div className="max-w-7xl mx-auto px-4">
      <Header />
      <Outlet />
      <Footer />
    </div>
  );
};

export default App;

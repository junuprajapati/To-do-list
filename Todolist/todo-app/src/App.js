import React, { useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);

  const addTask = (task) => {
    setTasks([...tasks, task]);
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <div className="container">
      <h1>📝 To-Do List App</h1>

      <TodoForm addTask={addTask} />

      <TodoList tasks={tasks} deleteTask={deleteTask} />
    </div>
  );
}

export default App;
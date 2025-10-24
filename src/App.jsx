import React, { useState } from "react";
import TodoList from "./Components/TodoList";
import FilterBar from "./Components/FilterBar";
import { useDispatch } from "react-redux";
import { addTodo } from "./features/todos/todosSlice";
import './App.css';
import TodoForm from "./Components/TodoForm";

function App() {
  const [text, setText] = useState("");
  const [filter, setFilter] = useState("all");
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (text.trim() !== "") {
      dispatch(addTodo(text));
      setText("");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Todo App</h1>
      
      <TodoForm/>
      <FilterBar filter={filter} setFilter={setFilter} />
      <TodoList filter={filter} />
    </div>
  );
}

export default App;

import React from "react";
import { useState } from "react";
import { useTodos } from "../Context/TodosContext";
function TodoForm() {
  const [text, setText] = useState("");
  const { dispatch } = useTodos();

  const handleAdd = (e) => {
    e.preventDefault();
    if (text.trim() === "") return;
    dispatch({ type: "ADD_TODO", payload: text });
    setText("");
  };
  return (
    <form onSubmit={handleAdd}>
      <input
      className="todo-input"
        type="text"
        placeholder="Add Todo.."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button type="submit">Add</button>
    </form>
  );
}

export default TodoForm;

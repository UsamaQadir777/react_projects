import React from "react";
import { useState } from "react";
import { useTodos } from "../Context/TodosContext";

function TodoItem({ todo }) {
  const { dispatch } = useTodos();
  const [isEditing, setIsEditing] = useState(false);

  const [newText, setNewText] = useState(todo.text);

  const handleSave = () => {
    dispatch({ type: "EDIT_TODO", payload: { id: todo.id, text: newText } });
    setIsEditing(false);
  }

  const handleKeyDown =(e)=>{
if (e.key === 'Enter'){
    handleSave();
  }
  }
  const toggleTodo = () => {
    dispatch({ type: "TOGGLE_TODO", payload: todo.id });
  };
  const handleDoubleClick =()=>{
    setIsEditing(true);
  };

  return (
    <li style={{ marginBottom: "8px" }}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => dispatch({ type: "TOGGLE_TODO", payload: todo.id })}
       
      />

      {isEditing ? (
        <>
          <input value={newText} onChange={(e) => setNewText(e.target.value)} onKeyDown={handleKeyDown} />
          <button onClick={handleSave}>Save</button>
        </>
      ) : (
        <>
          <span onDoubleClick={handleDoubleClick}
          onClick={toggleTodo}
            style={{
              textDecoration: todo.completed ? "line-through" : "none",
              marginLeft: "8px",
            }}
            title="Double click to edit"
          >
            {todo.text}
          </span>
          <button onClick={() => setIsEditing(true)}>Edit</button>
          <button onClick={() => dispatch({ type: "DELETE_TODO", payload: todo.id })}>
            Delete
          </button>
        </>
      )}
    </li>
  );
}

export default TodoItem;
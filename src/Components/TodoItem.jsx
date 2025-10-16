import React, { useState } from "react";

function TodoItem({ todo, todos, setTodos }) {
    const[isEditing, setIsEditing] = useState(false);
    const [editedText, setEditedText] = useState(todo.text);
  const toggleComplete = () => {
    setTodos(
      todos.map((t) =>
        t.id === todo.id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const deleteTodo = () => {
    setTodos(todos.filter((t) => t.id !== todo.id));
  };

  const saveEdit=()=>{
    if(!editedText.trim()) return;
    setTodos(
        todos.map((t)=>
            t.id === todo.id ? {...t, text: editedText} : t
        )
    );

    setIsEditing(false);
  }

  const cancelEdit=()=>{
    setEditedText(todo.text);
    setIsEditing(false);
  }

  const handleKeyDown=(e)=>{
    if(e.key==="Enter") saveEdit();
    else if(e.key==="Escape") cancelEdit();
  }

  return (
    <li style={{ textDecoration: todo.completed ? "line-through" : "none" }}>
      <input type="checkbox" checked={todo.completed} onChange={toggleComplete} />
 
      {
        isEditing ? (
            <input type="text" value={editedText}
            onChange={(e)=>setEditedText(e.target.value)}
            onKeyDown={handleKeyDown}
            onBlur={saveEdit}
            autoFocus
            />
        ) : <span onClick={toggleComplete} onDoubleClick={()=>setIsEditing(true)}>{todo.text}</span>
      }
   {  !isEditing && <>
      <button onClickCapture={()=>setIsEditing(true)}>Edit</button>
      <button onClick={deleteTodo}>Delete</button>
      </>
    }
    </li>
  );
}

export default TodoItem;

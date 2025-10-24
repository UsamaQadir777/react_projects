import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { deleteTodo, toggleComplete, editTodo } from "../features/todos/todosSlice";

function TodoList({ filter }) {
  const { items, loading, error } = useSelector((state) => state.todos);
  const dispatch = useDispatch();

  const [editingId, setEditingId] = useState(null);
  const [newText, setNewText] = useState("");

  const filteredTodos = items.filter((todo) => {
    if (filter === "completed") return todo.completed;
    if (filter === "pending") return !todo.completed;
    return true;
  });

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <ul className="todo-list">
      {filteredTodos.length === 0 && <p className="empty">No todos found</p>}

      {filteredTodos.map((todo) => (
        <li key={todo.id} className={`todo-item ${todo.completed ? "done" : ""}`}>
          <div className="todo-text">
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => dispatch(toggleComplete(todo.id))}
            />

            {editingId === todo.id ? (
              <input
                type="text"
                value={newText}
                onChange={(e) => setNewText(e.target.value)}
                className="edit-input"
                onBlur={() => {
         
                  if (newText.trim()) {
                    dispatch(editTodo({ id: todo.id, newText }));
                  }
                  setEditingId(null);
                }}
                onKeyDown={(e) => {
          
                  if (e.key === "Enter") {
                    e.preventDefault();
                    if (newText.trim()) {
                      dispatch(editTodo({ id: todo.id, newText }));
                    }
                    setEditingId(null);
                  }
                
                  if (e.key === "Escape") {
                    setEditingId(null);
                  }
                }}
                autoFocus
              />
            ) : (
              <span
              onClick={() => dispatch(toggleComplete(todo.id))}
                onDoubleClick={() => {
                  setEditingId(todo.id);
                  setNewText(todo.text);
                }}
                style={{ cursor: "pointer" }}
              >
                {todo.text}
              </span>
            )}
          </div>

          <div className="todo-actions">
            {editingId === todo.id ? (
              <>
                <button
                  className="save"
                  onClick={() => {
                    if (newText.trim()) {
                      dispatch(editTodo({ id: todo.id, newText }));
                    }
                    setEditingId(null);
                  }}
                >
                  Save
                </button>
                <button className="cancel" onClick={() => setEditingId(null)}>
                  Cancel
                </button>
              </>
            ) : (
              <>
                <button
                  className="edit"
                  onClick={() => {
                    setEditingId(todo.id);
                    setNewText(todo.text);
                  }}
                >
                  Edit
                </button>
                <button
                  className="delete"
                  onClick={() => dispatch(deleteTodo(todo.id))}
                >
                  Delete
                </button>
              </>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

export default TodoList;

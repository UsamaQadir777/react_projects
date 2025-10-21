import React from "react";
import { useTodos } from "../Context/TodosContext";
import TodoItem from "./TodoItem";

function TodoList() {
  const { todos, filter } = useTodos();

  const filteredTodos = todos.filter((todo) => {
    if (filter === "Active") return !todo.completed;
    if (filter === "Completed") return todo.completed;
    return true;
  });

  if (filteredTodos.length === 0) {
    return <p>No todos available for "{filter}".</p>;
  }

  return (
    <ul>
      {filteredTodos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  );
}

export default TodoList;

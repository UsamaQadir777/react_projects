import React from 'react'
import TodoItem from './TodoItem'
function TodoList({ todos, filteredTodos, setTodos }) {
    return (
      <div>
        <ul>
          {filteredTodos.map((todo) => (
            <TodoItem key={todo.id} todo={todo} todos={todos} setTodos={setTodos} />
          ))}
        </ul>
      </div>
    );
  }
  


export default TodoList
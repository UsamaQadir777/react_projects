import React, { useEffect, useState } from 'react'
import TodoForm from './Components/TodoForm'
import TodoList from './Components/TodoList'
import FilterBar from './Components/FilterBar'
import './App.css'

function App() {
const savedTodos = localStorage.getItem('todos');
const [todos, setTodos] = useState(
  savedTodos ? JSON.parse(savedTodos) : [
    { id: 1, text: 'Learn React', completed: false },
    { id: 2, text: 'Build a Todo App', completed: false },
    { id: 3, text: 'Profit!', completed: false },
  ]
)

const[filter, setFilter] = useState('all');
const filteredTodos = todos.filter(todo=>{
  if(filter === 'completed') return todo.completed;
  if(filter === 'active') return !todo.completed;
  return true;
})

useEffect(()=>{
  localStorage.setItem('todos', JSON.stringify(todos));
},[todos]);


  return (
    <div className='app'>
        <h1>TODO APP</h1>
        <TodoForm setTodos={setTodos} todos={todos} />
        <FilterBar filter={filter} setFilter={setFilter} />
        <TodoList todos={todos} filteredTodos={filteredTodos} setTodos={setTodos} />

    </div>
  )
}

export default App
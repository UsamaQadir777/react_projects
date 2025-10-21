import React, { use } from 'react'
import { TodosProvider } from './Context/TodosContext';
import TodoForm from './Components/TodoForm';
import TodoList from './Components/TodoList';
import FilterBar from './Components/FilterBar';
import './App.css';
function App() {

  return (

<TodosProvider>
  <div className='todo-container'>
<h1>Todo App</h1>
<TodoForm/>
<FilterBar/>
<TodoList/>
  </div>
</TodosProvider>


  )
}

export default App;
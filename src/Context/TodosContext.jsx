import { createContext, useContext, useEffect, useReducer, useState } from "react";


const TodosContext= createContext();

function todosReducer(state,action){
    switch(action.type){
        case 'ADD_TODO':
            return [...state, {id: Date.now(), text: action.payload, completed: false}];
        case 'DELETE_TODO':
            return state.filter((todo)=> todo.id !== action.payload);
        case 'TOGGLE_TODO':
            return state.map((todo)=>
                todo.id === action.payload ? {...todo, completed: !todo.completed} : todo);
            
        case 'EDIT_TODO':
            return state.map((todo)=>
                todo.id === action.payload.id ? {...todo, text: action.payload.text} : todo
            );
        default:
            return state;
    }
}
export function TodosProvider({children}){
const [todos, dispatch] = useReducer(todosReducer, [], () => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
});
const[filter,setFilter]=useState("All");

useEffect(()=>{
    localStorage.setItem("todos", JSON.stringify(todos));

},[todos]);

return(
    <TodosContext.Provider value={{todos, dispatch,filter, setFilter}}>
        {children}
    </TodosContext.Provider>
)

}

export function useTodos(){
    return useContext(TodosContext);
}
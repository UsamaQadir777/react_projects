import React, { useState } from 'react'
import { useTodos } from '../Context/TodosContext'

function FilterBar() {
    const { filter, setFilter } = useTodos();

    const flters=["All","Active","Completed"];

  return (
    <div>
        {
            flters.map((f)=>(
                <button 
                key={f} 
                onClick={()=> setFilter (f)}
                style={{
                  marginRight: "8px",
                  padding: "6px 10px",
                  border: "none",
                  borderRadius: "6px",
                  background: filter === f ? "#6a11cb" : "#ddd",
                  color: filter === f ? "white" : "black",
                  cursor: "pointer",
                }}
                >
                    {f}
                </button>
            ))
        }
    </div>
  )
}

export default FilterBar;
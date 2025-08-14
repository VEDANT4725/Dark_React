import React from 'react'

function Dark({change,onToggle}) {
  return (
    <div>
      <button onClick={onToggle} style={{ backgroundColor : change ? "white" : "black",
         color : change ? "black" : "white",}}>{change ? "lightmode" : "darkmode"}</button>
    </div>
  )
}

export default Dark

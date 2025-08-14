import React,{useState} from 'react'
import Dark from './Dark'
import './App.css'
function App() {
const[state,usestate]=useState(false)
const toggletheme =()=>{
  usestate(!state);
}
  return (
    <div style={{
       backgroundColor : state?"#242424" :"#ffffff",
       color : state ? "#ffffff" : "#121212", 
       height : "100vh",
       margin : "0",
       padding : "0",
       boxSizing : "border-box"
    }}>
      <h1>Dark Mode App</h1>
      <h3>Dark Mode Toggle in React
This project is a simple yet modern React application that implements a Dark Mode / Light Mode theme toggle using React state management and CSS styling. It allows users to switch between two visually distinct themes with a smooth transition effect, improving accessibility and user comfort in different lighting environments. The theme preference can be stored using localStorage (optional) so that the selected mode persists even after the page is refreshed. The project demonstrates React hooks (useState, useEffect), conditional rendering of styles, and clean component-based architecture.

Key Features:

Light/Dark theme toggle button

Smooth transition animations

Persistent theme preference using localStorage

Responsive and accessible UI

Easy to integrate into any React project</h3>
    
  <Dark change={state} onToggle={toggletheme}/>
    </div>
  )
}

export default App

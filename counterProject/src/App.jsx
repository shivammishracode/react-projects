import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
 
 let [counter,setCounter]=useState(0);

    const  addValue=()=>{
      setCounter(counter+1)
    }

    const removeValue=()=>{
      if(counter===0) return
      else setCounter(prev=>prev-1)
    }
  return (
    <>
     <h1>Counter Upgrade: {counter}</h1>
     <br />
     <button onClick={addValue}>Add Button: {counter}</button>
     <br />
     <button onClick={removeValue}>Remove Value: {counter}</button>
    </>
  )
}

export default App

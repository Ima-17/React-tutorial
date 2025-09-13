import { useState, useEffect } from 'react'
import './App.css'

function App() {

const[value, setValue] = useState(0);
const[value1, setValue1] = useState(0)

useEffect( ()=>{
  document.title = `${value}`
}, [value])

useEffect( () => {
  setValue1(value1 + 1);
},50)

  return (

    <>
    
      <h1>Value:{value} </h1>
      <h1>Value1:{value1} </h1>

      <button onClick={() => setValue(value + 2)}>Increment</button>
      <button onClick={() => setValue1(value1 - 2)}>Decrement</button>

    
    </>
      
  )
}

export default App

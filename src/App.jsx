import { useState } from 'react'
import car from './assets/GTR.png'
import './App.css'

function Welcome(){
  return<h1>WELCOME DHEEMAN</h1>
}


function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <Welcome />
      <Welcome />
      <Welcome />
      <img src={car} alt="Card image" width="1500" />
      
    </div>
    
  )
}

export default App

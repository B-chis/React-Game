import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { Button } from './Components/button'
import { MultiButton } from './Components/multiButtons'



function App() {
  {/* const [count, setCount] = useState(0) */}

  

  return (
    <>
    
    <div className='container'>

    </div>
    <h1>Math Equation Game</h1>
    <section>
      <label>Find the numbers to the target sum below </label>
      <br></br>
      <input type="text"></input>
      
    </section>
   
    <section>
    <div className='buttonGrid'>
      <MultiButton/>
    </div>
    </section>
    </>
  )
}

export default App

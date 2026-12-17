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
    <h1>hello</h1>
      <MultiButton{ ...Button } />
    </>
  )
}

export default App

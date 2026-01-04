import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Login from './authentication/Login.jsx'
import Register from './authentication/Register.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <Register/>
  )
}

export default App

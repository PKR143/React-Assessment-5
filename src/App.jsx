import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import './assets/global.css'
import UserGallery from './components/UseGallery'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <UserGallery />
    </>
  )
}

export default App

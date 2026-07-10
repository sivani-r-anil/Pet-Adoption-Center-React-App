import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import AddPet from './components/AddPet'
import SearchPet from './components/SearchPet'
import DeletePet from './components/DeletePet'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <AddPet/>
      <SearchPet/>
      <DeletePet/>
    </>
  )
}

export default App

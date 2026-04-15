import { useState } from 'react'
import { NavBar } from './components/NavBar'
import { ItemListContainer } from './components/ItemListContainer'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <NavBar />
      {/* El comentario debe estar dentro de llaves si está en el JSX */}
      < ItemListContainer greeting="Hola bienvenido"/>
      {/* <ItemListContainer greeting="Hola de nuevo ofertas de la semana"/> */}
      
    </>
    
  )
}

export default App

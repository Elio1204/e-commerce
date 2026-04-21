import { useState, useContext } from 'react'
import { NavBar } from './components/NavBar'
import { ItemListContainer } from './components/ItemListContainer'
import { ItemListContainerii } from './components/ItemListContainer/ItemListContainer'
import { ItemDetailContaineriii } from './components/ItemListContainer/ItemDetailContainer'

import { CartProvider } from './context/CartProvider'
import { CartContext } from './context/CartContext'

import { InputSinVocal } from './components/InputSinVocal/InputSinVocal'
import { ItemDetailAviso } from './components/InputSinVocal/ItemDetail'
import { ClickTracker } from './components/ClickTracker'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { ConsorciosListContainer } from './components/ConsorciosListContainer'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

function App() {
  return (
    <BrowserRouter>
    <CartProvider>
      <NavBar />

      <Routes>
        {/* 1. HOME: Mostramos la bienvenida y el listado principal */}
        <Route path="/" element={<ItemListContainer greeting="Hola bienvenido" />} />

        <Route path="/category/:categoryId" element={<ItemListContainerii greeting="Filtrado por categoría" />} />

        {/* 2. EMPLEADOS: Sección específica */}
        <Route path="/empleado" element={<ItemListContainerii />} />

        {/* 3. CONSORCIOS: Tu proyecto principal en su propia ruta */}
        <Route path="/consorcios" element={<ConsorciosListContainer greeting="Listado de consorcios" />} />

        {/* 4. DETALLE: El :id permite que la URL sea /item/1, /item/2, etc. */}
        <Route path="/item/:id" element={<ItemDetailContaineriii />} />
        
        {/* 5. (OPCIONAL) 404: Para cuando el usuario se pierde */}
        <Route path="*" element={<h2>404 - Ruta invalida</h2>} />
      </Routes>
      < InputSinVocal />

      <ItemDetailAviso/>
      <ClickTracker />
      </CartProvider>
    </BrowserRouter>
  )
}

export default App
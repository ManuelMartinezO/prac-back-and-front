import './App.css'
import Formulario from './components/Formulario'
import ListaUsuario from './components/ListaUsuario'

import { useState } from 'react'

function App() {
  const [cambio, setCambio] = useState(false)
  
  const recargar = () => {
    setCambio(!cambio)
  }

  return (
    <>
      <Formulario
        titulo='form'
        recargar={recargar} />

      <ListaUsuario
        recargar={cambio} />
    </>
  )
}

export default App

 import { useState } from 'react'
import Header from './proyecto/header.jsx'
import Body from './proyecto/body.jsx'
import ItemsList from './proyecto/consumir.jsx'
import Footer from './proyecto/footer.jsx'

import './App.css'

function App() {
  const [buscar, setBuscar] = useState("");

  return (
    <>

      <Header
        buscar={buscar}
        setBuscar={setBuscar}
      />
      <Body />
      <ItemsList  buscar={buscar}/> 
      
      <Footer/>

    </>
)
}
export default App

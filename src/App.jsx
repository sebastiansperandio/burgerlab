import Header from './components/Header'
import Productos from './components/TarjetaProducto'
import {MENU} from './data/menu'
import './App.css'
import { useState } from 'react'

function App() {

  const [isOpen, setIsOpen] = useState(true)

  function toggleIsOpen() {
    setIsOpen(!isOpen)
  }

  return (
    <>
      <div className="app">
        
        <Header isOpen={isOpen} toggleIsOpen={toggleIsOpen}/>

        <div className="layout">
          
          <div>
            <section className="panel">
              <div className="panel__titulo">
                <span>🍟 Nuestro menú</span>
                <span className="suave">9 productos</span>
              </div>
              <p className="panel__ayuda">Tocá un producto para sumarlo al pedido.</p>
              <div className="grid-menu">
                <Productos isOpen={isOpen} combos={MENU}/>
              </div>
            </section>
          </div>

          <div>{/* columna derecha: el pedido */}</div>
        
        </div>
      </div>
    </>
  )
}

export default App

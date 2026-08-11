import Header from './components/Header'
import Productos from './components/TarjetaProducto'
import Pedidos from './components/Pedidos'
import {MENU} from './data/menu'
import './App.css'
import { useState } from 'react'

function App() {

  const [isOpen, setIsOpen] = useState(true)
  const [listaPedidos, setListaPedidos] = useState([])

  function toggleIsOpen() {
    setIsOpen(!isOpen)
  }

  function monedaLocal(precio){
    return precio.toLocaleString('es-AR')
  }

  function agregarAlPedido(item) {

    const {id, emoji, nombre, precio} = item

    const comboAgregado = {
      id: id,
      emoji: emoji,
      nombre: nombre,
      precio: precio,
      cantidad: 0
    }

    setListaPedidos([...listaPedidos, comboAgregado])
  }

  return (
    <>
      <div className="app">
        
        <Header 
          isOpen={isOpen} 
          toggleIsOpen={toggleIsOpen}
        />

        <div className="layout">
          
          <div>
            <section className="panel">
              <div className="panel__titulo">
                <span>🍟 Nuestro menú</span>
                <span className="suave">9 productos</span>
              </div>
              <p className="panel__ayuda">Tocá un producto para sumarlo al pedido.</p>
              <div className="grid-menu">
                <Productos 
                  isOpen={isOpen} 
                  combos={MENU}
                  agregar={agregarAlPedido}
                  monedaLocal={monedaLocal}
                />
              </div>
            </section>
          </div>

          <div>
            <Pedidos
              isOpen={isOpen}
              listaPedidos={listaPedidos}
              monedaLocal={monedaLocal}
            />
          </div>
        
        </div>
      </div>
    </>
  )
}

export default App

/* ============================================================
   App.jsx — BURGERLAB 🍔
   Solución de referencia del proyecto integrador (Props + State).

   App es el "cerebro": acá viven los estados que más de un
   componente necesita, y acá viven las funciones que los modifican.
   Los componentes de abajo son casi todos de puro display.

   Leelo de arriba hacia abajo: estados → funciones → JSX.
   ============================================================ */

import { useState } from 'react'
import './App.css'

import { MENU } from './data/menu'
import Header from './components/Header'
import MenuProductos from './components/MenuProductos'
import PanelPedido from './components/PanelPedido'

/* Valor inicial del formulario, declarado FUERA del componente.
   Lo usamos dos veces: al arrancar y al resetear después de confirmar.
   Tenerlo en una constante evita repetir el objeto (y olvidarse un campo). */
const CLIENTE_VACIO = {
	nombre: '',
	entrega: 'local',
	comentario: '',
}

function App() {
	/* ── ESTADOS ──────────────────────────────────────────────
	   Cuatro estados, cada uno con un motivo claro para existir:

	   1. cocinaAbierta → lo necesitan Header y MenuProductos.
	   2. pedido        → lo necesitan PanelPedido, Ticket y el total.
	   3. cliente       → lo necesitan FormularioCliente y Ticket.
	   4. confirmado    → decide qué muestra el panel derecho.

	   Lo que NO es estado: el total (se calcula), la cantidad de
	   ítems (es pedido.length), la lista filtrada del menú
	   (se calcula dentro de MenuProductos). */
	const [cocinaAbierta, setCocinaAbierta] = useState(true)
	const [pedido, setPedido] = useState([])
	const [cliente, setCliente] = useState(CLIENTE_VACIO)
	const [confirmado, setConfirmado] = useState(false)

	/* ── ESTADO DERIVADO ──────────────────────────────────────
	   El total se recalcula en cada render a partir del pedido.
	   NUNCA lo guardamos en un useState: si lo hiciéramos, habría
	   que acordarse de actualizarlo al agregar, al quitar y al
	   vaciar — y el día que nos olvidemos de uno, el ticket miente. */
	const total = pedido.reduce((acumulado, item) => acumulado + item.precio, 0)

	/* ── ACCIONES ─────────────────────────────────────────────
	   Todas las funciones que TOCAN el estado viven acá, junto al
	   estado que modifican. Después bajan como props. */

	function alternarCocina() {
		/* Forma de función: recibimos el valor anterior y devolvemos el nuevo.
		   Es la forma segura cuando el valor nuevo depende del viejo. */
		setCocinaAbierta((anterior) => !anterior)
	}

	function agregarAlPedido(producto) {
		/* 🔑 NUNCA mutamos el array del estado (nada de pedido.push()).
		   Creamos uno NUEVO con spread + el ítem nuevo al final.
		   React compara referencias: si le devolvemos el mismo array
		   mutado, no se entera de que cambió y no vuelve a renderizar. */
		const nuevaLinea = {
			...producto,
			/* lineaId: identificador único de ESTA línea del pedido.
			   Lo necesitamos porque el mismo producto puede estar dos
			   veces y `id` se repetiría (rompiendo las keys y el borrado).
			   Date.now() + random alcanza y sobra para este ejercicio. */
			lineaId: Date.now() + Math.random(),
		}
		setPedido((anterior) => [...anterior, nuevaLinea])
	}

	function quitarDelPedido(lineaId) {
		/* filter ya devuelve un array nuevo: perfecto para el estado.
		   Nos quedamos con todas las líneas MENOS la del lineaId recibido. */
		setPedido((anterior) => anterior.filter((item) => item.lineaId !== lineaId))
	}

	function vaciarPedido() {
		setPedido([])
	}

	function cambiarDatoCliente(campo, valor) {
		/* 🔑 Mismo principio con objetos: copiamos TODO lo anterior con
		   spread y pisamos solo el campo que cambió.
		   [campo] entre corchetes = "propiedad calculada": el nombre de
		   la clave sale de la variable. Así una sola función sirve para
		   los tres inputs, en vez de tener tres funciones casi iguales. */
		setCliente((anterior) => ({ ...anterior, [campo]: valor }))
	}

	function confirmarPedido() {
		setConfirmado(true)
		/* En una app real acá iría el fetch al backend. */
		console.log('Pedido confirmado:', { cliente, pedido, total })
	}

	function nuevoPedido() {
		/* Empezar de cero = volver los estados a su valor inicial.
		   Ojo: la cocina NO se toca, sigue abierta o cerrada como estaba. */
		setPedido([])
		setCliente(CLIENTE_VACIO)
		setConfirmado(false)
	}

	/* ── VISTA ────────────────────────────────────────────────
	   Fijate lo corto que quedó: App casi no dibuja, delega.
	   Lo que sí hace es repartir datos y funciones. */
	return (
		<div className="app">
			<Header cocinaAbierta={cocinaAbierta} onCambiarEstado={alternarCocina} />

			<div className="layout">
				<MenuProductos productos={MENU} cocinaAbierta={cocinaAbierta} onAgregar={agregarAlPedido} />

				<PanelPedido
					items={pedido}
					cliente={cliente}
					total={total}
					confirmado={confirmado}
					cocinaAbierta={cocinaAbierta}
					onQuitar={quitarDelPedido}
					onVaciar={vaciarPedido}
					onCambiarCliente={cambiarDatoCliente}
					onConfirmar={confirmarPedido}
					onNuevoPedido={nuevoPedido}
				/>
			</div>
		</div>
	)
}

export default App

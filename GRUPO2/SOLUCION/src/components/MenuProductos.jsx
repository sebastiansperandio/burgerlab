/* ============================================================
   MenuProductos.jsx — Etapa 2 (+ bonus: filtro por categoría)
   Su única responsabilidad: mostrar la grilla del menú.

   Este componente SÍ tiene estado (la categoría elegida), pero es
   un estado que NADIE MÁS necesita: solo afecta a lo que él muestra.
   Por eso vive acá adentro y no en App.

   Regla práctica:
   - ¿Otro componente necesita este dato? → sube a App.
   - ¿Es asunto interno de este componente? → se queda acá.
   ============================================================ */

import { useState } from 'react'
import TarjetaProducto from './TarjetaProducto'
import Boton from './Boton'

const CATEGORIAS = [
	{ id: 'todo', nombre: 'Todo' },
	{ id: 'burgers', nombre: 'Burgers' },
	{ id: 'acompañamientos', nombre: 'Acompañamientos' },
	{ id: 'bebidas', nombre: 'Bebidas' },
	{ id: 'postres', nombre: 'Postres' },
]

function MenuProductos({ productos, cocinaAbierta, onAgregar }) {
	const [categoria, setCategoria] = useState('todo')

	/* ESTADO DERIVADO: la lista filtrada NO es un useState.
	   Se calcula en cada render a partir de `productos` + `categoria`.
	   Si la guardáramos en un estado aparte tendríamos el mismo dato
	   en dos lugares y tarde o temprano se desincronizan. */
	const visibles = categoria === 'todo' ? productos : productos.filter((p) => p.categoria === categoria)

	return (
		<section className="panel">
			<div className="panel__titulo">
				<span>🍟 Nuestro menú</span>
				<span className="suave">{visibles.length} productos</span>
			</div>

			{/* Si la cocina está cerrada avisamos, y de paso el usuario entiende
			    por qué todos los botones están grises. */}
			{!cocinaAbierta && <div className="aviso aviso--error">🔴 La cocina está cerrada: no se pueden tomar pedidos.</div>}

			<div className="fila mt-16" style={{ flexWrap: 'wrap', marginBottom: '16px' }}>
				{CATEGORIAS.map((cat) => (
					<Boton
						key={cat.id}
						tamanio="sm"
						/* El botón de la categoría activa se ve distinto */
						variante={categoria === cat.id ? 'primario' : 'fantasma'}
						onClick={() => setCategoria(cat.id)}
					>
						{cat.nombre}
					</Boton>
				))}
			</div>

			<div className="grid-menu">
				{visibles.map((producto) => (
					<TarjetaProducto
						/* key: React la usa para saber qué tarjeta es cuál cuando
						   la lista cambia. Tiene que ser única y estable —
						   por eso usamos el id y NUNCA el índice del map. */
						key={producto.id}
						producto={producto}
						cocinaAbierta={cocinaAbierta}
						/* La función viaja hacia abajo sin modificarse:
						   App la creó, MenuProductos solo la pasa. */
						onAgregar={onAgregar}
					/>
				))}
			</div>
		</section>
	)
}

export default MenuProductos

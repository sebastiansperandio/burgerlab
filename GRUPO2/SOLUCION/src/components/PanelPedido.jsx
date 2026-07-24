/* ============================================================
   PanelPedido.jsx — Etapas 3, 4 y 5
   La columna derecha. Decide QUÉ mostrar según el momento:
   el ticket, o la lista + el formulario.
   ============================================================ */

import ItemPedido from './ItemPedido'
import FormularioCliente from './FormularioCliente'
import Ticket from './Ticket'
import Boton from './Boton'
import { formatearPrecio } from '../utils/formato'

function PanelPedido({
	items,
	cliente,
	total,
	confirmado,
	cocinaAbierta,
	onQuitar,
	onVaciar,
	onCambiarCliente,
	onConfirmar,
	onNuevoPedido,
}) {
	/* ── RENDER CONDICIONAL "GRANDE" ──────────────────────────
	   Cuando el pedido está confirmado devolvemos otra cosa y
	   cortamos acá con un return temprano. Es mucho más legible
	   que envolver medio archivo en un ternario gigante. */
	if (confirmado) {
		return (
			<section className="panel panel--sticky">
				<Ticket cliente={cliente} items={items} total={total} onNuevoPedido={onNuevoPedido} />
			</section>
		)
	}

	/* Condiciones con nombre: leyendo esta línea ya sabés qué habilita
	   el botón, sin tener que descifrar un && de tres pisos en el JSX. */
	const hayItems = items.length > 0
	const nombreCargado = cliente.nombre.trim() !== ''
	const puedeConfirmar = hayItems && nombreCargado && cocinaAbierta

	return (
		<section className="panel panel--sticky">
			<div className="panel__titulo">
				<span>🧾 Pedido actual</span>
				<span className="suave">{items.length} ítems</span>
			</div>

			{/* Ternario: o la lista, o el mensaje de vacío. Nunca los dos. */}
			{hayItems ? (
				<ul className="lista">
					{items.map((item) => (
						/* key = lineaId (único por línea), NO item.id:
						   si hay dos papas iguales, item.id se repetiría y
						   React nos tiraría el warning de "keys duplicadas". */
						<ItemPedido key={item.lineaId} item={item} onQuitar={onQuitar} />
					))}
				</ul>
			) : (
				<p className="vacio">Todavía no agregaste nada. La panza espera 🍔</p>
			)}

			{/* El botón de vaciar solo tiene sentido si hay algo que vaciar */}
			{hayItems && (
				<div className="mt-16">
					<Boton variante="peligro" tamanio="sm" onClick={onVaciar}>
						🗑️ Vaciar pedido
					</Boton>
				</div>
			)}

			<div className="total">
				<span className="total__label">Total</span>
				<span className="total__valor">{formatearPrecio(total)}</span>
			</div>

			<div className="mt-16">
				<FormularioCliente cliente={cliente} onCambiar={onCambiarCliente} />
			</div>

			<div className="mt-16">
				<Boton variante="primario" ancho="block" onClick={onConfirmar} disabled={!puedeConfirmar}>
					Confirmar pedido
				</Boton>

				{/* Micro-detalle de UX: no alcanza con deshabilitar el botón,
				    hay que decirle al usuario POR QUÉ no puede avanzar. */}
				{!puedeConfirmar && (
					<p className="suave mt-16">
						{!cocinaAbierta
							? 'La cocina está cerrada.'
							: !hayItems
								? 'Agregá al menos un producto.'
								: 'Falta el nombre del cliente.'}
					</p>
				)}
			</div>
		</section>
	)
}

export default PanelPedido

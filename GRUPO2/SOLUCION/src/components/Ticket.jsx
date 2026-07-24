/* ============================================================
   Ticket.jsx — Etapa 5
   El comprobante que se muestra al confirmar.

   Otro componente de puro display: sin estado, sin lógica.
   Recibe datos ya cocinados y los dibuja.
   ============================================================ */

import Boton from './Boton'
import { formatearPrecio, textoEntrega } from '../utils/formato'

function Ticket({ cliente, items, total, onNuevoPedido }) {
	return (
		<>
			<div className="aviso aviso--ok">✅ ¡Pedido confirmado! Ya salió para la cocina.</div>

			<div className="ticket">
				<div className="ticket__titulo">BURGERLAB</div>

				<div className="ticket__linea">
					<span>Cliente</span>
					<span>{cliente.nombre}</span>
				</div>
				<div className="ticket__linea">
					<span>Entrega</span>
					<span>{textoEntrega(cliente.entrega)}</span>
				</div>

				<div style={{ height: '10px' }} />

				{items.map((item) => (
					<div className="ticket__linea" key={item.lineaId}>
						<span>
							{item.emoji} {item.nombre}
						</span>
						<span>{formatearPrecio(item.precio)}</span>
					</div>
				))}

				<div className="ticket__linea ticket__total">
					<span>TOTAL</span>
					<span>{formatearPrecio(total)}</span>
				</div>

				{/* Render condicional: la nota solo aparece si escribieron algo.
				    Usamos && porque no hay nada que mostrar en el caso contrario. */}
				{cliente.comentario && (
					<div style={{ marginTop: '12px', fontSize: '13px' }}>
						<strong>Nota:</strong> {cliente.comentario}
					</div>
				)}
			</div>

			<Boton variante="primario" ancho="block" onClick={onNuevoPedido} style={{ marginTop: '16px' }}>
				🧾 Nuevo pedido
			</Boton>
		</>
	)
}

export default Ticket

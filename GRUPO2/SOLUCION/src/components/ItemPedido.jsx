/* ============================================================
   ItemPedido.jsx — Etapa 3
   Una línea del pedido. Chiquito, pero se gana su propio archivo:
   tiene su propio markup y su propia acción.
   ============================================================ */

import Boton from './Boton'
import { formatearPrecio } from '../utils/formato'

function ItemPedido({ item, onQuitar }) {
	return (
		<li className="lista__item">
			<span className="lista__nombre">
				{item.emoji} {item.nombre}
			</span>
			<span className="lista__precio">{formatearPrecio(item.precio)}</span>

			{/* Le mandamos al padre el identificador ÚNICO de esta línea
			    (item.lineaId), no el id del producto. Si el cliente pidió
			    dos "Papas Cheddar", ambas tienen producto.id = 5, pero
			    lineaId distinto — así borramos exactamente la que tocaron. */}
			<Boton variante="peligro" tamanio="sm" onClick={() => onQuitar(item.lineaId)} title="Quitar del pedido">
				✕
			</Boton>
		</li>
	)
}

export default ItemPedido

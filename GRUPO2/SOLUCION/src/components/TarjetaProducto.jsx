/* ============================================================
   TarjetaProducto.jsx — Etapa 2
   Muestra UN producto. Es el componente más reutilizable de la app.

   Fijate que no tiene NI UN useState: todo lo que muestra
   viene por props. Un componente sin estado es más fácil de
   testear, de mover y de entender.
   ============================================================ */

import Boton from './Boton'
import { formatearPrecio } from '../utils/formato'

function TarjetaProducto({ producto, cocinaAbierta, onAgregar }) {
	/* Desestructuramos el objeto para no escribir `producto.` 20 veces.
	   Es cosmético, pero se lee mucho mejor. */
	const { nombre, emoji, precio, descripcion, etiquetas, esNueva, hayStock } = producto

	/* Calculamos ANTES del return las condiciones que se usan más de una vez.
	   Esto mantiene el JSX limpio y le pone NOMBRE a la lógica:
	   "noSePuedePedir" se entiende solo, `!hayStock || !cocinaAbierta` no tanto. */
	const noSePuedePedir = !hayStock || !cocinaAbierta

	return (
		/* Clase condicional: la base 'card' siempre, y 'card--agotada'
		   solo si no hay stock. */
		<article className={`card ${hayStock ? '' : 'card--agotada'}`}>
			<div className="card__emoji">{emoji}</div>
			<div className="card__nombre">{nombre}</div>

			<div className="tags">
				{/* Recorremos el array de etiquetas del producto.
				    key = la etiqueta misma, porque no se repiten dentro del producto. */}
				{etiquetas.map((etiqueta) => (
					<span key={etiqueta} className="tag">
						{etiqueta}
					</span>
				))}

				{/* Render condicional con && : "si esNueva es true, mostrá esto".
				    Si es false, React no renderiza nada. Ideal cuando NO hay
				    un "si no" que mostrar. */}
				{esNueva && <span className="tag tag--nuevo">Nuevo</span>}
				{!hayStock && <span className="tag tag--agotado">Agotado</span>}
			</div>

			<p className="card__desc">{descripcion}</p>

			<div className="card__pie">
				<span className="card__precio">{formatearPrecio(precio)}</span>

				{/* 👇 ACÁ ESTÁ LO IMPORTANTE DE PROPS:
				    Este componente NO sabe qué pasa al agregar. No conoce el
				    pedido, no conoce el total. Solo ejecuta la función que le
				    dio el padre, pasándole el producto como dato.

				    Comunicación hijo → padre: el hijo llama, el padre decide.

				    Ojo con la flecha: onClick={() => onAgregar(producto)}
				    Si escribimos onClick={onAgregar(producto)} la función se
				    ejecutaría al RENDERIZAR, no al hacer click. */}
				<Boton
					variante="primario"
					tamanio="sm"
					onClick={() => onAgregar(producto)}
					disabled={noSePuedePedir}
					title={!hayStock ? 'Sin stock' : !cocinaAbierta ? 'La cocina está cerrada' : ''}
				>
					Agregar
				</Boton>
			</div>
		</article>
	)
}

export default TarjetaProducto

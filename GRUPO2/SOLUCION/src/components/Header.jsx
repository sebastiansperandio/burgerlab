/* ============================================================
   Header.jsx — Etapa 1
   Muestra la marca, el cartel de estado y el botón para abrir/cerrar.

   👀 IMPORTANTE: el estado `cocinaAbierta` NO vive acá.
   Vive en App, porque el menú TAMBIÉN necesita saberlo
   (para deshabilitar los botones "Agregar").

   Regla: el estado sube hasta el ancestro común más cercano
   de todos los componentes que lo necesitan. A eso se le dice
   "levantar el estado" (lifting state up).

   Este componente es "tonto": recibe el dato y una función,
   y no decide nada por su cuenta.
   ============================================================ */

import Boton from './Boton'

function Header({ cocinaAbierta, onCambiarEstado }) {
	return (
		<header className="header">
			<div className="header__marca">
				<span className="header__logo">🍔</span>
				<div>
					<div className="header__titulo">BURGERLAB</div>
					<div className="header__subtitulo">Comandas del mostrador</div>
				</div>
			</div>

			<div className="header__acciones">
				{/* Render condicional con ternario: no solo cambia el texto,
				    también cambia la clase CSS. */}
				<span className={`badge ${cocinaAbierta ? 'badge--abierto' : 'badge--cerrado'}`}>
					{cocinaAbierta ? '🟢 Abierto' : '🔴 Cerrado'}
				</span>

				{/* Le pasamos la función que nos dio el padre.
				    Este componente no sabe QUÉ hace ese click: solo avisa. */}
				<Boton variante={cocinaAbierta ? 'peligro' : 'primario'} onClick={onCambiarEstado}>
					{cocinaAbierta ? 'Cerrar cocina' : 'Abrir cocina'}
				</Boton>
			</div>
		</header>
	)
}

export default Header

/* ============================================================
   FormularioCliente.jsx — Etapa 4
   Los tres campos del cliente viven en UN SOLO objeto de estado.

   ¿Por qué el estado está en App y no acá?
   Porque el Ticket (que es hermano de este componente) también
   necesita esos datos. Dos hermanos que comparten un dato
   → el dato sube al padre.

   Este componente es controlado desde afuera: recibe el objeto
   `cliente` y una función `onCambiar(campo, valor)`.
   ============================================================ */

const MAX_COMENTARIO = 120

function FormularioCliente({ cliente, onCambiar }) {
	/* Estado derivado otra vez: la longitud del comentario no se guarda,
	   se pregunta. El dato ya está en cliente.comentario. */
	const largo = cliente.comentario.length
	const sePaso = largo > MAX_COMENTARIO

	return (
		<div className="form">
			<div className="campo">
				<label className="label">Nombre del cliente</label>
				{/* INPUT CONTROLADO: el valor que se ve en pantalla siempre
				    sale del estado (value), y cada tecla dispara onChange que
				    actualiza el estado. React manda; el DOM obedece. */}
				<input
					className="input"
					type="text"
					placeholder="Ej: Sofi"
					value={cliente.nombre}
					onChange={(e) => onCambiar('nombre', e.target.value)}
				/>
			</div>

			<div className="campo">
				<label className="label">Tipo de entrega</label>
				{/* Un <select> controlado funciona igual que un input:
				    value + onChange. */}
				<select className="select" value={cliente.entrega} onChange={(e) => onCambiar('entrega', e.target.value)}>
					<option value="local">Comer acá</option>
					<option value="llevar">Para llevar</option>
					<option value="delivery">Delivery</option>
				</select>
			</div>

			<div className="campo">
				<label className="label">Comentario para la cocina</label>
				<textarea
					className="textarea"
					placeholder="Sin cebolla, por favor..."
					value={cliente.comentario}
					onChange={(e) => onCambiar('comentario', e.target.value)}
				/>
				{/* Clase condicional según si se pasó del máximo */}
				<span className={`contador ${sePaso ? 'contador--error' : ''}`}>
					{largo} / {MAX_COMENTARIO}
				</span>
			</div>
		</div>
	)
}

export default FormularioCliente

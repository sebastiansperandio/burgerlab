/* ============================================================
   Boton.jsx — Etapa 6
   Componente de UI reutilizable. No sabe NADA del negocio:
   no sabe de hamburguesas, ni de pedidos. Solo sabe verse bien.
   ============================================================ */

function Boton({ variante, tamanio, ancho, children, ...rest }) {
	/* 👇 Armamos la lista de clases a partir de las props.
	   Empezamos siempre con la clase base 'btn' y le vamos sumando
	   modificadores solo si la prop vino. */
	const clases = ['btn']

	if (variante) clases.push('btn--' + variante) // primario | peligro | fantasma
	if (tamanio === 'sm') clases.push('btn--sm')
	if (ancho === 'block') clases.push('btn--block')

	return (
		/* 👇 LA CLAVE DE ESTE COMPONENTE: el spread de props.
		   Todo lo que le pasemos y no hayamos desestructurado arriba
		   (onClick, disabled, title, type, aria-label...) queda dentro
		   de `rest` y se lo entregamos tal cual al <button> nativo.

		   Sin esta línea tendríamos que escribir a mano:
		     onClick={onClick} disabled={disabled} title={title} ...
		   y cada vez que necesitáramos un atributo nuevo habría que
		   volver a tocar este archivo. Con `...rest`, nunca más. */
		<button className={clases.join(' ')} {...rest}>
			{/* children = lo que escribimos entre <Boton> y </Boton>.
			    Nos permite meter texto, emojis o incluso otros elementos. */}
			{children}
		</button>
	)
}

export default Boton

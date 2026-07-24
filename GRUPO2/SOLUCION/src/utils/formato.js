/* ============================================================
   formato.js
   Funciones auxiliares que NO son componentes.
   Van fuera de components/ porque no devuelven JSX: son helpers.
   ============================================================ */

// 8500 -> "$8.500"
// Lo escribimos UNA vez y lo reusamos en toda la app.
// Si mañana el local factura en dólares, se cambia acá y listo.
export function formatearPrecio(numero) {
	return '$' + numero.toLocaleString('es-AR')
}

// "local" -> "Comer acá"
// Traduce el value del <select> a algo lindo para mostrar en el ticket.
export function textoEntrega(tipo) {
	if (tipo === 'llevar') return 'Para llevar'
	if (tipo === 'delivery') return 'Delivery'
	return 'Comer acá'
}

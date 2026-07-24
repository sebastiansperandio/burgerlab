# ✅ BURGERLAB — Solución de referencia

> 🚨 **No abras esta carpeta antes de entregar tu proyecto.**
> No hay una única forma correcta de resolverlo: esta es **una** forma razonable.
> Si tu solución es distinta pero funciona y está bien organizada, está bien.

---

## Cómo correrlo

```bash
npm install
npm run dev
```

---

## Mapa de archivos

```
src/
├── components/
│   ├── Boton.jsx              → componente de UI reutilizable (children + ...rest)
│   ├── Header.jsx             → marca, badge de estado y botón abrir/cerrar
│   ├── MenuProductos.jsx      → grilla + filtro por categoría (estado local)
│   ├── TarjetaProducto.jsx    → una card de producto (sin estado)
│   ├── PanelPedido.jsx        → columna derecha: decide qué mostrar
│   ├── ItemPedido.jsx         → una línea del pedido
│   ├── FormularioCliente.jsx  → inputs controlados sobre un objeto de estado
│   └── Ticket.jsx             → comprobante final
├── data/menu.js               → los datos (dados)
├── utils/formato.js           → helpers que no son componentes
└── App.jsx                    → el cerebro: estados + acciones
```

---

## Las 6 decisiones que importan

### 1. Dónde vive cada estado

| Estado          | Dónde vive      | Por qué                                              |
| --------------- | --------------- | ---------------------------------------------------- |
| `cocinaAbierta` | `App`           | lo necesitan Header **y** MenuProductos               |
| `pedido`        | `App`           | lo necesitan PanelPedido, Ticket y el cálculo del total |
| `cliente`       | `App`           | lo necesitan FormularioCliente **y** Ticket           |
| `confirmado`    | `App`           | decide qué renderiza PanelPedido                      |
| `categoria`     | `MenuProductos` | **nadie más lo necesita** → se queda abajo            |

La regla: **el estado sube hasta el ancestro común más cercano de todos los
componentes que lo usan, y ni un nivel más.**

### 2. Lo que NO es estado

`total`, `items.length` y la lista filtrada del menú **se calculan** en cada render.
Guardarlos en un `useState` significa tener el mismo dato en dos lugares, y garantiza
que algún día se desincronicen (el clásico "el total no coincide con la lista").

```js
const total = pedido.reduce((acum, item) => acum + item.precio, 0)
```

> Si `reduce` todavía no te entra por los ojos, esto es exactamente lo mismo:
>
> ```js
> let total = 0
> for (const item of pedido) total += item.precio
> ```

### 3. Nunca mutar el estado

```js
// ❌ NO
pedido.push(nuevo)
cliente.nombre = 'Sofi'

// ✅ SÍ — siempre creamos algo nuevo
setPedido((anterior) => [...anterior, nuevo])
setCliente((anterior) => ({ ...anterior, nombre: 'Sofi' }))
```

React compara **referencias**. Si mutás el array/objeto que ya tenía, la referencia
es la misma, React cree que nada cambió y **no vuelve a renderizar**. El estado
cambió pero la pantalla no: el bug más frustrante para debuggear.

### 4. `lineaId`: el detalle que casi todos pasan por alto

El mismo producto puede pedirse dos veces. Si usás `producto.id` como `key` y como
criterio para borrar:

- React tira warning de keys duplicadas,
- y al borrar una papa, **se borran las dos**.

Por eso, al agregar, cada línea del pedido recibe un identificador propio:

```js
const nuevaLinea = { ...producto, lineaId: Date.now() + Math.random() }
```

### 5. Una sola función para los tres inputs

En vez de `cambiarNombre`, `cambiarEntrega` y `cambiarComentario`, una función con
**propiedad calculada**:

```js
function cambiarDatoCliente(campo, valor) {
	setCliente((anterior) => ({ ...anterior, [campo]: valor }))
}
```

Y en el input: `onChange={(e) => onCambiar('nombre', e.target.value)}`.

### 6. `Boton` con `...rest`

```jsx
function Boton({ variante, tamanio, ancho, children, ...rest }) {
	return <button className={clases} {...rest}>{children}</button>
}
```

Sacamos de las props solo lo que es "nuestro" (variante, tamaño, ancho) y **todo lo
demás** —`onClick`, `disabled`, `title`, `style`, `type`— pasa derecho al `<button>`
nativo. Si mañana necesitás `aria-label`, funciona sin tocar el componente.

---

## Formas de render condicional usadas

| Forma            | Dónde                       | Cuándo conviene                          |
| ---------------- | --------------------------- | ---------------------------------------- |
| `&&`             | tag "Nuevo", botón "Vaciar" | hay algo que mostrar, o nada             |
| ternario `? :`   | badge abierto/cerrado       | hay dos opciones y siempre se ve una     |
| `return` temprano | `PanelPedido` con ticket    | cambia **todo** el contenido             |
| clase condicional | `card--agotada`             | el markup es el mismo, cambia cómo se ve |

---

## Errores típicos que vas a ver corrigiendo

1. `onClick={onAgregar(producto)}` → se ejecuta al renderizar. Va `() => onAgregar(producto)`.
2. `key={index}` en listas donde se agrega y se borra → bugs raros al reordenar.
3. Un `useState` para el total → el número deja de coincidir con la lista.
4. Tres `useState` para el formulario cuando la consigna pedía un objeto.
5. Todo dentro de `App.jsx` en 300 líneas, sin componentes.
6. `pedido.push(...)` seguido de `setPedido(pedido)` → la pantalla no se actualiza.

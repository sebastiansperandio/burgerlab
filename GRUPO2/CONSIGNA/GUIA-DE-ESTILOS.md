# 🎨 Guía de estilos — BURGERLAB

**El CSS ya está resuelto. Vos no escribís estilos.**
Acá tenés todas las clases con el HTML listo para copiar y pegar dentro de tus componentes.

> ⚠️ Recordá que en JSX se escribe `className`, no `class`.
> Y que si querés combinar clases, van separadas por espacio: `className="btn btn--primario"`.

---

## 1. Estructura general

Todo el contenido de la app va dentro de un contenedor `.app`, y la parte principal se
parte en dos columnas con `.layout`:

```jsx
<div className="app">
  {/* header acá */}

  <div className="layout">
    <div>{/* columna izquierda: el menú */}</div>
    <div>{/* columna derecha: el pedido */}</div>
  </div>
</div>
```

En pantallas chicas el `.layout` pasa solo a una columna. No tenés que hacer nada.

---

## 2. Header

```jsx
<header className="header">
  <div className="header__marca">
    <span className="header__logo">🍔</span>
    <div>
      <div className="header__titulo">BURGERLAB</div>
      <div className="header__subtitulo">Comandas del mostrador</div>
    </div>
  </div>

  <div className="header__acciones">
    {/* el badge de estado y el botón van acá */}
  </div>
</header>
```

---

## 3. Badge de estado (abierto / cerrado)

```jsx
<span className="badge badge--abierto">🟢 Abierto</span>
<span className="badge badge--cerrado">🔴 Cerrado</span>
```

---

## 4. Panel

Cada bloque de contenido va dentro de un `.panel`:

```jsx
<section className="panel">
  <div className="panel__titulo">
    <span>🍟 Nuestro menú</span>
    <span className="suave">9 productos</span>
  </div>
  <p className="panel__ayuda">Tocá un producto para sumarlo al pedido.</p>

  {/* contenido */}
</section>
```

Si querés que el panel del pedido quede fijo mientras scrolleás:

```jsx
<section className="panel panel--sticky">...</section>
```

---

## 5. Grilla del menú + tarjeta de producto

```jsx
<div className="grid-menu">
  {/* acá van las TarjetaProducto */}
</div>
```

Una tarjeta:

```jsx
<article className="card">
  <div className="card__emoji">🍔</div>
  <div className="card__nombre">Clásica Doble</div>

  <div className="tags">
    <span className="tag">más pedida</span>
    <span className="tag tag--nuevo">Nuevo</span>
  </div>

  <p className="card__desc">Doble medallón, cheddar, lechuga y tomate.</p>

  <div className="card__pie">
    <span className="card__precio">$8.500</span>
    <button className="btn btn--primario btn--sm">Agregar</button>
  </div>
</article>
```

Cuando el producto está agotado, agregale `card--agotada`:

```jsx
<article className="card card--agotada">
  ...
  <span className="tag tag--agotado">Agotado</span>
</article>
```

**Etiquetas disponibles:**

| Clase           | Para qué                             |
| --------------- | ------------------------------------ |
| `tag`           | etiqueta gris genérica               |
| `tag tag--nuevo`   | producto nuevo (violeta)          |
| `tag tag--agotado` | sin stock (rojo)                  |
| `tag tag--picante` | opcional, para el Dragón 🌶️ (naranja) |

---

## 6. Botones

La clase base **siempre** es `btn`. Después le sumás modificadores:

```jsx
<button className="btn">Normal</button>
<button className="btn btn--primario">Confirmar pedido</button>
<button className="btn btn--peligro">Vaciar pedido</button>
<button className="btn btn--fantasma">Cancelar</button>

<button className="btn btn--primario btn--sm">Chiquito</button>
<button className="btn btn--primario btn--block">Ocupa todo el ancho</button>

<button className="btn btn--primario" disabled>Deshabilitado</button>
```

El estilo de `disabled` (gris, cursor prohibido) ya está resuelto: solo pasá el atributo.

---

## 7. Lista del pedido

```jsx
<ul className="lista">
  <li className="lista__item">
    <span className="lista__nombre">🍔 Clásica Doble</span>
    <span className="lista__precio">$8.500</span>
    <button className="btn btn--peligro btn--sm">✕</button>
  </li>
</ul>
```

Cuando no hay nada:

```jsx
<p className="vacio">Todavía no agregaste nada 🍔</p>
```

---

## 8. Total

```jsx
<div className="total">
  <span className="total__label">Total</span>
  <span className="total__valor">$13.900</span>
</div>
```

---

## 9. Formulario

```jsx
<div className="form">
  <div className="campo">
    <label className="label">Nombre del cliente</label>
    <input className="input" type="text" placeholder="Ej: Sofi" />
  </div>

  <div className="campo">
    <label className="label">Tipo de entrega</label>
    <select className="select">
      <option value="local">Comer acá</option>
      <option value="llevar">Para llevar</option>
      <option value="delivery">Delivery</option>
    </select>
  </div>

  <div className="campo">
    <label className="label">Comentario para la cocina</label>
    <textarea className="textarea" placeholder="Sin cebolla, por favor..." />
    <span className="contador">87 / 120</span>
  </div>
</div>
```

Cuando el texto se pasa del máximo:

```jsx
<span className="contador contador--error">134 / 120</span>
```

---

## 10. Ticket

```jsx
<div className="ticket">
  <div className="ticket__titulo">BURGERLAB</div>

  <div className="ticket__linea">
    <span>Cliente</span>
    <span>Sofi</span>
  </div>
  <div className="ticket__linea">
    <span>Entrega</span>
    <span>Delivery</span>
  </div>

  <div className="ticket__linea">
    <span>🍔 Clásica Doble</span>
    <span>$8.500</span>
  </div>
  <div className="ticket__linea">
    <span>🍟 Papas Cheddar</span>
    <span>$5.400</span>
  </div>

  <div className="ticket__linea ticket__total">
    <span>TOTAL</span>
    <span>$13.900</span>
  </div>
</div>
```

---

## 11. Avisos

```jsx
<div className="aviso aviso--ok">✅ ¡Pedido confirmado!</div>
<div className="aviso aviso--error">🔴 La cocina está cerrada.</div>
<div className="aviso aviso--info">💡 Agregá productos desde el menú.</div>
```

---

## 12. Utilidades

```jsx
<div className="fila">...</div>              {/* elementos en línea, con separación */}
<div className="fila fila--entre">...</div>  {/* uno a cada extremo */}
<span className="suave">texto chiquito gris</span>
<div className="mt-16">...</div>             {/* margen arriba */}
```

---

## 💡 Tip: clases condicionales en JSX

Vas a necesitar cambiar la clase según el estado. Dos formas:

```jsx
// con template string
<span className={`badge ${estaAbierto ? 'badge--abierto' : 'badge--cerrado'}`}>

// con concatenación
<article className={'card ' + (hayStock ? '' : 'card--agotada')}>
```

---

## 💰 Tip: formatear precios

Para que `8500` se vea como `$8.500`:

```js
const precio = 8500
precio.toLocaleString('es-AR')  // "8.500"
```

Te conviene armarte una función chiquita y reusarla en todos lados. 😉

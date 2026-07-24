# 🍔 BURGERLAB — Sistema de comandas

### Proyecto integrador · Props + State · Grupo 2

---

## 📖 La historia

Mati y Sofi son dueños de **BurgerLab**, una hamburguesería que arrancó hace dos años en el
garage de la casa y hoy tiene un local con seis mesas y una fila que da la vuelta a la esquina
los viernes.

El problema: **toman los pedidos en un anotador de papel.**

El resultado de eso, un viernes cualquiera:

- La letra de Mati es ilegible y en la cocina salen dos "Dragón Picante" en vez de una.
- Nadie sabe cuánto va el total hasta que suman a mano en la calculadora del celu.
- Se ofrecen productos que están agotados y el cliente se entera 15 minutos después.
- Cuando cierran la cocina a las 00:30, la gente sigue pidiendo porque nadie avisa.

Te contrataron a vos. No quieren una app gigante ni una base de datos: quieren
**una pantalla en la tablet del mostrador** donde el que atiende arme el pedido tocando
productos, vea el total en vivo y pueda imprimir un ticket.

**Ese es tu trabajo.** Y lo vas a construir desde cero, con tus manos, en un proyecto vacío.

---

## 🎯 Qué vas a entregar

Una única pantalla, dividida en dos:

```
┌───────────────────────────────────────────────────────────────┐
│  🍔 BURGERLAB                          [ 🟢 ABIERTO ] [botón] │
├──────────────────────────────────┬────────────────────────────┤
│                                  │                            │
│   MENÚ                           │   PEDIDO ACTUAL            │
│   ┌────────┐ ┌────────┐          │   • Clásica Doble   $8500 ✕│
│   │  🍔    │ │  🥓    │          │   • Papas Cheddar   $5400 ✕│
│   │ Clásica│ │ Smoky  │          │                            │
│   │  $8500 │ │  $9800 │          │   TOTAL        $13.900     │
│   │[Agregar]│ │[Agregar]│         │                            │
│   └────────┘ └────────┘          │   DATOS DEL CLIENTE         │
│   ┌────────┐ ┌────────┐          │   [nombre......]           │
│   │  🌶️    │ │  🥬    │          │   [mesa / delivery]        │
│   │ NUEVO  │ │AGOTADO │          │   [comentario.....]        │
│   └────────┘ └────────┘          │                            │
│                                  │   [ CONFIRMAR PEDIDO ]     │
└──────────────────────────────────┴────────────────────────────┘
```

---

## 🚀 Parte 0 — Arrancar el proyecto (desde cero de verdad)

### 1. Crear el proyecto con Vite

Parate en la carpeta donde guardás tus proyectos y corré:

```bash
npm create vite@latest burgerlab
```

Cuando te pregunte, elegí:

- **Framework** → `React`
- **Variant** → `JavaScript`

Después:

```bash
cd burgerlab
npm install
npm run dev
```

Abrí la URL que te muestra la terminal (algo como `http://localhost:5173`).
Deberías ver la pantalla violeta de Vite con los logos girando. 🎉

### 2. Limpiar lo que trae Vite por defecto

Vite te deja un montón de cosas de ejemplo que **no vas a usar**. Sacalas:

**Borrá estos archivos:**

```
src/assets/react.svg
public/vite.svg
```

**Vaciá / reemplazá estos:**

| Archivo         | Qué hacer                                                                                        |
| --------------- | ------------------------------------------------------------------------------------------------ |
| `src/App.jsx`   | Borrá **todo** el contenido. Escribí de cero un componente `App` que devuelva `<h1>BurgerLab</h1>` |
| `src/App.css`   | Borrá todo y pegá el `App.css` que te damos (ver Parte 0.3)                                      |
| `src/index.css` | Borrá todo y pegá el `index.css` que te damos                                                    |
| `index.html`    | Cambiá el `<title>` a `BurgerLab` y sacá la línea del favicon `vite.svg`                          |

**No toques:** `src/main.jsx`, `vite.config.js`, `package.json`.

> ✅ **Check:** guardá, mirá el navegador. Tiene que verse un fondo oscuro y el texto
> "BurgerLab". Sin logos, sin contador, sin "Edit src/App.jsx and save to test HMR".
> Si todavía ves algo de Vite, no terminaste de limpiar.

### 3. Copiar los archivos que te damos resueltos

De la carpeta `CONSIGNA/archivos-para-copiar/` copiá:

| Copiá este archivo | A esta ruta de tu proyecto |
| ------------------ | -------------------------- |
| `index.css`        | `src/index.css`            |
| `App.css`          | `src/App.css`              |
| `menu.js`          | `src/data/menu.js`         |

(La carpeta `src/data/` no existe, creala.)

> 💛 **El CSS ya está 100% resuelto.** No tenés que escribir una sola línea de estilos.
> Todas las clases que necesitás están documentadas en **[GUIA-DE-ESTILOS.md](./GUIA-DE-ESTILOS.md)**,
> con el HTML listo para copiar y pegar. Tu cabeza tiene que estar puesta en React, no en CSS.

### 4. Crear tu estructura de trabajo

```
src/
├── components/     ← creala vos, acá van tus componentes (.jsx)
├── data/
│   └── menu.js
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

Cada componente en **su propio archivo**, con la primera letra en mayúscula:
`TarjetaProducto.jsx`, `ItemPedido.jsx`, etc.

---

## 🧩 Parte 1 — La consigna

Está dividida en **6 etapas**. Hacelas en orden: cada una se apoya en la anterior.
Después de cada etapa, **mirá el navegador y probá que funcione** antes de seguir.

---

### Etapa 1 — El cartel de "abierto / cerrado" 🔔

> _"Cuando cerramos la cocina, la gente sigue pidiendo. Quiero un botón para cortar el chorro."_ — Sofi

En el header de la app tiene que haber:

- El logo 🍔, el nombre **BURGERLAB** y un subtítulo (inventalo).
- Un **cartel de estado** que diga `🟢 Abierto` o `🔴 Cerrado`.
- Un **botón** que cambie ese estado cada vez que lo tocás.

Requisitos:

- El estado arranca en **abierto**.
- El texto del botón acompaña: si está abierto dice "Cerrar cocina", si está cerrado dice "Abrir cocina".
- El cartel usa una clase distinta según el estado (`badge--abierto` / `badge--cerrado`).
- El header tiene que ser **un componente aparte**, no código suelto dentro de `App`.

> 🧠 Pensá: ¿de quién es ese estado? ¿Quién necesita saber si el local está abierto? Si el
> botón vive en el header pero después el menú también necesita saberlo... ¿dónde conviene
> que viva el dato?

---

### Etapa 2 — El menú 🍟

Mostrá todos los productos de `menu.js` como tarjetas.

Creá un componente **`TarjetaProducto`** que reciba la información **por props** y muestre:

- El emoji grande, el nombre, la descripción y el precio.
- Las **etiquetas** del producto (`etiquetas` es un array de strings).
- Si el producto es nuevo (`esNueva`), una etiqueta extra que diga **NUEVO**.
- Si no hay stock (`hayStock: false`), una etiqueta **AGOTADO** y la tarjeta apagada
  (clase `card--agotada`).
- Un botón **"Agregar"**.

Requisitos:

- El botón "Agregar" tiene que estar **deshabilitado** (`disabled`) si el producto está agotado
  **o si la cocina está cerrada**.
- Los precios se muestran formateados: `$8.500`, no `8500`.
  (Buscá `toLocaleString` — sí, te dejamos googlear esta 😉)

> 🧠 Pensá: `TarjetaProducto` no debería saber **qué pasa** cuando la tocás. Solo avisa.
> ¿Cómo hace un hijo para avisarle algo al padre?

---

### Etapa 3 — El pedido 🧾

Al tocar "Agregar", el producto se suma al **pedido actual** (el panel de la derecha).

- Mostrá la lista de productos agregados: emoji, nombre, precio y un botón ✕ para sacarlo.
- Si el pedido está vacío, mostrá un mensaje simpático en vez de una lista vacía
  (clase `vacio`). Ej: _"Todavía no agregaste nada. La panza espera."_
- Mostrá cuántos ítems hay en el pedido, al lado del título del panel.
- Mostrá el **TOTAL** sumando todos los precios, formateado (`$13.900`).
- Un botón **"Vaciar pedido"** que borra todo. Solo aparece si hay algo en el pedido.

Requisitos:

- Se puede agregar **el mismo producto más de una vez** (la gente pide dos papas, pasa).
- El botón ✕ tiene que borrar **solo ese ítem**, no todos los iguales.
  ⚠️ Ojo con esto: si dos ítems tienen el mismo `id`... ¿cómo los distinguís?
- El total **no es un estado nuevo**. Se calcula a partir del pedido.

> 🧠 Pensá: cada línea del pedido necesita un identificador único **propio**, distinto del
> id del producto. Se te ocurre algo con `Date.now()`?

---

### Etapa 4 — Los datos del cliente 📇

Debajo del pedido, un formulario con:

- **Nombre del cliente** (input de texto).
- **Tipo de entrega**: un `<select>` con `Comer acá`, `Para llevar`, `Delivery`.
- **Comentario para la cocina** (textarea) — ej: _"sin cebolla, la cebolla es el enemigo"_.

Requisitos:

- Los tres campos se guardan en **un único estado**, que es un **objeto**. No tres `useState`.
- El comentario tiene un máximo de **120 caracteres**: mostrá el contador
  (`87 / 120`) y ponelo en rojo (`contador--error`) si se pasa.
- Todos los inputs son **controlados**.

---

### Etapa 5 — Confirmar el pedido ✅

Un botón grande **"Confirmar pedido"** al final del panel.

Requisitos:

- El botón está **deshabilitado** si: el pedido está vacío, **o** no cargaron el nombre del
  cliente, **o** la cocina está cerrada.
- Al confirmar, se muestra un **ticket** (usá las clases `ticket`, ver la guía de estilos) con:
  nombre del cliente, tipo de entrega, la lista de productos con sus precios, el total,
  y el comentario si es que escribieron uno.
- Mientras el ticket está en pantalla, **no se ve el formulario ni la lista** — se ve el ticket.
- Un botón **"Nuevo pedido"** que cierra el ticket, vacía el pedido y limpia el formulario,
  dejando todo listo para el próximo cliente.

> 🧠 Pensá: "mostrar el ticket sí o no" es un estado más. Y "limpiar todo" es simplemente
> volver los estados a su valor inicial.

---

### Etapa 6 — Un botón para gobernarlos a todos 🎛️

Ya escribiste `<button className="btn btn--primario">`, `<button className="btn btn--sm">`,
`<button className="btn btn--peligro btn--sm">`... unas quince veces.

Creá un componente **`Boton`** reutilizable y reemplazá **todos** los botones de la app por él.

Requisitos:

- El texto del botón viene por **`children`** (para poder escribir `<Boton>Agregar 🍔</Boton>`).
- Recibe una prop para elegir el estilo (primario / peligro / fantasma / normal).
- Recibe una prop para el tamaño (chico o normal).
- Y acá lo importante: tiene que seguir funcionando `onClick`, `disabled`, `title`, `type`...
  **sin que vos escribas una prop para cada uno.** (¿Te suena `...rest`?)

> ✅ **Check final:** si después de este refactor la app sigue funcionando exactamente igual
> que antes, lo hiciste bien. Eso es un refactor.

---

## ⭐ Etapas bonus (si te sobra tiempo o te copó)

Solo si terminaste todo lo anterior y funciona:

1. **Filtro por categoría** — botones `Todo · Burgers · Acompañamientos · Bebidas · Postres`
   que filtran el menú en vivo. El botón de la categoría activa se ve distinto.
2. **Cantidades** — en vez de repetir el ítem, que diga `Papas Cheddar x3` con botones `−` y `+`.
3. **Propina** — botones `0% · 10% · 15%` que se suman al total y aparecen en el ticket.
4. **Buscador** — un input que filtra los productos del menú por nombre mientras escribís.
5. **Modo "sacar del menú"** — un botón en cada card que marca el producto como agotado
   sin recargar la página (ojo: el menú pasa a ser estado).

---

## ✅ Checklist de entrega

Antes de decir "terminé", verificá:

- [ ] El proyecto lo creaste vos con Vite y no queda **nada** del template por defecto.
- [ ] Tenés al menos **5 componentes** propios en `src/components/`, cada uno en su archivo.
- [ ] `App.jsx` no tiene 400 líneas: delega en componentes.
- [ ] Usaste `children` en al menos un componente.
- [ ] Usaste **funciones pasadas por props** para comunicar hijo → padre.
- [ ] Hay **render condicional** en al menos 4 lugares distintos.
- [ ] Todo lo que se muestra con `.map()` tiene su `key` correcta.
- [ ] La consola del navegador **no tiene ni un warning en rojo o amarillo**.
- [ ] No escribiste CSS propio (salvo que hayas querido agregar algo extra).
- [ ] Probaste el flujo completo: agrego → saco → confirmo → nuevo pedido.

---

## 📏 Cómo se evalúa

| Qué miramos                                                                            | Peso |
| -------------------------------------------------------------------------------------- | ---- |
| Que **funcione** lo pedido                                                             | 35%  |
| **División en componentes**: chicos, con una responsabilidad, con nombres claros        | 25%  |
| **Manejo de estado**: dónde vive, que no haya estado duplicado ni derivado innecesario | 25%  |
| **Props**: bien nombradas, sin pasar cosas de más, comunicación hijo → padre limpia     | 15%  |

---

## 🚨 Reglas del juego

1. **No mires la carpeta `SOLUCION/`** hasta haber entregado. Ahí no hay magia, hay una
   forma posible de resolverlo — pero si la leés antes, te robás el aprendizaje a vos mismo.
2. **Está permitido googlear** sintaxis, MDN, la doc de React. Está permitido pelearse con
   un error 40 minutos: eso es el trabajo.
3. **Preguntá cuando estés trabado de verdad**, no cuando estés incómodo. Son cosas distintas.
4. Si algo de la consigna no está claro, **decidí vos y anotá tu decisión** en un comentario.
   Un dev real toma decisiones con información incompleta todo el tiempo.

---

## 📚 Material de apoyo

- Todo lo que necesitás de React ya lo viste en `PROPS-CHALLENGES` y en los desafíos
  **1 al 5** de `STATE-CHALLENGES`. Volvé a esos archivos cuando dudes.
- Las clases CSS, con ejemplos de HTML listos: **[GUIA-DE-ESTILOS.md](./GUIA-DE-ESTILOS.md)**

Ahora sí: creá la carpeta, corré Vite y empezá. 🔥

import Buton from "./Button";


export default function Pedidos({isOpen, listaPedidos, eliminar, limpiar, monedaLocal}) {


    console.log(listaPedidos)
    const total = listaPedidos.reduce((acumulado, pedido) => {
    return acumulado + (pedido.precio * pedido.cantidad);
}, 0);

    return (
        <section className="panel panel--sticky">
            <h2 className="panel__titulo">Pedido: 
                {listaPedidos.length !== 0
                    &&  <Buton
                            estilo={'btn btn--peligro'}
                            onClick={() => limpiar()}
                            size={'sm'}
                            disabled={!isOpen}
                        >Vaciar Pedido</Buton>
                }
            </h2>

            {listaPedidos.length === 0
                ?   <p className="vacio">Todavía no agregaste nada 🍔</p>
                :   <ul className="lista">
                        {listaPedidos.map( (pedido) => (
                            <li key={pedido.id} className="lista__item">
                                <span className="lista__nombre">{`${pedido.emoji} ${pedido.nombre}: ${pedido.cantidad}`}</span>
                                <span className="lista__precio"> $ {monedaLocal(pedido.precio * pedido.cantidad)}</span>
                                <button 
                                    className="btn btn--peligro btn--sm"
                                    onClick={() => eliminar(pedido.id)}
                                    disabled={!isOpen}
                                    >✕</button>
                            </li>
                        ))}
                    </ul>
                    }
            <div className="total">
                <span className="total__label">Total</span>
                <span className="total__valor">${monedaLocal(total)}</span>
            </div>
        </section>
    )
}


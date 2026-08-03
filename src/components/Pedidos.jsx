

export default function Pedidos({listaPedidos, monedaLocal}) {
    
    console.log(listaPedidos)

    return (

        <section className="panel panel--sticky">
            {listaPedidos.length === 0
                ?   <p className="vacio">Todavía no agregaste nada 🍔</p>
                :   <ul className="lista">
                        {listaPedidos.map( (pedido) => (
                            <li key={pedido.id} className="lista__item">
                                <span className="lista__nombre">{`${pedido.emoji} ${pedido.nombre}: ${pedido.cantidad}`}</span>
                                <span className="lista__precio"> $ {monedaLocal(pedido.precio)}</span>
                                <button 
                                    className="btn btn--peligro btn--sm"
                                    >✕</button>
                            </li>
                        ))}
                    </ul>
                    }
        </section>
    )
}

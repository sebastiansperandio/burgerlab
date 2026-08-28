import Buton from "./Button"


export default function Productos({combos, isOpen, monedaLocal, agregar}){


    return (

        combos.map( (combo) => (  
            <article key={combo.id}className={`card ${combo.hayStock ? '' : 'card--agotada'}`}>
                    <div className="card__emoji">{combo.emoji}</div>
                    <div className="card__nombre">{combo.nombre}</div>
    
                    <div className="tags">
                        {combo.etiquetas.map((etiqueta) => (
                            <span 
                                key={etiqueta}
                                className={`tag tag--${etiqueta}`}>
                                    {etiqueta}
                                </span>
                        ))}
                        {combo.esNueva && <span className="tag tag--nuevo">Nuevo</span>}
                    </div>

                    <p className="card__desc">{combo.descripcion}</p>

                    <div className="card__pie">
                        <span className="card__precio"> $ {monedaLocal(combo.precio)}</span>
                        <Buton
                            estilo={'primario'}
                            size={'sm'}
                            disabled={!isOpen || !combo.hayStock}
                            onClick={() => agregar(combo)}
                        >
                            Agregar
                        </Buton>
                    </div>
            </article>
        ))
    )

}
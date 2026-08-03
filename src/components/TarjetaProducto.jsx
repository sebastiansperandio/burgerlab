import Buton from "./Button"


export default function Productos({combos, isOpen}){

    function monedaLocal(precio){
        return precio.toLocaleString('es-AR')
    }

    return (

        combos.map( (combo) => (  
            <article key={combo.id}className={`card ${combo.hayStock ? '' : 'card--agotada'}`}>
                    <div className="card__emoji">{combo.emoji}</div>
                    <div className="card__nombre">{combo.nombre}</div>
    
                    <div className="tags">
                        <span className={`tag ${combo.nombre === 'Dragón Picante' ? 'tag--picante' : ''}`}>{combo.etiquetas}</span>
                        {combo.esNueva && <span className="tag tag--nuevo">Nuevo</span>}
                    </div>

                    <p className="card__desc">{combo.descripcion}</p>

                    <div className="card__pie">
                        <span className="card__precio"> $ {monedaLocal(combo.precio)}</span>

                        <Buton
                            estilo={'primario'}
                            size={'sm'}
                            disabled={!isOpen}
                        >
                            Agregar
                        </Buton>
                    </div>
            </article>
        ))
    )

}
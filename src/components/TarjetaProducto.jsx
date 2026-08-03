import Buton from "./Button"


export default function Productos({combos, isOpen}){

    console.log(combos)

    return (

        combos.map( (combo) => (  
            <article className="card">
                    <div className="card__emoji">{combo.emoji}</div>
                    <div className="card__nombre">{combo.nombre}</div>

                    <div className="tags">
                        <span className="tag">más pedida</span>
                        <span className="tag tag--nuevo">Nuevo</span>
                    </div>

                    <p className="card__desc">{combo.descripcion}</p>

                    <div className="card__pie">
                        <span className="card__precio">{combo.precio}</span>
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
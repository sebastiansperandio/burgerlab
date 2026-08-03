import Buton from "./Button"
import { MENU } from "../data/menu"

export default function Productos({isOpen}){

    console.log(MENU)

    return (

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
                <Buton
                    estilo={'primario'}
                    size={'sm'}
                    disabled={!isOpen}
                >
                    Agregar
                </Buton>
            </div>
        </article>
    )

}
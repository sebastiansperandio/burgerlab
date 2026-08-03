import Buton from "./Button"


export default function Header({isOpen, toggleIsOpen}) {

    return (
        <header className="header">
            <div className="header__marca">
                <span className="header__logo">🍔</span>
            <div>
            <div className="header__titulo">BURGERLAB</div>
                <div className="header__subtitulo">Comandas del mostrador</div>
                </div>
            </div>

            <div className="header__acciones">
                {isOpen
                    ? <span className="badge badge--abierto">🟢 Abierto</span>
                        
                    : <span className="badge badge--cerrado">🔴 Cerrado</span>
                }
                <Buton 
                    onClick={toggleIsOpen}
                    isOpen={isOpen} 
                    toggleIsOpen={toggleIsOpen}
                    estilo={'primario'}
                    size={'sm'}
                    >
                        {isOpen ? 'Cerrar Cocina' : 'Abrir Cocina'}
                </Buton>
            </div>
        </header>
    )

}
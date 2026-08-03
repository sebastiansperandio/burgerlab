
export default function Buton({children, estilo, size, onClick, disabled, ...rest}) {
    
    return (
        <button 
            className={`btn btn--${estilo} btn--${size}`}
            onClick={onClick}
            disabled={disabled}
            >
                {children}
        </button>
    )
}
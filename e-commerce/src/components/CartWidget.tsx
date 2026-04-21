// import { useContext } from "react"
import { useCart } from "../context/CartContext"

export function CartWidget() {

    const  {cart} = useCart()


    return (
        <div style={{ display: 'flex', alignItems: 'center', width: '60px' }}>
            {/* 1. El ícono (podés usar un emoji o una imagen) */}
            <span style={{ fontSize: '1.5rem' }}>🛒</span>

            {/* 2. El número de notificación (hardcodeado por ahora) */}
            <span style={{
                backgroundColor: 'red',
                color: 'white',
                borderRadius: '50%',
                padding: '2px 6px',
                fontSize: '0.8rem',
                marginLeft: '-10px', // Para que se solape un poquito con el ícono
                marginTop: '-15px'
            }}>
                {cart.length}
            </span>
        </div>
    )
}
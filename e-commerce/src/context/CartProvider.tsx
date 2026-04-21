import { ReactNode, useState } from "react"
import { CartContext } from "./CartContext"

interface CartProviderProps{
    children: ReactNode
}

export function CartProvider( {children}:CartProviderProps ){
    const [cart, setCart] = useState<any[]>([])

    const addItem = (item: any)=>{
        setCart([...cart, item])
    }

    const clearCart = ()=> setCart([])
    return(
        <CartContext.Provider value= {{cart, clearCart, addItem}} >
            {children}
        </CartContext.Provider>
    )
}
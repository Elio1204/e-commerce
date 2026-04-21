import { createContext, useActionState, useContext } from "react";

// Ahora se crea la caja

export const CartContext = createContext<any>(null)

export const useCart = ()=>{
    const context = useContext(CartContext)
    if(!context){
        throw new Error("useCart debe usarse dentro de un CartProvider");
    }
    return context;
}
import { useState, useEffect } from "react";
import { getProducts } from '../asyncMock';
import { ItemList } from "./ItemList";
import { Item } from "./Item";

interface ItemListContainerProps {
    greeting: string;
}

export function ItemListContainer({ greeting }: ItemListContainerProps) {

    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(()=>{
        getProducts()
        .then((res:any)=>{
            setProducts(res)
        })
        .finally( ()=>{
                setLoading(false)
        })
    }, [])

    if(loading){
        return(
            <h2>CArgando productos</h2>
        )
    }



    return (
        <div style={{ padding: '40px', backgroundColor: '#f0f0f0' }}>
            {/* 3. Usamos la prop que nos pasaron */}
            <h1 style={{ color: '#333', textAlign: 'left' }}>
                {greeting}
            </h1>

            <ItemList items= {products} />
        </div>
    )
}
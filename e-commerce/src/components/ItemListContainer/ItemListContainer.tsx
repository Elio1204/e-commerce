import { useState, useEffect } from "react";
import { ItemList } from "../ItemList";
import { ItemListUsers } from "./ItemList";

export function ItemListContainerii() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(()=>{
        //Se llama a al API
        fetch("https://jsonplaceholder.typicode.com/users")
        .then(response => response.json())
        .then((data)=>{
            // 'data' es un objeto de meli
            setProducts(data)
        })
        .catch((err)=>{console.log('Error:', err)})
        .finally(()=>{
            setLoading(false)
        })
    },[])

    if(loading){
        return(
            <h2>Cargando productos de mercado libre...</h2>
        )
    }

    return(
        <div style={{ padding: '20px' }}>
            <h1>Resultados de la busqueda</h1>
            <ItemListUsers ItemUser= {products} />
        </div>
    )
}
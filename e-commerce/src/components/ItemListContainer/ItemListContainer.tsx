import { useState, useEffect } from "react";
import { ItemList } from "../ItemList";
import { ItemListUsers } from "./ItemList";
import { useParams } from "react-router-dom";

export function ItemListContainerii() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    const { categoryId } = useParams();
    console.log('categoria eleg', categoryId )

    useEffect(()=>{
        //Se llama a al API
        fetch("https://jsonplaceholder.typicode.com/users")
        .then(response => response.json())
        .then((data)=>{

            // Logica del filtrado
            if(categoryId){
                const filteredUser = data.filter((user:any)=>user.username.toLowerCase()=== categoryId)
                setProducts(filteredUser)
            }else{
                setProducts(data)
            }            
        })
        .catch((err)=>{console.log('Error:', err)})
        .finally(()=>{
            setLoading(false)
        })
    },[categoryId])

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
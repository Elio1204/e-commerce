import { useState, useEffect } from "react";

import { ItemDetail } from "./ItemDetail";

import { useParams } from "react-router-dom";

export function ItemDetailContaineriii(){
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    const {id} = useParams();

    useEffect(()=>{

        setLoading(true);
        fetch(`https://jsonplaceholder.typicode.com/users/${id}`)

        .then(res => res.json())

        .then(data => setUser(data))
        .catch(err => console.log("Error:", err))
        .finally(()=>setLoading(false))
        },[id])

        if(loading)return <h2> CArgando la ficha del usuario {id} </h2>

        return(
            <div style= {{ backgroundColor: '#28a745', color: 'white', padding: '10px' }} >
                    <ItemDetail user = {user}/>
            </div>

        )

}
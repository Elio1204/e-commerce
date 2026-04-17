import { useState, useEffect } from "react";

import { ItemDetail } from "./ItemDetail";

export function ItemDetailContaineriii(){
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/users/1")

        .then(res => res.json())

        .then(data => setUser(data))
        .catch(err => console.log("Error:", err))
        .finally(()=>setLoading(false))
        },[])

        if(loading)return <h2> CArgando la ficha del usuario </h2>

        return(
            <div style= {{ backgroundColor: '#28a745', color: 'white', padding: '10px' }} >
                    <ItemDetail user = {user}/>
            </div>

        )

}
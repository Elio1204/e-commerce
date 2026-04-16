import { useState, useEffect } from "react";

export function ClickTracker(){
    const [clicks, setClicks] = useState(0)
    const [ultimoClick, setUltimoClick] = useState('Ninguno todavia')

    // Se def la funcion qu emaneja el click y aumenta el contador
    const manejaClick = ()=>{
        setClicks(clicks + 1)
    }


    // El effect que se ejecuta cada vez que el click cambia
    useEffect(()=>{
        if(clicks > 0){
            const ahora = new Date().toLocaleString();
            setUltimoClick(ahora)
        }
    }, [clicks])

    return(
        <div style={{ border: '2px solid blue', padding: '20px', borderRadius: '10px' }}>
            <h2>Contador de Clicks</h2>
            <p>Cantidad de veces cliqueado: <strong>{clicks}</strong></p>
            <p>Último click: <small>{ultimoClick}</small></p>
            
            <button onClick={manejaClick}>
                ¡Hacé click acá!
            </button>
        </div>
    )

}
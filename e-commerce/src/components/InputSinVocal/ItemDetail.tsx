import { ItemCount } from "./ItemCount";


export function ItemDetailAviso() {
    

    const manejarAviso = (cantidad: number) => {
        alert(`¡Aviso recibido! El usuario quiere comprar: ${cantidad}`);
    };

    return (
        <div style={{ border: '2px dashed gray', padding: '20px' }} >
            <h1>Padre (ItemDetail)</h1>

            <ItemCount stock={10} onAdd={manejarAviso} />
        </div>
    )

}
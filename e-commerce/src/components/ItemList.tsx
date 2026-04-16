import { Item } from "./Item";
//aca es para recibir los productos del item y mapearlos tipo foreach
export function ItemList({items}:any){
    return(
        <div style={{ display: 'flex', flexWrap: 'wrap' }}>
            {items.map((prod: any) => (
                // Usamos la KEY para que React sea eficiente
                <Item key={prod.id} {...prod} /> 
            ))}
        </div>
    )

}
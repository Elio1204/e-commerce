import { ItemUsers } from "./Item";

export function ItemListUsers({ItemUser}:any){
    return(
        <div style={{ display: 'flex', flexWrap: 'wrap' }} >
                {ItemUser.map((prod:any)=>
                    <ItemUsers key={prod.id} {...prod} />
                )}
        </div>  
    )
}
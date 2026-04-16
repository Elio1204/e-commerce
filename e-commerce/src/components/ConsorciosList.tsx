import { Consorcios } from "./Consorcios";

export function ConsorciosList( {consorcios}:any ){
        return(
            <div style={{ display: 'flex', flexWrap: 'wrap' }} >
                {consorcios.map((prod:any)=>{

                    return <Consorcios key={prod.id} {...prod} />
                })}
            </div>
        )
}
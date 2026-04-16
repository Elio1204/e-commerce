export function Consorcios({id, nombre, direccion, deuda}: any){
            return(
            <div style={{ border: '1px solid #ccc', padding: '10px', margin: '10px', borderRadius: '8px' }}>
            <h3>{nombre}</h3>
            <p>{direccion}</p>

            {deuda ?(
                <h4 style={{color: 'red'}}> Tiene deuda </h4>
            ) : (
                <h4 style={{color: 'green'}}> No tiene deuda </h4>
            )}
            
            <button>Ver detalle</button>
            </div>
        )
}
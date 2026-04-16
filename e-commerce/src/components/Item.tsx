export function Item( {id,name,description,stock}: any ){
        return(
            <div style={{ border: '1px solid #ccc', padding: '10px', margin: '10px', borderRadius: '8px' }}>
            <h3>{name}</h3>
            <p>{description}</p>
            <p>Stock disponible: {stock}</p>
            <button>Ver detalle</button>
            </div>
        )
}
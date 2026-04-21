import { Link } from "react-router-dom"
export function ItemUsers({ id, name, username, email }: any) {
    return (
        <div style={{ border: '1px solid #ccc', padding: '10px', margin: '10px', borderRadius: '8px' }}>
            <h3>{name}</h3>
            <p>{username}</p>
            <p>Stock disponible: {email}</p>
            <Link to={`/item/${id}`}>
            <button>Ver detalle</button>
            </Link>
            </div>
        )
}
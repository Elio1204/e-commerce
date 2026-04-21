import { Link, NavLink } from 'react-router-dom';

export function ItemDetail({ user }: any) {
    

    if (!user) return null;

    return (
        <div style={{ padding: '20px', border: '1px solid white' }}>
            {/* 3. Accedemos directo a las propiedades, SIN mapear */}
            <h2>Detalle de: {user.name}</h2>
            <hr />
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Ciudad:</strong> {user.address?.city}</p>
            <p><strong>Empresa:</strong> {user.company?.name}</p>
            
            <Link to='/empleado' >
                <button>Volver al listado</button>
            </Link>
            
        </div>
    );
}
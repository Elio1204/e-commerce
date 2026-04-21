import { CartWidget } from "./CartWidget";
import { Link, NavLink } from 'react-router-dom';
// Asegurate de importar tu hook personalizado
// import { useCart } from "../context/CartContext"; 
import { useCart } from "../context/CartContext";

export function NavBar() {
    // 1. El hook VA ADENTRO del componente
    // 2. Traemos 'cart' (o lo que necesites) directamente
    const { cart } = useCart(); 

    const navStyle = {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '1rem 2rem',
        backgroundColor: '#282c34',
        color: 'white',
        fontFamily: 'sans-serif'
    };

    const linkStyle = {
        color: 'white',
        textDecoration: 'none',
        marginLeft: '20px'
    };

    return (
        <nav style={navStyle}>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
                <Link to='/' style={linkStyle}> Mi app</Link>
            </div>
            <div style={{ display: 'flex', alignItems: 'center' }}>
                <Link to="/" style={linkStyle}>Inicio</Link>
                <NavLink to="/consorcios" style={linkStyle}>Consorcios</NavLink>
                <NavLink to='/empleado' style={linkStyle}>Empleados</NavLink>
                <NavLink to="/category/usuarios" style={linkStyle}> Usuarios </NavLink>
                
                {/* Ejemplo: mostrar la cantidad de items en el carrito
                <h3 style={{ marginLeft: '20px', fontSize: '1rem' }}> 
                    Items: <strong>{cart.length}</strong> 
                </h3> */}
                
                <CartWidget />
            </div>
        </nav>
    );
}
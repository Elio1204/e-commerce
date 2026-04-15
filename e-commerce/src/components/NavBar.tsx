import { CartWidget } from "./CartWidget";

export function NavBar() {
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
                MiLogo
            </div>
            <div style={{ display: 'flex' }}>
                <a href="#inicio" style={linkStyle}>Inicio</a>
                <a href="#servicios" style={linkStyle}>Servicios</a>
                <a href="#contacto" style={linkStyle}>Contacto</a>
        
                <CartWidget />
            </div>
        </nav>
    );
    
}
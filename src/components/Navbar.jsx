import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { totalItems } = useCart();

  return (
    <header className="navbar">
      <div className="container navbar-content">
        <Link to="/" className="navbar-brand">
          🌱 Raíz Viva
        </Link>

        <nav>
          <ul className="navbar-links">
            <li><Link to="/">Inicio</Link></li>
            <li><Link to="/catalogo">Catálogo</Link></li>
            <li><Link to="/nosotros">Nosotros</Link></li>
            <li><Link to="/blog">Blog</Link></li>
            <li><Link to="/contacto">Contacto</Link></li>
          </ul>
        </nav>

        <div className="navbar-actions">
          <Link to="/carrito" className="btn-outline">
            🛒 Carrito {totalItems > 0 && `(${totalItems})`}
          </Link>
          <Link to="/login" className="btn-primary">Iniciar Sesión</Link>
        </div>
      </div>
    </header>
  );
}
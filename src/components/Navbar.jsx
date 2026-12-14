import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { totalItems } = useCart();
  const { user, logoutUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  // Toma solo el primer nombre y lo deja en formato Título (ej: "Gabriel")
  const firstName = user?.name
    ? user.name.trim().split(' ')[0].charAt(0).toUpperCase() +
      user.name.trim().split(' ')[0].slice(1).toLowerCase()
    : '';

  return (
    <header className="navbar">
      <div className="container navbar-content">
        <Link to="/" className="navbar-brand" style={{ whiteSpace: 'nowrap' }}>
          🌱 Raíz Viva
        </Link>

        <nav>
          <ul className="navbar-links">
                        {user?.esAdmin && (
              <li className="nav-item">
                <Link className="nav-link fw-bold text-success" to="/admin">
                  <i className="bi bi-shield-lock me-1"></i>
                  Panel Admin
                </Link>
              </li>
            )}
            <li><Link to="/">Inicio</Link></li>
            <li><Link to="/catalogo">Catálogo</Link></li>
            <li><Link to="/nosotros">Nosotros</Link></li>
            <li><Link to="/blog">Blog</Link></li>
            <li><Link to="/contacto">Contacto</Link></li>
          </ul>
        </nav>

        <div className="navbar-actions" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <Link
            to="/carrito"
            className="btn-outline"
            style={{ whiteSpace: 'nowrap', padding: '0.45rem 0.85rem', fontSize: '0.9rem' }}
          >
            🛒 Carrito {totalItems > 0 && `(${totalItems})`}
          </Link>

          {user ? (
            <>
              <Link
                to="/perfil"
                className="btn-outline"
                title={user.name}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  whiteSpace: 'nowrap',
                  padding: '0.45rem 0.85rem',
                  fontSize: '0.9rem',
                }}
              >
                {user.picture && (
                  <img
                    src={user.picture}
                    alt={user.name}
                    style={{
                      width: '20px',
                      height: '20px',
                      borderRadius: '50%',
                      objectFit: 'cover',
                    }}
                  />
                )}
                <span>{firstName}</span>
              </Link>

              <button
                type="button"
                onClick={handleLogout}
                className="btn-primary"
                style={{ whiteSpace: 'nowrap', padding: '0.45rem 0.85rem', fontSize: '0.9rem' }}
              >
                Salir
              </button>
            </>
          ) : (
            <Link to="/login" className="btn-primary" style={{ whiteSpace: 'nowrap' }}>
              Iniciar Sesión
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
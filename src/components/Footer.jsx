import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h4>🌱 Raíz Viva</h4>
            <p>Emprendimiento dedicado a llevar plantas sanas y asesoría de cuidado directo a tu hogar.</p>
          </div>

          <div>
            <h4>Enlaces Rápidos</h4>
            <ul>
              <li><Link to="/">Inicio</Link></li>
              <li><Link to="/catalogo">Catálogo</Link></li>
              <li><Link to="/nosotros">Nosotros</Link></li>
              <li><Link to="/blog">Blog de Cuidados</Link></li>
              <li><Link to="/contacto">Contacto</Link></li>
            </ul>
          </div>

          <div>
            <h4>Categorías</h4>
            <ul>
              <li><Link to="/catalogo">Plantas de Interior</Link></li>
              <li><Link to="/catalogo">Suculentas y Cactus</Link></li>
              <li><Link to="/catalogo">Plantas de Exterior</Link></li>
              <li><Link to="/catalogo">Maceteros y Sustratos</Link></li>
            </ul>
          </div>

          <div>
            <h4>Contacto</h4>
            <ul>
              <li>📧 contacto@raizviva.cl</li>
              <li>📱 +56 9 1234 5678</li>
              <li>📍 Santiago, Chile</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          © {new Date().getFullYear()} Raíz Viva. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}
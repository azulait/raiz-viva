import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Blog from './pages/Blog';
import BlogDetail from './pages/BlogDetail';
import Catalog from './pages/Catalog';
import ProductDetail from './pages/ProductDetail';
import './styles/global.css';

const PlaceholderPage = ({ title }) => (
  <div className="container section">
    <h1>{title}</h1>
    <p>Sección en construcción.</p>
  </div>
);

export default function App() {
  return (
    <CartProvider>
      <Router>
        <div className="App">
          <Navbar />

          <div className="page-layout">
            <aside className="side-banner left-banner">
              {/* Aquí irá tu imagen de banner izquierdo */}
            </aside>

            <main className="main-content">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/catalogo" element={<Catalog />} />
                <Route path="/producto/:id" element={<ProductDetail />} />
                <Route path="/nosotros" element={<PlaceholderPage title="Sobre Nosotros" />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/blog/:id" element={<BlogDetail />} />
                <Route path="/contacto" element={<PlaceholderPage title="Contacto" />} />
                <Route path="/carrito" element={<PlaceholderPage title="Carrito de Compras" />} />
                <Route path="/checkout" element={<PlaceholderPage title="Finalizar Compra" />} />
                <Route path="/login" element={<PlaceholderPage title="Iniciar Sesión" />} />
                <Route path="/registro" element={<PlaceholderPage title="Registro" />} />
                <Route path="/perfil" element={<PlaceholderPage title="Mi Perfil" />} />
                <Route path="/pedidos" element={<PlaceholderPage title="Mis Pedidos" />} />
              </Routes>
            </main>

            <aside className="side-banner right-banner">
              {/* Aquí irá tu imagen de banner derecho */}
            </aside>
          </div>

          <Footer />
        </div>
      </Router>
    </CartProvider>
  );
}
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Blog from './pages/Blog';
import BlogDetail from './pages/BlogDetail';
import Catalog from './pages/Catalog';
import ProductDetail from './pages/ProductDetail';
import Login from './pages/Login';
import Register from './pages/Register';
import Perfil from './pages/Perfil';
import Carrito from './pages/Carrito';
import Checkout from './pages/Checkout';
import CompraExitosa from './pages/CompraExitosa';
import PagoError from './pages/PagoError';
import AdminPanel from "./pages/AdminPanel";
import Nosotros from './pages/Nosotros';
import Contacto from './pages/Contacto';
import './styles/global.css';
import WebpayPortalPage from "./pages/WebpayPortalPage";

const GOOGLE_CLIENT_ID = "164552300542-nrjfvtadfk2ididlshqgc2qa9it93qpl.apps.googleusercontent.com";
const PlaceholderPage = ({ title }) => (
  <div className="container section">
    <h1>{title}</h1>
    <p>Sección en construcción.</p>
  </div>
);

export default function App() {
  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <AuthProvider> 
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
                <Route path="/admin" element={<AdminPanel />} />
                <Route path="/" element={<Home />} />
                <Route path="/catalogo" element={<Catalog />} />
                <Route path="/producto/:id" element={<ProductDetail />} />
                <Route path="/nosotros" element={<Nosotros />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/blog/:id" element={<BlogDetail />} />
                <Route path="/contacto" element={<Contacto />} />
                <Route path="/carrito" element={<Carrito />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/login" element={<Login />} />
                <Route path="/registro" element={<Register />} />
                <Route path="/perfil" element={<Perfil/>} />
                <Route path="/compra-exitosa" element={<CompraExitosa />} />
                <Route path="/pago-error" element={<PagoError />} />
                <Route path="/portal-webpay" element={<WebpayPortalPage />} />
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
    </AuthProvider> 
    </GoogleOAuthProvider>
  );
}
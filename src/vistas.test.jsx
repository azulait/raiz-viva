import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';

import Home from './pages/Home';
import Catalog from './pages/Catalog';
import Blog from './pages/Blog';
import Login from './pages/Login';
import Register from './pages/Register';
import Perfil from './pages/Perfil';
import Carrito from './pages/Carrito';
import Checkout from './pages/Checkout';
import CompraExitosa from './pages/CompraExitosa';
import PagoError from './pages/PagoError';

const renderConContexto = (componente) => {
  return render(
    <GoogleOAuthProvider clientId="test-client-id">
      <AuthProvider>
        <CartProvider>
          <MemoryRouter>
            {componente}
          </MemoryRouter>
        </CartProvider>
      </AuthProvider>
    </GoogleOAuthProvider>
  );
};

describe('Pruebas de Test por cada Vista', () => {
  it('Test de Vista Inicio', () => {
    renderConContexto(<Home />);
    expect(document.body).toBeTruthy();
  });

  it('Test de Vista Catálogo', () => {
    renderConContexto(<Catalog />);
    expect(document.body).toBeTruthy();
  });

  it('Test de Vista Blog', () => {
    renderConContexto(<Blog />);
    expect(document.body).toBeTruthy();
  });

  it('Test de Vista Iniciar Sesión', () => {
    renderConContexto(<Login />);
    expect(document.body).toBeTruthy();
  });

  it('Test de Vista Registro', () => {
    renderConContexto(<Register />);
    expect(document.body).toBeTruthy();
  });

  it('Test de Vista Perfil', () => {
    renderConContexto(<Perfil />);
    expect(document.body).toBeTruthy();
  });

  it('Test de Vista Carrito', () => {
    renderConContexto(<Carrito />);
    expect(document.body).toBeTruthy();
  });

  it('Test de Vista Checkout', () => {
    renderConContexto(<Checkout />);
    expect(document.body).toBeTruthy();
  });

  it('Test de Vista Compra Exitosa', () => {
    renderConContexto(<CompraExitosa />);
    expect(document.body).toBeTruthy();
  });

  it('Test de Vista Pago Error', () => {
    renderConContexto(<PagoError />);
    expect(document.body).toBeTruthy();
  });
});

describe('Conexión real de Catálogo y Blog con la API', () => {
  it('Catálogo responde desde la API', async () => {
    const res = await fetch('http://localhost:8080/api/productos');
    expect(res.ok).toBe(true);
    const data = await res.json();
    expect(Array.isArray(data) ? data.length : Object.keys(data).length).toBeGreaterThan(0);
  });

  it('Blog responde desde la API', async () => {
    const res = await fetch('http://localhost:8080/api/blog');
    expect(res.ok).toBe(true);
    const data = await res.json();
    expect(Array.isArray(data) ? data.length : Object.keys(data).length).toBeGreaterThan(0);
  });
});
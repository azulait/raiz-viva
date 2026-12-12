import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Carrito() {
  const { cart, updateQuantity, removeFromCart, clearCart, totalPrice } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <section className="container section">
        <h1 className="section-title">Carrito de Compras</h1>
        <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
          <p style={{ color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
            Tu carrito está vacío. Agrega alguna planta desde el inicio o el catálogo.
          </p>
          <Link to="/catalogo" className="btn-primary">
            Ir al Catálogo
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="container section">
      <h1 className="section-title">Carrito de Compras</h1>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {cart.map((item) => (
          <article
            key={item.id}
            className="card"
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '1rem',
              flexWrap: 'wrap',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              {item.imagen && (
                <img
                  src={item.imagen}
                  alt={item.nombre}
                  style={{
                    width: '76px',
                    height: '76px',
                    objectFit: 'cover',
                    borderRadius: '8px',
                  }}
                />
              )}
              <div>
                <h3 style={{ marginBottom: '0.25rem' }}>{item.nombre}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  Unitario: ${Number(item.precio || 0).toLocaleString('es-CL')}
                </p>
                <span className="price" style={{ fontSize: '1rem' }}>
                  Subtotal: ${(Number(item.precio || 0) * item.cantidad).toLocaleString('es-CL')}
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <button
                type="button"
                className="btn-outline"
                style={{ padding: '0.35rem 0.75rem' }}
                onClick={() =>
                  item.cantidad > 1
                    ? updateQuantity(item.id, item.cantidad - 1)
                    : removeFromCart(item.id)
                }
              >
                -
              </button>
              <span style={{ minWidth: '28px', textAlign: 'center', fontWeight: 600 }}>
                {item.cantidad}
              </span>
              <button
                type="button"
                className="btn-outline"
                style={{ padding: '0.35rem 0.75rem' }}
                onClick={() => updateQuantity(item.id, item.cantidad + 1)}
              >
                +
              </button>
              <button
                type="button"
                className="btn-outline"
                style={{ padding: '0.35rem 0.75rem' }}
                onClick={() => removeFromCart(item.id)}
              >
                Eliminar
              </button>
            </div>
          </article>
        ))}
      </div>

      <div
        className="card"
        style={{
          marginTop: '1.5rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '1rem',
          flexWrap: 'wrap',
        }}
      >
        <div>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>Total a pagar</span>
          <div className="price" style={{ fontSize: '1.4rem' }}>
            ${totalPrice.toLocaleString('es-CL')}
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <button type="button" className="btn-outline" onClick={clearCart}>
            Limpiar carrito
          </button>
          <button
            type="button"
            className="btn-primary"
            onClick={() => navigate('/checkout')}
          >
            Comprar ahora
          </button>
        </div>
      </div>
    </section>
  );
}
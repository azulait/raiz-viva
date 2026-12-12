import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function PagoError() {
  const { lastOrder } = useCart();

  return (
    <section className="container section">
      <h1 className="section-title">Error en el Pago</h1>
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        <p style={{ color: '#b91c1c', fontWeight: 600 }}>
          No se pudo completar el pago en este intento.
        </p>
        <p style={{ color: 'var(--text-muted)' }}>
          Puedes volver a intentar el pago ahora mismo.
        </p>
        {lastOrder?.number && (
          <p>
            <strong>Intento de orden:</strong> {lastOrder.number}
          </p>
        )}
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '0.25rem' }}>
          <Link to="/checkout" className="btn-primary">
            Reintentar Pago
          </Link>
          <Link to="/carrito" className="btn-outline">
            Volver al Carrito
          </Link>
        </div>
      </div>
    </section>
  );
}
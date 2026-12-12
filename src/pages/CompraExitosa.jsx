import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function CompraExitosa() {
  const { lastOrder } = useCart();

  return (
    <section className="container section">
      <h1 className="section-title">¡Compra Exitosa!</h1>
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {lastOrder ? (
          <>
            <p>
              <strong>Orden:</strong> {lastOrder.number} · <strong>Fecha:</strong> {lastOrder.date}
            </p>
            <p>
              <strong>Cliente:</strong> {lastOrder.customer?.name} ({lastOrder.customer?.email})
            </p>
            <p>
              <strong>Entrega:</strong> {lastOrder.delivery?.street}
              {lastOrder.delivery?.depto ? `, ${lastOrder.delivery.depto}` : ''} —{' '}
              {lastOrder.delivery?.comuna}, {lastOrder.delivery?.region}
            </p>

            <ul style={{ paddingLeft: '1.2rem', margin: '0.25rem 0' }}>
              {(lastOrder.items || []).map((item) => (
                <li key={item.id}>
                  {item.nombre} x{item.cantidad} — $
                  {(Number(item.precio || 0) * item.cantidad).toLocaleString('es-CL')}
                </li>
              ))}
            </ul>

            <div className="price" style={{ fontSize: '1.25rem' }}>
              Total pagado: ${Number(lastOrder.total || 0).toLocaleString('es-CL')}
            </div>
          </>
        ) : (
          <p>Tu pedido fue procesado correctamente.</p>
        )}

        <div style={{ marginTop: '0.5rem' }}>
          <Link to="/catalogo" className="btn-primary">
            Seguir Comprando
          </Link>
        </div>
      </div>
    </section>
  );
}
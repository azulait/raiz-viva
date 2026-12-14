import { Link } from 'react-router-dom';

export default function Nosotros() {
  return (
    <main className="container" style={{ padding: '2.5rem 1rem' }}>
      <section style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h1>Nosotros</h1>
        <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>
          En Raíz Viva nos enfocamos en la venta de plantas de interior para llevar un toque verde y natural a los espacios.
        </p>
      </section>

      <section
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '1.25rem',
          marginBottom: '2rem',
        }}
      >
        <div className="card" style={{ padding: '1.25rem' }}>
          <h3>Quiénes Somos</h3>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>
            Un proyecto pensado para ofrecer plantas de interior de forma simple y directa.
          </p>
        </div>

        <div className="card" style={{ padding: '1.25rem' }}>
          <h3>Qué Ofrecemos</h3>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>
            Variedad de plantas de interior y consejos básicos en el blog para su cuidado diario.
          </p>
        </div>

        <div className="card" style={{ padding: '1.25rem' }}>
          <h3>Nuestro Compromiso</h3>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>
            Brindar una navegación clara desde el catálogo hasta el carrito y el checkout.
          </p>
        </div>
      </section>

      <div style={{ textAlign: 'center' }}>
        <Link to="/catalogo" className="btn">
          Ir al Catálogo
        </Link>
      </div>
    </main>
  );
}
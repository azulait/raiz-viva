import { Link } from 'react-router-dom';
import { products, categories } from '../data/products';
import { useCart } from '../context/CartContext';

export default function Home() {
  const featuredProducts = products.slice(0, 4);
  const { addToCart } = useCart();

  return (
    <div>
      {/* Hero */}
      <section className="hero">
        <div className="container">
          <h1>Bienvenidos a Raíz Viva</h1>
          <p>
            Descubre plantas de interior, suculentas y maceteros artesanales cultivados con dedicación para llenar tus espacios de vida.
          </p>
          <Link to="/catalogo" className="btn-primary">
            Explorar Catálogo
          </Link>
        </div>
      </section>

      {/* Productos Destacados */}
      <section className="section container">
        <h2 className="section-title">Productos Destacados</h2>
        <div className="grid-4">
          {featuredProducts.map((product) => (
            <article key={product.id} className="card">
              <img src={product.imagen} alt={product.nombre} className="card-img" />
              <span className="badge">{product.categorias}</span>
              <h3>{product.nombre}</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                {product.descripcion}
              </p>
              <span className="price">${product.precio.toLocaleString('es-CL')}</span>
              <div style={{ display: 'flex', gap: '0.5rem', marginTop: 'auto' }}>
                <Link to={`/producto/${product.id}`} className="btn-outline" style={{ flex: 1, textAlign: 'center' }}>
                  Ver Detalles
                </Link>
                <button
                  type="button"
                  className="btn-primary"
                  style={{ flex: 1 }}
                  onClick={() => addToCart(product, 1)}
                >
                  Agregar
                </button>
              </div>
            </article>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <Link to="/catalogo" className="btn-outline">Ver Todos los Productos</Link>
        </div>
      </section>

      {/* Categorías */}
      <section className="section" style={{ background: '#ffffff' }}>
        <div className="container">
          <h2 className="section-title">Nuestras Categorías</h2>
          <div className="grid-4">
            {categories.map((cat) => (
              <Link to="/catalogo" key={cat.id} className="card" style={{ textAlign: 'center', alignItems: 'center' }}>
                <span style={{ fontSize: '2.5rem' }}>{cat.icon}</span>
                <h3>{cat.name}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{cat.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Por qué elegirnos */}
      <section className="section container">
        <h2 className="section-title">¿Por qué elegir Raíz Viva?</h2>
        <div className="grid-3">
          <div className="card" style={{ textAlign: 'center' }}>
            <span style={{ fontSize: '2rem' }}>🌱</span>
            <h3>Plantas Sanas</h3>
            <p style={{ color: 'var(--text-muted)' }}>Seleccionamos y aclimata­mos cada ejemplar antes del envío.</p>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <span style={{ fontSize: '2rem' }}>📖</span>
            <h3>Guía de Cuidados</h3>
            <p style={{ color: 'var(--text-muted)' }}>Cada compra incluye ficha de riego, luz y sustrato ideal.</p>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <span style={{ fontSize: '2rem' }}>🚚</span>
            <h3>Envío Seguro</h3>
            <p style={{ color: 'var(--text-muted)' }}>Empaque especial para que tus plantas lleguen intactas.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
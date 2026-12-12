import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getProductById } from '../services/productService';

export default function BlogDetail() {
  const { id } = useParams();
  const [plant, setPlant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getProductById(id)
      .then((data) => setPlant(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="container section"><p>Cargando información...</p></div>;
  if (error || !plant) {
    return (
      <div className="container section">
        <p>{error || 'Planta no encontrada.'}</p>
        <Link to="/blog" className="btn-outline">Volver al Blog</Link>
      </div>
    );
  }

  return (
    <div className="container section">
      <Link to="/blog" className="btn-outline" style={{ marginBottom: '2rem', display: 'inline-block' }}>
        ← Volver al Blog
      </Link>

      <article className="blog-detail-card">
        <img src={plant.imagen} alt={plant.nombre} className="blog-detail-img" />

        <div className="blog-detail-content">
          <span className="badge">{plant.categorias}</span>
          <h1>{plant.nombre}</h1>

          <p className="blog-detail-desc">{plant.descripcion}</p>

          <div className="blog-detail-section">
            <h3>Sobre esta planta</h3>
            <p>{plant.blog}</p>
          </div>

          <div className="blog-tip-box">
            <strong>💡 Consejo de cuidado:</strong>
            <p>{plant.consejo}</p>
          </div>

          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Disponibilidad en tienda: <strong>{plant.stock > 0 ? `${plant.stock} unidades` : 'Agotada'}</strong>
          </p>

          <div className="blog-detail-actions">
            <Link to={`/producto/${plant.id}`} className="btn-primary">
              🛒 Ver en tienda para comprar
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}
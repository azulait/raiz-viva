import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProducts } from '../services/productService';

export default function Blog() {
  const [plants, setPlants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getProducts()
      .then((data) => setPlants(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="container section"><p>Cargando plantas...</p></div>;
  if (error) return <div className="container section"><p>Error: {error}</p></div>;

  return (
    <div className="container section">
      <h1 className="section-title">Blog de Plantas</h1>
      <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '2.5rem' }}>
        Selecciona una planta para conocer su historia, características y consejos de cuidado.
      </p>

      <div className="grid-3">
        {plants.map((plant) => (
          <Link to={`/blog/${plant.id}`} key={plant.id} className="blog-card">
            <img src={plant.imagen} alt={plant.nombre} className="blog-card-img" />
            <div className="blog-card-body">
              <h3>{plant.nombre}</h3>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
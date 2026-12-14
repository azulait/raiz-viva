import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProducts } from '../services/productService';
import { useCart } from '../context/CartContext';

export default function Catalog() {
  const [plants, setPlants] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('Todas');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart } = useCart();

  useEffect(() => {
    getProducts()
      .then((data) => setPlants(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="container section"><p>Cargando catálogo...</p></div>;
  if (error) return <div className="container section"><p>Error: {error}</p></div>;

  // Extrae categorías únicas directamente desde los productos de tu API
  const categories = ['Todas', ...new Set(plants.map((p) => p.categorias).filter(Boolean))];

  const filteredPlants =
    selectedCategory === 'Todas'
      ? plants
      : plants.filter((p) => p.categorias === selectedCategory);

  return (
    <div className="container section">
      <h1 className="section-title">Catálogo de Plantas</h1>

      {/* Filtros por categoría */}
      <div className="category-filters">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grilla de productos */}
      <div className="grid-3">
        {filteredPlants.map((plant) => (
          <Link to={`/producto/${plant.id}`} key={plant.id} className="blog-card">
            <img src={plant.imagen} alt={plant.nombre} className="blog-card-img" />
            <div className="blog-card-body">
              <h3>{plant.nombre}</h3>
              <p className="catalog-price">${Number(plant.precio || 0).toLocaleString('es-CL')}</p>
              <button
                  type="button"
                  className="btn-primary"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    addToCart(plant, 1);
                  }}
                >
                  Añadir al carrito
                </button>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
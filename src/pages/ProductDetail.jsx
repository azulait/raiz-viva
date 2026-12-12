import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { getProductById } from '../services/productService';
import { useCart } from '../context/CartContext';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [plant, setPlant] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [addedMessage, setAddedMessage] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getProductById(id)
      .then((data) => setPlant(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="container section"><p>Cargando producto...</p></div>;
  if (error || !plant) {
    return (
      <div className="container section">
        <p>{error || 'Producto no encontrado.'}</p>
        <Link to="/catalogo" className="btn-outline">Volver al Catálogo</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(plant, quantity);
    setAddedMessage(true);
    setTimeout(() => setAddedMessage(false), 2500);
  };

  const handleBuyNow = () => {
    addToCart(plant, quantity);
    navigate('/carrito');
  };

  return (
    <div className="container section">
      <Link to="/catalogo" className="btn-outline" style={{ marginBottom: '2rem', display: 'inline-block' }}>
        ← Volver al Catálogo
      </Link>

      <article className="blog-detail-card">
        <img src={plant.imagen} alt={plant.nombre} className="blog-detail-img" />

        <div className="blog-detail-content">
          <span className="badge">{plant.categorias}</span>
          <h1>{plant.nombre}</h1>

          <p className="product-detail-price">${plant.precio.toLocaleString('es-CL')}</p>

          <p className="blog-detail-desc">{plant.descripcion}</p>

          <p className="stock-info">
            {plant.stock > 0
              ? `✅ Stock disponible: ${plant.stock} unidades`
              : '❌ Producto agotado'}
          </p>

          {plant.stock > 0 && (
            <>
              <div className="quantity-selector">
                <span>Cantidad:</span>
                <div className="quantity-controls">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  >
                    −
                  </button>
                  <span>{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(plant.stock, q + 1))}
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="product-actions">
                <button type="button" onClick={handleAddToCart} className="btn-outline">
                  🛒 Agregar al carrito
                </button>
                <button type="button" onClick={handleBuyNow} className="btn-primary">
                  Comprar ahora
                </button>
              </div>

              {addedMessage && (
                <p className="added-feedback">
                  ¡Se agregó {quantity} {quantity === 1 ? 'unidad' : 'unidades'} al carrito!
                </p>
              )}
            </>
          )}

          <div style={{ marginTop: '0.75rem' }}>
            <Link to={`/blog/${plant.id}`} style={{ color: 'var(--primary)', fontWeight: 600 }}>
              📖 Ver guía y consejos de cuidado de esta planta →
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}
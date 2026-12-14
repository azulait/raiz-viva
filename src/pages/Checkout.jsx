import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const PENDING_PAYMENT_KEY = 'raiz_viva_pending_payment';
const WEBPAY_CREAR_URL = 'http://localhost:8080/api/webpay/crear';

const INITIAL_FORM = {
  name: '', email: '', phone: '', street: '', depto: '', region: '', comuna: '', notes: '',
};

const FIELDS = [
  { key: 'name', label: 'Nombre completo *', required: true },
  { key: 'email', label: 'Correo electrónico *', type: 'email', required: true },
  { key: 'phone', label: 'Teléfono (opcional)', type: 'tel' },
  { key: 'street', label: 'Dirección / Calle *', placeholder: 'Ej: Av. Santa Rosa 1234', required: true },
  { key: 'depto', label: 'Depto / Casa (opcional)' },
  { key: 'region', label: 'Región *', placeholder: 'Ej: Región Metropolitana', required: true },
  { key: 'comuna', label: 'Comuna *', placeholder: 'Ej: La Granja', required: true },
  { key: 'notes', label: 'Indicaciones de entrega (opcional)', placeholder: 'Ej: Tocar timbre o dejar en conserjería' },
];

const inputStyle = {
  width: '100%', padding: '0.6rem 0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1', marginTop: '0.3rem',
};

export default function Checkout() {
  const { user } = useAuth();
  const { cart, totalPrice } = useCart();
  const [form, setForm] = useState(INITIAL_FORM);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!user) return;
    setForm((prev) => ({
      ...prev,
      name: prev.name || user.name || '',
      email: prev.email || user.email || '',
      phone: prev.phone || user.phone || '',
      region: prev.region || user.region || '',
      comuna: prev.comuna || user.comuna || '',
    }));
  }, [user]);

  if (cart.length === 0) {
    return (
      <section className="container section">
        <h1 className="section-title">Finalizar Compra</h1>
        <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
          <p style={{ color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
            No tienes productos en el carrito para pagar.
          </p>
          <Link to="/catalogo" className="btn-primary">Ir al Catálogo</Link>
        </div>
      </section>
    );
  }

  const setField = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    const missing = FIELDS.some((f) => f.required && !form[f.key].trim());
    if (missing) {
      setError('Completa nombre, correo, dirección, región y comuna.');
      return;
    }

    setError('');
    setLoading(true);

    try {
      const res = await fetch(WEBPAY_CREAR_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: Math.round(totalPrice) }),
      });

      const data = await res.json();
      if (!res.ok || !data.url || !data.token) {
        setError(data.error || 'No se pudo iniciar el pago con Webpay.');
        setLoading(false);
        return;
      }

      // Guardamos el resumen en sessionStorage con el token real de Webpay
      const pendingOrder = {
        token: data.token,
        buyOrder: data.buyOrder,
        customer: {
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
        },
        delivery: {
          street: form.street.trim(),
          depto: form.depto.trim(),
          region: form.region.trim(),
          comuna: form.comuna.trim(),
          notes: form.notes.trim(),
        },
        items: cart,
        total: totalPrice,
        createdAt: new Date().toISOString(),
      };

      sessionStorage.setItem(PENDING_PAYMENT_KEY, JSON.stringify(pendingOrder));

      // Redirección POST obligatoria hacia Webpay
      const webpayForm = document.createElement('form');
      webpayForm.method = 'POST';
      webpayForm.action = data.url;

      const input = document.createElement('input');
      input.type = 'hidden';
      input.name = 'token_ws';
      input.value = data.token;

      webpayForm.appendChild(input);
      document.body.appendChild(webpayForm);
      webpayForm.submit();
    } catch {
      setError('Error de conexión con el servidor de pagos.');
      setLoading(false);
    }
  };

  return (
    <section className="container section">
      <h1 className="section-title">Finalizar Compra</h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '1.5rem' }}>
        <form onSubmit={onSubmit} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <h3>Datos de Envío y Contacto</h3>
          {error && <p style={{ color: '#b91c1c', fontWeight: 600, fontSize: '0.9rem' }}>{error}</p>}

          {FIELDS.map(({ key, label, type = 'text', placeholder }) => (
            <label key={key}>
              {label}
              <input
                type={type}
                style={inputStyle}
                placeholder={placeholder}
                value={form[key]}
                onChange={(e) => setField(key, e.target.value)}
              />
            </label>
          ))}

          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem', flexWrap: 'wrap' }}>
            <Link to="/carrito" className="btn-outline">Volver al Carrito</Link>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Conectando con Webpay...' : `Pagar con Webpay ($${totalPrice.toLocaleString('es-CL')})`}
            </button>
          </div>
        </form>

        <aside className="card" style={{ height: 'fit-content' }}>
          <h3>Resumen del Pedido</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: '1rem 0', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            {cart.map((item) => (
              <li key={item.id} style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}>
                <span>{item.nombre} <strong>x{item.cantidad}</strong></span>
                <span>${(Number(item.precio || 0) * item.cantidad).toLocaleString('es-CL')}</span>
              </li>
            ))}
          </ul>
          <hr style={{ border: 'none', borderTop: '1px solid #e2e8f0', margin: '0.75rem 0' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <strong>Total</strong>
            <span className="price" style={{ fontSize: '1.25rem' }}>
              ${totalPrice.toLocaleString('es-CL')}
            </span>
          </div>
        </aside>
      </div>
    </section>
  );
}
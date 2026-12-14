import { useState } from 'react';

export default function Contacto() {
  const [form, setForm] = useState({
    nombre: '',
    correo: '',
    mensaje: '',
  });
  const [error, setError] = useState('');
  const [enviado, setEnviado] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
    if (enviado) setEnviado(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.nombre.trim() || !form.correo.trim() || !form.mensaje.trim()) {
      setError('Completa todos los campos antes de enviar.');
      return;
    }

    if (!form.correo.includes('@')) {
      setError('Ingresa un correo válido.');
      return;
    }

    setError('');
    setEnviado(true);
    setForm({ nombre: '', correo: '', mensaje: '' });
  };

  return (
    <main className="container" style={{ padding: '2.5rem 1rem', maxWidth: '880px' }}>
      <section style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h1>Contacto</h1>
        <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>
          ¿Tienes consultas sobre nuestras plantas de interior o tu compra? Escríbenos o revisa nuestros canales.
        </p>
      </section>

      <section
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '1.5rem',
        }}
      >
        <div className="card" style={{ padding: '1.5rem' }}>
          <h2>Datos de la Tienda</h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>
            Atención enfocada en consultas sobre plantas de interior y pedidos.
          </p>

          <ul style={{ listStyle: 'none', padding: 0, marginTop: '1rem', display: 'grid', gap: '0.6rem' }}>
            <li><strong>Correo:</strong> contacto@raizviva.cl</li>
            <li><strong>Teléfono:</strong> +56 9 1234 5678</li>
            <li><strong>Ubicación:</strong> Santiago, Chile</li>
            <li><strong>Redes sociales:</strong> Instagram · Facebook · TikTok (@raizviva)</li>
          </ul>
        </div>

        <div className="card" style={{ padding: '1.5rem' }}>
          <h2>Enviar Mensaje</h2>

          {error && (
            <p style={{ color: '#b91c1c', marginBottom: '1rem' }}>
              {error}
            </p>
          )}

          {enviado && (
            <p style={{ color: '#15803d', marginBottom: '1rem' }}>
              Mensaje enviado. Gracias por contactarte con Raíz Viva.
            </p>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1rem' }}>
            <div>
              <label htmlFor="nombre">Nombre</label>
              <input
                id="nombre"
                name="nombre"
                type="text"
                placeholder="Tu nombre"
                value={form.nombre}
                onChange={handleChange}
                style={{ width: '100%', padding: '0.55rem', marginTop: '0.25rem' }}
              />
            </div>

            <div>
              <label htmlFor="correo">Correo electrónico</label>
              <input
                id="correo"
                name="correo"
                type="email"
                placeholder="tucorreo@ejemplo.cl"
                value={form.correo}
                onChange={handleChange}
                style={{ width: '100%', padding: '0.55rem', marginTop: '0.25rem' }}
              />
            </div>

            <div>
              <label htmlFor="mensaje">Mensaje</label>
              <textarea
                id="mensaje"
                name="mensaje"
                rows="4"
                placeholder="Escribe tu consulta..."
                value={form.mensaje}
                onChange={handleChange}
                style={{ width: '100%', padding: '0.55rem', marginTop: '0.25rem' }}
              />
            </div>

            <button type="submit" className="btn">
              Enviar Mensaje
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
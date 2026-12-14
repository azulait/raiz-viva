import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/login.css";

const REGIONES = {
  "Región Metropolitana de Santiago": [
    "La Granja", "San Ramón", "La Pintana", "San Joaquín",
    "Macul", "La Florida", "Santiago", "Ñuñoa", "Providencia", "Puente Alto", "Maipú",
  ],
  "Región de Valparaíso": ["Valparaíso", "Viña del Mar", "Quilpué", "Villa Alemana", "San Antonio"],
  "Región del Biobío": ["Concepción", "Talcahuano", "San Pedro de la Paz", "Chiguayante", "Los Ángeles"],
  "Región de Ñuble": ["Chillán", "Chillán Viejo", "San Carlos", "Bulnes"],
  "Región de La Araucanía": ["Temuco", "Padre Las Casas", "Villarrica", "Pucón"],
};

export default function Perfil() {
  const { user, logoutUser, updateProfile } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: "", phone: "", region: "", comuna: "" });
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  useEffect(() => {
    if (user) {
      setForm({
        name: user.name || "",
        phone: user.phone || "",
        region: user.region || "",
        comuna: user.comuna || "",
      });
    }
  }, [user]);

  if (!user) {
    return (
      <section className="login-page">
        <div className="login-card">
          <span className="login-badge">Raíz Viva · Mi Perfil</span>
          <h1>Sesión no iniciada</h1>
          <p className="login-subtitle">Inicia sesión para ver tus datos.</p>
          <Link to="/login" className="login-btn-primary">Iniciar Sesión</Link>
        </div>
      </section>
    );
  }

  const onChange = (field) => (e) => {
    const val = e.target.value;
    setForm((prev) => ({ ...prev, [field]: val, ...(field === "region" ? { comuna: "" } : {}) }));
  };

 const onSubmit = async (e) => {
  e.preventDefault();
  const res = await updateProfile(form);
  setErr(res.ok ? "" : res.message);
  setMsg(res.ok ? res.message : "");
};

  const onLogout = () => {
    logoutUser();
    navigate("/login");
  };

  const comunas = form.region ? REGIONES[form.region] || [] : [];

  return (
    <section className="login-page">
      <div className="login-card">
        <span className="login-badge">Raíz Viva · Plantas y Pan</span>
        <h1>Mi Perfil</h1>
        <p className="login-subtitle">
          {user.email} · {user.provider === "google" ? "Google" : "Cuenta local"}
        </p>

        {err && <p className="login-error">{err}</p>}
        {msg && <p className="login-subtitle">{msg}</p>}

        <form onSubmit={onSubmit} className="login-form">
          <label>
            Nombre completo
            <input type="text" value={form.name} onChange={onChange("name")} />
          </label>

          <label>
            Teléfono (opcional)
            <input type="tel" value={form.phone} onChange={onChange("phone")} />
          </label>

          <label>
            Región
            <select value={form.region} onChange={onChange("region")}>
              <option value="">-- Seleccione la región --</option>
              {Object.keys(REGIONES).map((r) => <option key={r} value={r}>{r}</option>)}
            </select>
          </label>

          <label>
            Comuna
            <select value={form.comuna} onChange={onChange("comuna")} disabled={!form.region}>
              <option value="">-- Seleccione la comuna --</option>
              {comunas.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </label>

          <button type="submit" className="login-btn-primary">Guardar cambios</button>
        </form>

        <div className="login-footer-text">
          <Link to="/catalogo">Catálogo</Link> · <Link to="/carrito">Carrito</Link> ·{" "}
          <button type="button" onClick={onLogout}>Cerrar sesión</button>
        </div>
      </div>
    </section>
  );
}
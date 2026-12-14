import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import { useAuth } from "../context/AuthContext";
import "../styles/login.css";

const REGIONES_COMUNAS = {
  "Región Metropolitana de Santiago": [
    "La Granja", "San Ramón", "La Pintana", "San Joaquín",
    "Macul", "La Florida", "Santiago", "Ñuñoa", "Providencia", "Puente Alto", "Maipú",
  ],
  "Región de Valparaíso": ["Valparaíso", "Viña del Mar", "Quilpué", "Villa Alemana", "San Antonio"],
  "Región del Biobío": ["Concepción", "Talcahuano", "San Pedro de la Paz", "Chiguayante", "Los Ángeles"],
  "Región de Ñuble": ["Chillán", "Chillán Viejo", "San Carlos", "Bulnes"],
  "Región de La Araucanía": ["Temuco", "Padre Las Casas", "Villarrica", "Pucón"],
};

const selectStyle = {
  width: "100%",
  maxWidth: "100%",
  minWidth: 0,
  boxSizing: "border-box",
  padding: "0.75rem 0.9rem",
  borderRadius: "10px",
  border: "1px solid #c5d1c8",
  fontSize: "0.95rem",
  outline: "none",
};

function decodeJwtPayload(token) {
  const base64 = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
  const json = decodeURIComponent(
    atob(base64)
      .split("")
      .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
      .join("")
  );
  return JSON.parse(json);
}

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    region: "",
    comuna: "",
  });
  const [error, setError] = useState("");
  const { registerAccount, loginWithGoogle } = useAuth();
  const navigate = useNavigate();

  const setField = (key) => (e) => {
    const value = e.target.value;
    setForm((prev) => ({ ...prev, [key]: value, ...(key === "region" ? { comuna: "" } : {}) }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await registerAccount(form);
    if (!res.ok) return setError(res.message);
    setError("");
    navigate("/");
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    if (!credentialResponse.credential) {
      return setError("No se recibió credencial válida de Google.");
    }
    try {
      const payload = decodeJwtPayload(credentialResponse.credential);
      const res = await loginWithGoogle({
        name: payload.name,
        email: payload.email,
        picture: payload.picture,
      });
      if (!res.ok) return setError(res.message);
      setError("");
      navigate("/");
    } catch {
      setError("Error al procesar los datos de Google.");
    }
  };

  const comunas = form.region ? REGIONES_COMUNAS[form.region] || [] : [];

  return (
    <section className="login-page">
      <div className="login-card">
        <span className="login-badge">Raíz Viva · Registro de Usuario</span>
        <h1>Registro de usuario</h1>
        <p className="login-subtitle">Crea tu cuenta para guardar tus datos y pedidos en Raíz Viva.</p>

        {error && <p className="login-error">{error}</p>}

        <form onSubmit={handleSubmit} className="login-form">
          <label>
            Nombre completo
            <input type="text" placeholder="Ej: Gabriel González" value={form.name} onChange={setField("name")} />
          </label>
          <label>
            Correo
            <input type="email" placeholder="correo@ejemplo.com" value={form.email} onChange={setField("email")} />
          </label>
          <label>
            Contraseña
            <input type="password" placeholder="Mínimo 6 caracteres" value={form.password} onChange={setField("password")} />
          </label>
          <label>
            Confirmar contraseña
            <input type="password" placeholder="Repite tu contraseña" value={form.confirmPassword} onChange={setField("confirmPassword")} />
          </label>
          <label>
            Teléfono (opcional)
            <input type="tel" placeholder="Ej: +56 9 1234 5678" value={form.phone} onChange={setField("phone")} />
          </label>

          <label>
            Región
            <select value={form.region} onChange={setField("region")} style={{ ...selectStyle, backgroundColor: "#fafcfa" }}>
              <option value="">-- Seleccione la región --</option>
              {Object.keys(REGIONES_COMUNAS).map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </label>

          <label>
            Comuna
            <select value={form.comuna} onChange={setField("comuna")} disabled={!form.region} style={{ ...selectStyle, backgroundColor: !form.region ? "#eef2ef" : "#fafcfa" }}>
              <option value="">-- Seleccione la comuna --</option>
              {comunas.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </label>

          <button type="submit" className="login-btn-primary">Registrar</button>
        </form>

        <div className="login-divider">
          <span>o continúa con</span>
        </div>

        <div className="login-google-box">
          <GoogleLogin
            onSuccess={handleGoogleSuccess}
            onError={() => setError("No se pudo continuar con Google.")}
          />
        </div>

        <p className="login-footer-text">¿Ya tienes cuenta? <Link to="/login">Inicia sesión aquí</Link></p>
      </div>
    </section>
  );
}
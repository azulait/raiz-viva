import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import { useAuth } from "../context/AuthContext";
import "../styles/login.css";

function decodeJwtPayload(token) {
  const base64Url = token.split(".")[1];
  const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
  const jsonPayload = decodeURIComponent(
    atob(base64)
      .split("")
      .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
      .join("")
  );
  return JSON.parse(jsonPayload);
}

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { loginWithCredentials, loginWithGoogle } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await loginWithCredentials({ email, password });

    if (!result.ok) {
      setError(result.message);
      return;
    }

    setError("");
    navigate("/");
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    if (!credentialResponse.credential) {
      setError("No se recibió credencial válida de Google.");
      return;
    }

    try {
      const payload = decodeJwtPayload(credentialResponse.credential);
      const result = await loginWithGoogle({
        name: payload.name,
        email: payload.email,
        picture: payload.picture,
      });

      if (!result.ok) {
        setError(result.message);
        return;
      }

      setError("");
      navigate("/");
    } catch {
      setError("Error al procesar los datos de Google.");
    }
  };

  return (
    <section className="login-page">
      <div className="login-card">
        <span className="login-badge">Raíz Viva · Decoración & Naturaleza</span>
        <h1>Iniciar Sesión</h1>
        <p className="login-subtitle">
          Ingresa con tu cuenta registrada o con Google para acceder a Inicio.
        </p>

        {error && <p className="login-error">{error}</p>}

        <form onSubmit={handleSubmit} className="login-form">
          <label>
            Correo electrónico
            <input
              type="email"
              placeholder="correo@ejemplo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>

          <label>
            Contraseña
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>

          <button type="submit" className="login-btn-primary">
            Entrar
          </button>
        </form>

        <div className="login-divider">
          <span>o continúa con</span>
        </div>

        <div className="login-google-box">
          <GoogleLogin
            onSuccess={handleGoogleSuccess}
            onError={() => setError("No se pudo iniciar sesión con Google.")}
          />
        </div>

        <p className="login-footer-text">
          ¿Aún no tienes cuenta? <Link to="/registro">Crea una cuenta aquí</Link>
        </p>
      </div>
    </section>
  );
}
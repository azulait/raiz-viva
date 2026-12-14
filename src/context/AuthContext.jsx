import { createContext, useContext, useState } from "react";

const AuthContext = createContext();
const STORAGE_KEY = "raizviva_auth_user";
const API_URL = "http://localhost:8080/api/usuario";
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const getStored = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

// Convierte el Usuario de Java (nombre, telefono, avatar) al formato que esperan tus vistas React
const normalizeUser = (apiUser, provider = "local") => ({
  id: apiUser.id,
  name: apiUser.nombre || "",
  email: apiUser.email || "",
  phone: apiUser.telefono || "",
  region: apiUser.region || "",
  comuna: apiUser.comuna || "",
  picture: apiUser.avatar || "",
  esAdmin: Boolean(apiUser.esAdmin),
  provider,
});

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getStored(STORAGE_KEY, null));

  const saveSession = (data) => {
    setUser(data);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  };

  const logoutUser = () => {
    setUser(null);
    localStorage.removeItem(STORAGE_KEY);
  };

  const registerAccount = async ({
    name,
    email,
    password,
    confirmPassword,
    phone = "",
    region = "",
    comuna = "",
  }) => {
    if (!name.trim()) return { ok: false, message: "Ingresa tu nombre completo." };
    if (!emailRegex.test(email.trim())) return { ok: false, message: "Ingresa un correo válido." };
    if (password.length < 6) return { ok: false, message: "La contraseña debe tener al menos 6 caracteres." };
    if (password !== confirmPassword) return { ok: false, message: "Las contraseñas no coinciden." };

    try {
      const res = await fetch(`${API_URL}/registro`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: name.trim(),
          email: email.trim().toLowerCase(),
          password,
          telefono: phone.trim(),
          region,
          comuna,
          avatar: "",
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        return { ok: false, message: data.message || "Error al registrar usuario." };
      }

      saveSession(normalizeUser(data, "local"));
      return { ok: true };
    } catch {
      return { ok: false, message: "No se pudo conectar con el servidor." };
    }
  };

  const loginWithCredentials = async ({ email, password }) => {
    if (!emailRegex.test(email.trim()) || !password) {
      return { ok: false, message: "Ingresa un correo y contraseña válidos." };
    }

    try {
      const res = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          password,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        return { ok: false, message: data.message || "Correo o contraseña incorrectos." };
      }

      saveSession(normalizeUser(data, "local"));
      return { ok: true };
    } catch {
      return { ok: false, message: "No se pudo conectar con el servidor." };
    }
  };

  const loginWithGoogle = async ({ name, email, picture }) => {
    try {
      const res = await fetch(`${API_URL}/google`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: name,
          email: email.toLowerCase(),
          avatar: picture || "",
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        return { ok: false, message: "No se pudo iniciar sesión con Google." };
      }

      saveSession(normalizeUser(data, "google"));
      return { ok: true };
    } catch {
      return { ok: false, message: "No se pudo conectar con el servidor." };
    }
  };

  const updateProfile = async ({ name, phone = "", region = "", comuna = "" }) => {
    if (!user?.id) return { ok: false, message: "Debes iniciar sesión." };
    if (!name.trim()) return { ok: false, message: "El nombre no puede quedar vacío." };

    try {
      const res = await fetch(`${API_URL}/${user.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: name.trim(),
          telefono: phone.trim(),
          region,
          comuna,
        }),
      });

      if (!res.ok) {
        return { ok: false, message: "No se pudieron guardar los cambios." };
      }

      const data = await res.json();
      saveSession(normalizeUser(data, user.provider || "local"));
      return { ok: true, message: "Datos actualizados correctamente." };
    } catch {
      return { ok: false, message: "No se pudo conectar con el servidor." };
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        registerAccount,
        loginWithCredentials,
        loginWithGoogle,
        updateProfile,
        logoutUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
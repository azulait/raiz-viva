import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();
const ACCOUNTS_KEY = "raiz_viva_accounts";
const SESSION_KEY = "raiz_viva_user";

const toSession = (acc) => ({
  name: acc.name,
  email: acc.email,
  picture: acc.picture || "",
  phone: acc.phone || "",
  region: acc.region || "",
  comuna: acc.comuna || "",
  provider: acc.provider,
});

export function AuthProvider({ children }) {
  const [accounts, setAccounts] = useState(() => JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || "[]"));
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem(SESSION_KEY) || "null"));

  useEffect(() => localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts)), [accounts]);
  useEffect(() => {
    user ? localStorage.setItem(SESSION_KEY, JSON.stringify(user)) : localStorage.removeItem(SESSION_KEY);
  }, [user]);

  const registerAccount = ({ name, email, password, confirmPassword, phone = "", region = "", comuna = "" }) => {
    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();
    const cleanPass = password.trim();

    if (!cleanName || !cleanEmail) return { ok: false, message: "Completa nombre y correo." };
    if (cleanPass.length < 6) return { ok: false, message: "La contraseña debe tener al menos 6 caracteres." };
    if (cleanPass !== confirmPassword.trim()) return { ok: false, message: "Las contraseñas no coinciden." };
    if (!region || !comuna) return { ok: false, message: "Selecciona región y comuna." };
    if (accounts.some((a) => a.email === cleanEmail)) return { ok: false, message: "Ese correo ya está registrado." };

    const newAcc = { name: cleanName, email: cleanEmail, password: cleanPass, phone: phone.trim(), region, comuna, provider: "local" };
    setAccounts((prev) => [...prev, newAcc]);
    setUser(toSession(newAcc));
    return { ok: true };
  };

  const loginWithCredentials = ({ email, password }) => {
    const cleanEmail = email.trim().toLowerCase();
    const acc = accounts.find((a) => a.email === cleanEmail);
    if (!acc || acc.provider !== "local" || acc.password !== password.trim()) {
      return { ok: false, message: "Correo o contraseña incorrectos." };
    }
    setUser(toSession(acc));
    return { ok: true };
  };

  const loginWithGoogle = ({ name, email, picture }) => {
    const cleanEmail = (email || "").trim().toLowerCase();
    if (!cleanEmail) return { ok: false, message: "No se obtuvo el correo de Google." };

    const existing = accounts.find((a) => a.email === cleanEmail);
    const acc = existing || {
      name: name || cleanEmail.split("@")[0],
      email: cleanEmail,
      picture: picture || "",
      phone: "",
      region: "",
      comuna: "",
      provider: "google",
    };

    if (!existing) setAccounts((prev) => [...prev, acc]);
    setUser(toSession(acc));
    return { ok: true };
  };

  const updateProfile = ({ name, phone = "", region = "", comuna = "" }) => {
    if (!user) return { ok: false, message: "No hay una sesión activa." };
    const cleanName = (name || "").trim();
    if (!cleanName) return { ok: false, message: "El nombre no puede quedar vacío." };

    const updated = { ...user, name: cleanName, phone: phone.trim(), region, comuna };
    setUser(updated);
    setAccounts((prev) =>
      prev.map((a) =>
        a.email === user.email
          ? { ...a, name: updated.name, phone: updated.phone, region: updated.region, comuna: updated.comuna }
          : a
      )
    );
    return { ok: true, message: "Datos del perfil actualizados." };
  };

  const logoutUser = () => setUser(null);

  return (
    <AuthContext.Provider
      value={{
        user,
        accounts,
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
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const PENDING_KEY = "raiz_viva_pending_payment";
const LAST_ORDER_KEY = "raiz_viva_last_order";

const wrapStyle = { minHeight: "75vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "1.5rem", background: "#f8fafc" };
const cardStyle = { width: "100%", maxWidth: "460px", background: "#fff", border: "1px solid #e2e8f0", borderRadius: "16px", padding: "1.75rem", boxShadow: "0 10px 25px rgba(15,23,42,0.06)" };
const inputStyle = { width: "100%", padding: "0.65rem 0.8rem", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "0.95rem" };
const btnStyle = { padding: "0.65rem 1rem", borderRadius: "8px", fontWeight: 600, cursor: "pointer", fontSize: "0.92rem" };

export default function WebpayPortalPage() {
  const navigate = useNavigate();
  const order = JSON.parse(sessionStorage.getItem(PENDING_KEY) || "null");

  const [portal, setPortal] = useState("Webpay");
  const [cardType, setCardType] = useState("debito");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [installments, setInstallments] = useState("3");
  const [fpayAccount, setFpayAccount] = useState(order?.customer?.email || "");
  const [fpayPin, setFpayPin] = useState("");
  const [error, setError] = useState("");
  const [returning, setReturning] = useState(false);

  if (!order) {
    return (
      <div style={wrapStyle}>
        <div style={{ ...cardStyle, textAlign: "center" }}>
          <h1 style={{ fontSize: "1.2rem", marginBottom: "0.5rem" }}>Sin transacción activa</h1>
          <p style={{ color: "#64748b", marginBottom: "1.25rem", fontSize: "0.92rem" }}>No hay una orden pendiente para autorizar.</p>
          <button type="button" onClick={() => navigate("/checkout")} style={{ ...btnStyle, background: "#15803d", color: "#fff", border: "none" }}>
            Volver al checkout
          </button>
        </div>
      </div>
    );
  }

  const handleAction = (approved) => {
    setError("");
    if (!approved) return setError(`Autorización rechazada en ${portal}.`);

    const digits = cardNumber.replace(/\D/g, "");
    const cleanCvv = cvv.replace(/\D/g, "");

    if (portal === "Webpay") {
      if (digits.length < 12 || !/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry) || cleanCvv.length < 3) {
        return setError("Ingresa tarjeta (12 a 16 dígitos), vencimiento MM/AA y CVV.");
      }
    } else if (!fpayAccount.trim() || fpayPin.trim().length < 4) {
      return setError("Ingresa tu cuenta Fpay y clave de autorización (mínimo 4 dígitos).");
    }

    const finishedOrder = {
      ...order,
      provider: portal,
      status: "APROBADO",
      ...(portal === "Webpay"
        ? { cardType, cardLast4: digits.slice(-4), installments: cardType === "credito" ? Number(installments) : 1 }
        : { account: fpayAccount.trim() }),
      paidAt: new Date().toISOString(),
    };

    sessionStorage.setItem(LAST_ORDER_KEY, JSON.stringify(finishedOrder));
    sessionStorage.removeItem(PENDING_KEY);
    localStorage.removeItem("carrito");
    setReturning(true);
    setTimeout(() => navigate("/", { state: { orderPaid: finishedOrder } }), 700);
  };

  return (
    <div style={wrapStyle}>
      <div style={cardStyle}>
        <div style={{ textAlign: "center", paddingBottom: "1rem", marginBottom: "1.15rem", borderBottom: "1px solid #f1f5f9" }}>
          <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "#15803d", letterSpacing: "0.06em" }}>AUTORIZACIÓN DE PAGO</span>
          <h1 style={{ fontSize: "1.35rem", margin: "0.2rem 0" }}>{portal}</h1>
          <p style={{ margin: 0, fontSize: "0.88rem", color: "#64748b" }}>Comercio: <strong>Raíz Viva</strong> · {order.token}</p>
          <p style={{ margin: "0.65rem 0 0", fontSize: "1.35rem", fontWeight: 700, color: "#0f172a" }}>
            ${Number(order.total || 0).toLocaleString("es-CL")}
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem", marginBottom: "1rem" }}>
          {["Webpay", "Fpay"].map((name) => (
            <button key={name} type="button" onClick={() => { setPortal(name); setError(""); }} style={{ ...btnStyle, border: portal === name ? "1.5px solid #0f172a" : "1px solid #cbd5e1", background: portal === name ? "#f1f5f9" : "#fff" }}>
              {name}
            </button>
          ))}
        </div>

        {error && <p style={{ background: "#fef2f2", color: "#b91c1c", border: "1px solid #fecaca", padding: "0.6rem 0.75rem", borderRadius: "8px", fontSize: "0.88rem", marginBottom: "0.9rem" }}>{error}</p>}
        {returning && <p style={{ background: "#f0fdf4", color: "#166534", border: "1px solid #bbf7d0", padding: "0.6rem 0.75rem", borderRadius: "8px", fontSize: "0.88rem", marginBottom: "0.9rem" }}>Pago autorizado. Volviendo a Raíz Viva...</p>}

        {portal === "Webpay" ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "0.7rem" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem" }}>
              {["debito", "credito"].map((type) => (
                <button key={type} type="button" onClick={() => setCardType(type)} style={{ ...btnStyle, border: cardType === type ? "1.5px solid #15803d" : "1px solid #cbd5e1", background: cardType === type ? "#f0fdf4" : "#fff", color: cardType === type ? "#14532d" : "#334155" }}>
                  {type === "debito" ? "Débito" : "Crédito"}
                </button>
              ))}
            </div>
            <input type="text" inputMode="numeric" maxLength={19} placeholder="Número de tarjeta" value={cardNumber} disabled={returning} onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, "").slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 ").trim())} style={inputStyle} />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.7rem" }}>
              <input type="text" inputMode="numeric" maxLength={5} placeholder="MM/AA" value={expiry} disabled={returning} onChange={(e) => { const d = e.target.value.replace(/\D/g, "").slice(0, 4); setExpiry(d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d); }} style={inputStyle} />
              <input type="password" inputMode="numeric" maxLength={4} placeholder="CVV" value={cvv} disabled={returning} onChange={(e) => setCvv(e.target.value.replace(/\D/g, "").slice(0, 4))} style={inputStyle} />
            </div>
            {cardType === "credito" && (
              <select value={installments} disabled={returning} onChange={(e) => setInstallments(e.target.value)} style={inputStyle}>
                {[1, 3, 6, 12].map((n) => <option key={n} value={n}>{n} {n === 1 ? "cuota" : "cuotas"}</option>)}
              </select>
            )}
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "0.7rem" }}>
            <input type="text" placeholder="Correo o teléfono Fpay" value={fpayAccount} disabled={returning} onChange={(e) => setFpayAccount(e.target.value)} style={inputStyle} />
            <input type="password" inputMode="numeric" maxLength={6} placeholder="Clave o código Fpay" value={fpayPin} disabled={returning} onChange={(e) => setFpayPin(e.target.value.replace(/\D/g, "").slice(0, 6))} style={inputStyle} />
          </div>
        )}

        <div style={{ display: "flex", justifyContent: "space-between", gap: "0.6rem", marginTop: "1.25rem", paddingTop: "1rem", borderTop: "1px solid #f1f5f9" }}>
          <button type="button" disabled={returning} onClick={() => navigate("/checkout")} style={{ ...btnStyle, border: "1px solid #cbd5e1", background: "#fff" }}>Cancelar</button>
          <div style={{ display: "flex", gap: "0.5rem" }}>
            <button type="button" disabled={returning} onClick={() => handleAction(false)} style={{ ...btnStyle, border: "1px solid #fca5a5", background: "#fef2f2", color: "#b91c1c" }}>Rechazar</button>
            <button type="button" disabled={returning} onClick={() => handleAction(true)} style={{ ...btnStyle, border: "none", background: "#15803d", color: "#fff" }}>Continuar</button>
          </div>
        </div>
      </div>
    </div>
  );
}
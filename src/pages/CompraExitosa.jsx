import { useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function CompraExitosa() {
  const [searchParams] = useSearchParams();
  const { clearCart } = useCart(); 
  const orden = searchParams.get("orden");
  const monto = searchParams.get("monto");

  useEffect(() => {
    if (clearCart) clearCart();
  }, []);

  return (
    <div className="container section" style={{ textAlign: "center" }}>
      <h1>¡Pago realizado con éxito!</h1>
      {orden && <p>Orden de compra: <strong>{orden}</strong></p>}
      {monto && <p>Total pagado: <strong>${Number(monto).toLocaleString("es-CL")}</strong></p>}
      <Link to="/catalogo" className="btn-primary" style={{ marginTop: "1rem" }}>
        Seguir comprando
      </Link>
    </div>
  );
}
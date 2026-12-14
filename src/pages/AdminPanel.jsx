import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/admin.css";

const PRODUCTOS_API = "http://localhost:8080/api/producto";
const USUARIOS_API = "http://localhost:8080/api/usuario";

const CATEGORIAS_PLANTAS = [
  "Plantas de Interior",
  "Plantas de Exterior",
  "Suculentas y Cactus",
  "Hierbas y Aromáticas",
  "Maceteros y Accesorios",
];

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

const EMPTY_PRODUCTO = {
  nombre: "",
  categorias: "",
  precio: "",
  stock: "",
  imagen: "",
  descripcion: "",
  blog: "",
  consejo: "",
};

const EMPTY_USUARIO = {
  nombre: "",
  email: "",
  password: "",
  telefono: "",
  region: "",
  comuna: "",
  esAdmin: false,
};

export default function AdminPanel() {
  const { user } = useAuth();
  const [tab, setTab] = useState("productos");

  // Estados de Productos
  const [productos, setProductos] = useState([]);
  const [prodForm, setProdForm] = useState(EMPTY_PRODUCTO);
  const [editProdId, setEditProdId] = useState(null);

  // Estados de Usuarios
  const [usuarios, setUsuarios] = useState([]);
  const [userForm, setUserForm] = useState(EMPTY_USUARIO);
  const [editUserId, setEditUserId] = useState(null);

  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");

  const mostrarMensaje = (texto) => {
    setError("");
    setMensaje(texto);
    setTimeout(() => setMensaje(""), 3000);
  };

  const cargarProductos = async () => {
    try {
      const res = await fetch(PRODUCTOS_API);
      if (res.ok) setProductos(await res.json());
    } catch {
      setError("No se pudieron cargar los productos.");
    }
  };

  const cargarUsuarios = async () => {
    try {
      const res = await fetch(USUARIOS_API);
      if (res.ok) setUsuarios(await res.json());
    } catch {
      setError("No se pudieron cargar los usuarios.");
    }
  };

  useEffect(() => {
    if (user?.esAdmin) {
      cargarProductos();
      cargarUsuarios();
    }
  }, [user]);

  if (!user || !user.esAdmin) {
    return (
      <div className="admin-page">
        <div className="admin-card admin-denied">
          <h2 style={{ color: "#b42318" }}>
            <i className="bi bi-exclamation-triangle me-2"></i>
            Acceso denegado
          </h2>
          <p className="admin-subtitle">
            Esta sección es exclusiva para administradores de Raíz Viva.
          </p>
          <div style={{ marginTop: "1.25rem" }}>
            <Link to="/" className="admin-btn-primary" style={{ textDecoration: "none", display: "inline-block" }}>
              Volver al inicio
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Categorías dinámicas (incluye las predefinidas + cualquiera que ya exista en BD)
  const categoriasDisponibles = Array.from(
    new Set([...CATEGORIAS_PLANTAS, ...productos.map((p) => p.categorias).filter(Boolean)])
  );

  const comunasDisponibles = userForm.region ? REGIONES_COMUNAS[userForm.region] || [] : [];

  // ==================== CRUD PRODUCTOS ====================
  const handleProdSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...prodForm,
      precio: Number(prodForm.precio),
      stock: Number(prodForm.stock),
    };

    const url = editProdId ? `${PRODUCTOS_API}/${editProdId}` : PRODUCTOS_API;
    const method = editProdId ? "PUT" : "POST";

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error();

      setProdForm(EMPTY_PRODUCTO);
      setEditProdId(null);
      await cargarProductos();
      mostrarMensaje(editProdId ? "Producto actualizado correctamente." : "Producto creado correctamente.");
    } catch {
      setError("Error al guardar el producto.");
    }
  };

  const editarProducto = (p) => {
    setEditProdId(p.id);
    setProdForm({
      nombre: p.nombre || "",
      categorias: p.categorias || "",
      precio: p.precio ?? "",
      stock: p.stock ?? "",
      imagen: p.imagen || "",
      descripcion: p.descripcion || "",
      blog: p.blog || "",
      consejo: p.consejo || "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const eliminarProducto = async (id) => {
    if (!window.confirm("¿Seguro que deseas eliminar este producto?")) return;
    try {
      const res = await fetch(`${PRODUCTOS_API}/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error();
      await cargarProductos();
      mostrarMensaje("Producto eliminado.");
    } catch {
      setError("Error al eliminar el producto.");
    }
  };

  // ==================== CRUD USUARIOS ====================
  const handleUserSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      nombre: userForm.nombre,
      email: userForm.email,
      telefono: userForm.telefono,
      region: userForm.region,
      comuna: userForm.comuna,
      esAdmin: userForm.esAdmin,
    };

    if (userForm.password.trim() !== "") {
      payload.password = userForm.password;
    }

    const url = editUserId ? `${USUARIOS_API}/${editUserId}` : USUARIOS_API;
    const method = editUserId ? "PUT" : "POST";

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error();

      setUserForm(EMPTY_USUARIO);
      setEditUserId(null);
      await cargarUsuarios();
      mostrarMensaje(editUserId ? "Usuario actualizado correctamente." : "Usuario creado correctamente.");
    } catch {
      setError("Error al guardar el usuario.");
    }
  };

  const editarUsuario = (u) => {
    setEditUserId(u.id);
    setUserForm({
      nombre: u.nombre || "",
      email: u.email || "",
      password: "",
      telefono: u.telefono || "",
      region: u.region || "",
      comuna: u.comuna || "",
      esAdmin: Boolean(u.esAdmin),
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const eliminarUsuario = async (id) => {
    if (id === user.id) {
      return setError("No puedes eliminar tu propia cuenta mientras estás conectado.");
    }
    if (!window.confirm("¿Seguro que deseas eliminar este usuario?")) return;
    try {
      const res = await fetch(`${USUARIOS_API}/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error();
      await cargarUsuarios();
      mostrarMensaje("Usuario eliminado.");
    } catch {
      setError("Error al eliminar el usuario.");
    }
  };

  return (
    <section className="admin-page">
      <div className="admin-header">
        <div>
          <h1>Panel de Control · Admin</h1>
          <p className="admin-subtitle">Sesión iniciada como {user.name}</p>
        </div>
        <Link to="/" className="admin-back-btn">
          <i className="bi bi-arrow-left"></i>
          Volver a la tienda
        </Link>
      </div>

      {mensaje && <div className="admin-alert admin-alert-success">{mensaje}</div>}
      {error && <div className="admin-alert admin-alert-error">{error}</div>}

      {/* Pestañas */}
      <div className="admin-tabs">
        <button
          type="button"
          className={`admin-tab-btn ${tab === "productos" ? "active" : ""}`}
          onClick={() => setTab("productos")}
        >
          <i className="bi bi-flower1"></i>
          Productos ({productos.length})
        </button>
        <button
          type="button"
          className={`admin-tab-btn ${tab === "usuarios" ? "active" : ""}`}
          onClick={() => setTab("usuarios")}
        >
          <i className="bi bi-people"></i>
          Usuarios ({usuarios.length})
        </button>
      </div>

      {/* ==================== PESTAÑA PRODUCTOS ==================== */}
      {tab === "productos" && (
        <div className="admin-grid">
          <div className="admin-card">
            <h2>{editProdId ? `Editar Producto #${editProdId}` : "Nuevo Producto"}</h2>

            <form onSubmit={handleProdSubmit} className="admin-form">
              <div className="admin-field">
                <label>Nombre</label>
                <input
                  placeholder="Ej: Monstera Deliciosa"
                  value={prodForm.nombre}
                  onChange={(e) => setProdForm({ ...prodForm, nombre: e.target.value })}
                  required
                />
              </div>

              <div className="admin-field">
                <label>Categoría</label>
                <select
                  value={prodForm.categorias}
                  onChange={(e) => setProdForm({ ...prodForm, categorias: e.target.value })}
                  required
                >
                  <option value="">-- Seleccione una categoría --</option>
                  {categoriasDisponibles.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div className="admin-row-2">
                <div className="admin-field">
                  <label>Precio ($)</label>
                  <input
                    type="number"
                    min="0"
                    placeholder="14990"
                    value={prodForm.precio}
                    onChange={(e) => setProdForm({ ...prodForm, precio: e.target.value })}
                    required
                  />
                </div>
                <div className="admin-field">
                  <label>Stock</label>
                  <input
                    type="number"
                    min="0"
                    placeholder="10"
                    value={prodForm.stock}
                    onChange={(e) => setProdForm({ ...prodForm, stock: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="admin-field">
                <label>URL de imagen</label>
                <input
                  placeholder="https://..."
                  value={prodForm.imagen}
                  onChange={(e) => setProdForm({ ...prodForm, imagen: e.target.value })}
                />
              </div>

              <div className="admin-field">
                <label>Descripción</label>
                <textarea
                  rows="2"
                  placeholder="Descripción breve de la planta"
                  value={prodForm.descripcion}
                  onChange={(e) => setProdForm({ ...prodForm, descripcion: e.target.value })}
                />
              </div>

              <div className="admin-field">
                <label>Artículo del Blog</label>
                <textarea
                  rows="2"
                  placeholder="Historia o características para el blog"
                  value={prodForm.blog}
                  onChange={(e) => setProdForm({ ...prodForm, blog: e.target.value })}
                />
              </div>

              <div className="admin-field">
                <label>Consejo de cuidado</label>
                <textarea
                  rows="2"
                  placeholder="Tip de riego o iluminación"
                  value={prodForm.consejo}
                  onChange={(e) => setProdForm({ ...prodForm, consejo: e.target.value })}
                />
              </div>

              <div className="admin-form-actions">
                <button type="submit" className="admin-btn-primary">
                  {editProdId ? "Guardar cambios" : "Crear producto"}
                </button>
                {editProdId && (
                  <button
                    type="button"
                    className="admin-btn-secondary"
                    onClick={() => {
                      setEditProdId(null);
                      setProdForm(EMPTY_PRODUCTO);
                    }}
                  >
                    Cancelar
                  </button>
                )}
              </div>
            </form>
          </div>

          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Producto</th>
                  <th>Categoría</th>
                  <th>Precio</th>
                  <th>Stock</th>
                  <th style={{ textAlign: "right" }}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {productos.map((p) => (
                  <tr key={p.id}>
                    <td>#{p.id}</td>
                    <td>
                      <div className="admin-prod-cell">
                        {p.imagen && <img src={p.imagen} alt={p.nombre} className="admin-thumb" />}
                        <strong>{p.nombre}</strong>
                      </div>
                    </td>
                    <td>
                      <span className="admin-badge admin-badge-cat">{p.categorias}</span>
                    </td>
                    <td>${Number(p.precio || 0).toLocaleString("es-CL")}</td>
                    <td>{p.stock} u.</td>
                    <td>
                      <div className="admin-actions">
                        <button
                          type="button"
                          className="admin-action-btn admin-action-edit"
                          onClick={() => editarProducto(p)}
                        >
                          <i className="bi bi-pencil-square"></i>
                          Editar
                        </button>
                        <button
                          type="button"
                          className="admin-action-btn admin-action-delete"
                          onClick={() => eliminarProducto(p.id)}
                        >
                          <i className="bi bi-trash"></i>
                          Eliminar
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {productos.length === 0 && (
                  <tr>
                    <td colSpan="6" className="admin-empty">
                      No hay productos registrados.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ==================== PESTAÑA USUARIOS ==================== */}
      {tab === "usuarios" && (
        <div className="admin-grid">
          <div className="admin-card">
            <h2>{editUserId ? `Editar Usuario #${editUserId}` : "Nuevo Usuario"}</h2>

            <form onSubmit={handleUserSubmit} className="admin-form">
              <div className="admin-field">
                <label>Nombre completo</label>
                <input
                  placeholder="Ej: Camila Rojas"
                  value={userForm.nombre}
                  onChange={(e) => setUserForm({ ...userForm, nombre: e.target.value })}
                  required
                />
              </div>

              <div className="admin-field">
                <label>Correo electrónico</label>
                <input
                  type="email"
                  placeholder="correo@ejemplo.com"
                  value={userForm.email}
                  onChange={(e) => setUserForm({ ...userForm, email: e.target.value })}
                  required
                />
              </div>

              <div className="admin-field">
                <label>{editUserId ? "Nueva contraseña (opcional)" : "Contraseña"}</label>
                <input
                  type="password"
                  placeholder={editUserId ? "Déjalo vacío para mantenerla" : "Mínimo 6 caracteres"}
                  value={userForm.password}
                  onChange={(e) => setUserForm({ ...userForm, password: e.target.value })}
                  required={!editUserId}
                />
              </div>

              <div className="admin-field">
                <label>Teléfono</label>
                <input
                  placeholder="+56 9 1234 5678"
                  value={userForm.telefono}
                  onChange={(e) => setUserForm({ ...userForm, telefono: e.target.value })}
                />
              </div>

              <div className="admin-field">
                <label>Región</label>
                <select
                  value={userForm.region}
                  onChange={(e) =>
                    setUserForm({ ...userForm, region: e.target.value, comuna: "" })
                  }
                >
                  <option value="">-- Seleccione la región --</option>
                  {Object.keys(REGIONES_COMUNAS).map((r) => (
                    <option key={r} value={r}>{r}</option>
                  ))}
                </select>
              </div>

              <div className="admin-field">
                <label>Comuna</label>
                <select
                  value={userForm.comuna}
                  onChange={(e) => setUserForm({ ...userForm, comuna: e.target.value })}
                  disabled={!userForm.region}
                >
                  <option value="">-- Seleccione la comuna --</option>
                  {comunasDisponibles.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div className="admin-field">
                <label>Rol de usuario</label>
                <select
                  value={userForm.esAdmin ? "admin" : "cliente"}
                  onChange={(e) =>
                    setUserForm({ ...userForm, esAdmin: e.target.value === "admin" })
                  }
                >
                  <option value="cliente">Cliente</option>
                  <option value="admin">Administrador</option>
                </select>
              </div>

              <div className="admin-form-actions">
                <button type="submit" className="admin-btn-primary">
                  {editUserId ? "Guardar cambios" : "Crear usuario"}
                </button>
                {editUserId && (
                  <button
                    type="button"
                    className="admin-btn-secondary"
                    onClick={() => {
                      setEditUserId(null);
                      setUserForm(EMPTY_USUARIO);
                    }}
                  >
                    Cancelar
                  </button>
                )}
              </div>
            </form>
          </div>

          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nombre</th>
                  <th>Correo</th>
                  <th>Rol</th>
                  <th style={{ textAlign: "right" }}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {usuarios.map((u) => (
                  <tr key={u.id}>
                    <td>#{u.id}</td>
                    <td><strong>{u.nombre}</strong></td>
                    <td>{u.email}</td>
                    <td>
                      <span
                        className={`admin-badge ${
                          u.esAdmin ? "admin-badge-admin" : "admin-badge-client"
                        }`}
                      >
                        {u.esAdmin ? "Admin" : "Cliente"}
                      </span>
                    </td>
                    <td>
                      <div className="admin-actions">
                        <button
                          type="button"
                          className="admin-action-btn admin-action-edit"
                          onClick={() => editarUsuario(u)}
                        >
                          <i className="bi bi-pencil-square"></i>
                          Editar
                        </button>
                        <button
                          type="button"
                          className="admin-action-btn admin-action-delete"
                          onClick={() => eliminarUsuario(u.id)}
                        >
                          <i className="bi bi-trash"></i>
                          Eliminar
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {usuarios.length === 0 && (
                  <tr>
                    <td colSpan="5" className="admin-empty">
                      No hay usuarios registrados.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
}
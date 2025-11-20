import { useState, useEffect } from "react";
import "./App.css";
import { api } from "./services/api";

function App() {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/productos")
      .then((res) => {
        setProductos(res.data);
      })
      .catch((err) => {
        console.error("Error cargando productos:", err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Cargando productos...</p>
      </div>
    );
  }

  return (
    <div className="App">
      <header className="header">
        <h1>INOOV VENTAS</h1>
        <p className="subtitle">
          Los mejores productos tecnológicos al mejor precio
        </p>
      </header>

      {/* Contenedor centrado + padding lateral bonito */}
      <main className="container">
        <div className="productos-grid">
          {productos.map((p) => (
            <div key={p.id} className="producto-card">
              {/* ... todo lo de adentro queda igual ... */}
              <div className="imagen-container">
                <img
                  src={
                    p.imagen ||
                    "https://via.placeholder.com/300x300.png?text=Sin+Imagen"
                  }
                  alt={p.nombre}
                  className="producto-imagen"
                />
              </div>

              <div className="producto-info">
                <h3 className="producto-nombre">{p.nombre}</h3>
                <div className="producto-precio">S/. {p.precio}</div>
                <div className="producto-stock">
                  {p.stock > 0 ? (
                    <span className="en-stock">En stock ({p.stock} unds.)</span>
                  ) : (
                    <span className="sin-stock">Agotado</span>
                  )}
                </div>
                <button className="btn-comprar">Agregar al carrito</button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* ... loading y empty state quedan igual ... */}
    </div>
  );
}

export default App;

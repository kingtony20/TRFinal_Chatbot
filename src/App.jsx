import { useState, useEffect } from "react";
import "./App.css";
import { api } from "./services/api";

function App() {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);

  // --- Estados del chatbot ---
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [messages, setMessages] = useState([]);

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

  // --- Enviar mensaje al backend local ---
  const sendMessage = async () => {
    if (!chatInput.trim()) return;

    // agrega tu mensaje
    setMessages((prev) => [...prev, { me: true, text: chatInput }]);

    try {
      const res = await fetch("http://localhost:3000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: chatInput }),
      });

      const data = await res.json();

      // respuesta del bot
      setMessages((prev) => [...prev, { me: false, text: data.reply }]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        { me: false, text: "Error al conectar con el chatbot." },
      ]);
    }

    setChatInput("");
  };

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

      {/* Productos */}
      <main className="container">
        <div className="productos-grid">
          {productos.map((p) => (
            <div key={p.id} className="producto-card">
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

      {/* --- BURBUJA DEL CHAT --- */}
      <div className="chat-bubble" onClick={() => setIsChatOpen(!isChatOpen)}>
        💬
      </div>

      {/* --- VENTANA DE CHAT --- */}
      {isChatOpen && (
        <div className="chat-window">
          <div className="chat-header">
            Asistente INOOV
            <button className="close-chat" onClick={() => setIsChatOpen(false)}>
              ✖
            </button>
          </div>

          <div className="chat-body">
            {messages.map((m, i) => (
              <div key={i} className={`chat-message ${m.me ? "me" : "bot"}`}>
                {m.text}
              </div>
            ))}
          </div>

          <div className="chat-input-area">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Escribe tu mensaje..."
            />
            <button onClick={sendMessage}>Enviar</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;

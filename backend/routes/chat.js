const express = require("express");
const router = express.Router();
const axios = require("axios");

router.post("/", async (req, res) => {
  const { message } = req.body;

  try {
    // Llamada al modelo local de Ollama
    const response = await axios.post("http://localhost:11434/api/generate", {
      model: "llama3", // o "phi3"
      prompt: `Eres un chatbot de soporte y ventas de productos tecnológicos. 
              Responde de forma clara, amigable y precisa.
              Pregunta del usuario: ${message}`,
    });

    return res.json({ reply: response.data.response });
  } catch (err) {
    console.error("Error chatbot:", err.message);
    res.status(500).json({ error: "Error en chatbot local" });
  }
});

module.exports = router;

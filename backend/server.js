const express = require("express");
const cors = require("cors");
const { PrismaClient } = require("@prisma/client");

const app = express();
const prisma = new PrismaClient({});

const chatRoute = require("./routes/chat");

app.use(cors());
app.use(express.json());
app.use("/api/chat", chatRoute);

// Ruta de productos (GET)
app.get("/api/productos", async (req, res) => {
  const productos = await prisma.producto.findMany();
  res.json(productos);
});

app.listen(3000, () =>
  console.log("Servidor backend en http://localhost:3000")
);

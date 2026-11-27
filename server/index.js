import "dotenv/config";
import express from "express";
import db from "./db.js";

const app = express();

app.use(express.json());

app.get("/api/health", async (req, res) => {
  try {
    await db.query("SELECT 1");

    res.json({
      status: "ok",
      banco: "conectado",
      app: "Anjos do Lar",
      hora: new Date().toISOString(),
    });
  } catch (erro) {
    res.status(500).json({
      status: "erro",
      banco: "sem conexão",
      mensagem: erro.message,
    });
  }
});
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`API rodando em http://localhost:${PORT}`);
});

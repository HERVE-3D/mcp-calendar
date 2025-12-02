import express from "express";
import axios from "axios";

const app = express();
app.use(express.json());

// ⚠️ Mets ici TON webhook Make (celui qui fonctionne déjà)
const MAKE_WEBHOOK_URL = "https://hook.eu1.make.com/jh5i4sc9klr4mvb3vm2p53oep354w8pu";

// Route de test simple
app.get("/", (req, res) => {
  res.json({ status: "ok", message: "Serveur MCP Render en ligne" });
});

// Route pour créer un événement
app.post("/createEvent", async (req, res) => {
  const { title, description, start, end } = req.body;

  if (!title || !start || !end) {
    return res.status(400).json({ error: "title, start et end sont obligatoires" });
  }

  try {
    await axios.post(MAKE_WEBHOOK_URL, {
      title,
      description,
      start,
      end
    });

    res.json({ status: "OK", sentToMake: true });
  } catch (e) {
    console.error(e.toString());
    res.status(500).json({ error: e.toString() });
  }
});

// Render fournit un PORT en variable d'environnement
const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Serveur en écoute sur le port ${port}`);
});

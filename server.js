const express = require("express");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Servidor POS funcionando");
});

app.post("/comando", (req, res) => {
  console.log("Comando recibido:", req.body);
  res.json({status:"ok"});
});

app.listen(3000, () => {
  console.log("Servidor iniciado");
});
const express = require("express");
const app = express();
var cors = require("cors");
const port = 3000;
require("dotenv").config();
//const { Pool } = require("pg");
const { pool } = require("../db");
// Middleware para aceitar JSON
app.use(express.json());

// Adds headers: Access-Control-Allow-Origin: *
app.use(cors());

// Rota GET
app.get("/", (req, res) => {
  res.send("Hello World! + SENAC");
});

// Rota POST
app.post("/usuarios", (req, res) => {
  const usuario = req.body;

  console.log("Nesse momento estou salvando no banco...");

  console.log("Agora, vou mandar um feedback para o cliente...");

  res.json({
    recebido: true,
    usuario,
  });
});

let produtos = [];

// Rota POST
app.post("/produto/cadastrar", async (req, res) => {
  //const { nome, categoria, preco } = req.body;
  const produto = req.body;

  try {
    const { rows } = await pool.query(
      "INSERT INTO produtos (nome, categoria, preco) VALUES ($1,$2,$3) RETURNING *",
      [produto.nome, produto.categoria, produto.preco],
    );
  } catch (error) {
    console.error(err);
    res.status(500).json({ error: "Erro no servidor" });
  }

  res.json({
    recebido: true,
    produto,
  });
});

app.get("/produtos", async (req, res) => {
  try {
    const { rows } = await pool.query("Select * from produtos");
    res.json(rows);
  } catch (error) {
    console.error(err);
    res.status(500).json({ error: "Erro no servidor" });
  }
});

app.listen(port, () => {
  console.log("Servidor Online");
  console.log(`Example app listening on port ${port}`);
});

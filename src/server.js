import express from "express";
import router from "./index.js"; 

const app = express();
const port = process.env.PORT || 3333;

app.use(express.json());

// registra as rotas
app.use("/", router);

// rota simples de teste
app.get("/", (req, res) => {
  res.send("Minha api está funcionando!");
});

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});

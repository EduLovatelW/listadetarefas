const express = require("express");
const cors = require("cors");

const app = express();
const tarefasRoutes = require("./routes/tarefasRoutes");

app.use(cors());        // <-- IMPORTANTE
app.use(express.json());

// Rotas
app.use("/tarefas", tarefasRoutes);

app.get("/", (req, res) => {
  res.send("API To-Do funcionando!");
});

app.listen(3000, () => {
  console.log("🚀 Servidor rodando na porta 3000");
});

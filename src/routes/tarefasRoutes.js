const express = require("express");
const router = express.Router();
const TarefasController = require("../controllers/TarefasController");

// Rotas
router.get("/", TarefasController.listar);
router.post("/", TarefasController.criar);
router.put("/:id", TarefasController.atualizar);
router.delete("/:id", TarefasController.deletar);

module.exports = router;

const db = require("../database/db");

module.exports = {
  listar(req, res) {
    db.all("SELECT * FROM tarefas", [], (err, rows) => {
      if (err) return res.status(500).json({ erro: err.message });

      res.json(rows);
    });
  },

  criar(req, res) {
    const { titulo } = req.body;

    if (!titulo) {
      return res.status(400).json({ erro: "O campo 'titulo' é obrigatório." });
    }

    const sql = "INSERT INTO tarefas (titulo) VALUES (?)";

    db.run(sql, [titulo], function (err) {
      if (err) return res.status(500).json({ erro: err.message });

      res.status(201).json({
        id: this.lastID,
        titulo,
        concluida: 0
      });
    });
  },

  atualizar(req, res) {
    const { id } = req.params;
    const { titulo, concluida } = req.body;

    const sql = `
      UPDATE tarefas 
      SET titulo = COALESCE(?, titulo), concluida = COALESCE(?, concluida)
      WHERE id = ?
    `;

    db.run(sql, [titulo, concluida, id], function (err) {
      if (err) return res.status(500).json({ erro: err.message });

      if (this.changes === 0) {
        return res.status(404).json({ erro: "Tarefa não encontrada." });
      }

      res.json({ mensagem: "Tarefa atualizada com sucesso." });
    });
  },

  deletar(req, res) {
    const { id } = req.params;

    const sql = "DELETE FROM tarefas WHERE id = ?";

    db.run(sql, [id], function (err) {
      if (err) return res.status(500).json({ erro: err.message });

      if (this.changes === 0) {
        return res.status(404).json({ erro: "Tarefa não encontrada." });
      }

      res.json({ mensagem: "Tarefa removida com sucesso." });
    });
  },
};

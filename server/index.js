import "dotenv/config";
import express from "express";
import db from "./db.js";

const app = express();

app.use(express.json());

// TESTAR CONEXÃO COM O BANCO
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
    console.error("ERRO NA CONEXÃO:", erro);

    res.status(500).json({
      status: "erro",
      banco: "sem conexão",
      mensagem: erro.message,
    });
  }
});

// LISTAR DOADORES
app.get("/api/doadores", async (req, res) => {
  try {
    const [doadores] = await db.query("SELECT * FROM doador ORDER BY nome ASC");

    res.json(doadores);
  } catch (erro) {
    console.error("ERRO AO CONSULTAR DOADORES:", erro);

    res.status(500).json({
      erro: "Não foi possível consultar os doadores.",
      detalhe: erro.message,
    });
  }
});

// CADASTRAR DOADOR
app.post("/api/doadores", async (req, res) => {
  try {
    const { nome, telefone, email } = req.body;

    if (!nome) {
      return res.status(400).json({
        erro: "O nome do doador é obrigatório.",
      });
    }

    const [resultado] = await db.query(
      `INSERT INTO doador (nome, telefone, email, data_cadastro)
       VALUES (?, ?, ?, CURDATE())`,
      [nome, telefone || null, email || null],
    );

    res.status(201).json({
      mensagem: "Doador cadastrado com sucesso!",
      id_doador: resultado.insertId,
    });
  } catch (erro) {
    console.error("ERRO AO CADASTRAR DOADOR:", erro);

    res.status(500).json({
      erro: "Não foi possível cadastrar o doador.",
      detalhe: erro.message,
    });
  }
});

// ATUALIZAR DOADOR
app.put("/api/doadores/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { nome, telefone, email } = req.body;

    if (!nome) {
      return res.status(400).json({
        erro: "O nome do doador é obrigatório.",
      });
    }

    const [resultado] = await db.query(
      `UPDATE doador
       SET nome = ?, telefone = ?, email = ?
       WHERE id_doador = ?`,
      [nome, telefone || null, email || null, id],
    );

    if (resultado.affectedRows === 0) {
      return res.status(404).json({
        erro: "Doador não encontrado.",
      });
    }

    res.json({
      mensagem: "Doador atualizado com sucesso!",
    });
  } catch (erro) {
    console.error("ERRO AO ATUALIZAR DOADOR:", erro);

    res.status(500).json({
      erro: "Não foi possível atualizar o doador.",
      detalhe: erro.message,
    });
  }
});

// EXCLUIR DOADOR
app.delete("/api/doadores/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const [resultado] = await db.query(
      "DELETE FROM doador WHERE id_doador = ?",
      [id],
    );

    if (resultado.affectedRows === 0) {
      return res.status(404).json({
        erro: "Doador não encontrado.",
      });
    }

    res.json({
      mensagem: "Doador excluído com sucesso!",
    });
  } catch (erro) {
    console.error("ERRO AO EXCLUIR DOADOR:", erro);

    res.status(500).json({
      erro: "Não foi possível excluir o doador.",
      detalhe: erro.message,
    });
  }
});

// LISTAR DOAÇÕES
app.get("/api/doacoes", async (req, res) => {
  try {
    const [doacoes] = await db.query(`
      SELECT
        doacao.*,
        doador.nome AS nome_doador
      FROM doacao
      INNER JOIN doador
        ON doacao.id_doador = doador.id_doador
      ORDER BY doacao.data_entrada DESC
    `);

    res.json(doacoes);
  } catch (erro) {
    console.error("ERRO AO CONSULTAR DOAÇÕES:", erro);

    res.status(500).json({
      erro: "Não foi possível consultar as doações.",
      detalhe: erro.message,
    });
  }
});

// CADASTRAR DOAÇÃO
app.post("/api/doacoes", async (req, res) => {
  try {
    const {
      categoria,
      quantidade,
      data_entrada,
      prioridade,
      validade,
      id_doador,
      observacao,
    } = req.body;

    if (!categoria || !quantidade || !data_entrada || !id_doador) {
      return res.status(400).json({
        erro: "Preencha categoria, quantidade, data de entrada e doador.",
      });
    }

    const [resultado] = await db.query(
      `INSERT INTO doacao
       (categoria, quantidade, data_entrada, prioridade, validade, id_doador, observacao)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        categoria,
        quantidade,
        data_entrada,
        prioridade || "media",
        validade || null,
        id_doador,
        observacao || null,
      ],
    );

    res.status(201).json({
      mensagem: "Doação cadastrada com sucesso!",
      id_doacao: resultado.insertId,
    });
  } catch (erro) {
    console.error("ERRO AO CADASTRAR DOAÇÃO:", erro);

    res.status(500).json({
      erro: "Não foi possível cadastrar a doação.",
      detalhe: erro.message,
    });
  }
});

// EXCLUIR DOAÇÃO
app.delete("/api/doacoes/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const [resultado] = await db.query(
      "DELETE FROM doacao WHERE id_doacao = ?",
      [id],
    );

    if (resultado.affectedRows === 0) {
      return res.status(404).json({
        erro: "Doação não encontrada.",
      });
    }

    res.json({
      mensagem: "Doação excluída com sucesso!",
    });
  } catch (erro) {
    console.error("ERRO AO EXCLUIR DOAÇÃO:", erro);

    res.status(500).json({
      erro: "Não foi possível excluir a doação.",
      detalhe: erro.message,
    });
  }
});

// INICIAR SERVIDOR
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`API rodando em http://localhost:${PORT}`);
});

// ATUALIZAR DOAÇÃO
app.put("/api/doacoes/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const {
      categoria,
      quantidade,
      data_entrada,
      prioridade,
      validade,
      id_doador,
      observacao,
    } = req.body;

    if (!categoria || !quantidade || !data_entrada || !id_doador) {
      return res.status(400).json({
        erro: "Preencha categoria, quantidade, data de entrada e doador.",
      });
    }

    const [resultado] = await db.query(
      `UPDATE doacao
       SET categoria = ?,
           quantidade = ?,
           data_entrada = ?,
           prioridade = ?,
           validade = ?,
           id_doador = ?,
           observacao = ?
       WHERE id_doacao = ?`,
      [
        categoria,
        quantidade,
        data_entrada,
        prioridade || "media",
        validade || null,
        id_doador,
        observacao || null,
        id,
      ],
    );

    if (resultado.affectedRows === 0) {
      return res.status(404).json({
        erro: "Doação não encontrada.",
      });
    }

    res.json({
      mensagem: "Doação atualizada com sucesso!",
    });
  } catch (erro) {
    console.error("ERRO AO ATUALIZAR DOAÇÃO:", erro);

    res.status(500).json({
      erro: "Não foi possível atualizar a doação.",
      detalhe: erro.message,
    });
  }
});

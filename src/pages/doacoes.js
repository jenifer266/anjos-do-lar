export async function telaDoacoes() {
  const app = document.querySelector("#app");
  let doacaoEditando = null;

  app.innerHTML = `
    <main class="pagina-doacoes">
      <h1>Doações</h1>
      <p>Gerenciamento de doações recebidas pela instituição.</p>

      <form id="form-doacao">
        <label>Categoria</label>
        <input type="text" id="categoria" required placeholder="Ex.: Alimentos">

        <label>Quantidade</label>
        <input type="number" id="quantidade" min="1" required>

        <label>Data de entrada</label>
        <input type="date" id="data_entrada" required>

        <label>Prioridade</label>
        <select id="prioridade">
          <option value="baixa">Baixa</option>
          <option value="media" selected>Média</option>
          <option value="alta">Alta</option>
        </select>

        <label>Doador</label>
        <select id="id_doador" required>
          <option value="">Carregando doadores...</option>
        </select>

        <label>Validade (opcional)</label>
        <input type="date" id="validade">

        <label>Observação</label>
        <input type="text" id="observacao" placeholder="Observações">

        <button type="submit" id="btn-salvar">Cadastrar doação</button>
        <button type="button" id="btn-cancelar" class="secundario" hidden>
          Cancelar edição
        </button>
      </form>

      <p id="mensagem-doacao"></p>

      <h2>Doações cadastradas</h2>
      <div id="lista-doacoes">Carregando...</div>

      <button id="voltar-inicio" type="button">Voltar ao início</button>
    </main>
  `;

  const formulario = document.querySelector("#form-doacao");
  const seletorDoador = document.querySelector("#id_doador");
  const mensagem = document.querySelector("#mensagem-doacao");
  const botaoSalvar = document.querySelector("#btn-salvar");
  const botaoCancelar = document.querySelector("#btn-cancelar");

  // CARREGAR DOADORES
  try {
    const resposta = await fetch("/api/doadores");
    const doadores = await resposta.json();

    seletorDoador.innerHTML = '<option value="">Selecione um doador</option>';

    doadores.forEach((doador) => {
      seletorDoador.innerHTML += `
        <option value="${doador.id_doador}">${doador.nome}</option>
      `;
    });
  } catch (erro) {
    seletorDoador.innerHTML =
      '<option value="">Erro ao carregar doadores</option>';
  }

  // LISTAR DOAÇÕES
  async function listarDoacoes() {
    const resposta = await fetch("/api/doacoes");

    if (!resposta.ok) {
      throw new Error("Não foi possível carregar as doações.");
    }

    const doacoes = await resposta.json();
    const lista = document.querySelector("#lista-doacoes");

    if (doacoes.length === 0) {
      lista.innerHTML = "<p>Nenhuma doação cadastrada.</p>";
      return;
    }

    lista.innerHTML = doacoes
      .map(
        (doacao) => `
      <div>
        <strong>${doacao.categoria}</strong>
        <p>Quantidade: ${doacao.quantidade}</p>
        <p>Doador: ${doacao.nome_doador}</p>
        <p>Data: ${doacao.data_entrada}</p>

        <button type="button" class="btn-editar" data-id="${doacao.id_doacao}">
          Editar
        </button>

        <button type="button" class="btn-excluir perigo" data-id="${doacao.id_doacao}">
          Excluir
        </button>
        <hr>
      </div>
    `,
      )
      .join("");

    // BOTÃO EDITAR
    document.querySelectorAll(".btn-editar").forEach((botao) => {
      botao.addEventListener("click", async () => {
        const id = Number(botao.dataset.id);

        const resposta = await fetch("/api/doacoes");
        const doacoes = await resposta.json();

        const doacao = doacoes.find((item) => item.id_doacao === id);

        if (!doacao) return;

        doacaoEditando = id;

        document.querySelector("#categoria").value = doacao.categoria;
        document.querySelector("#quantidade").value = doacao.quantidade;
        document.querySelector("#data_entrada").value = String(
          doacao.data_entrada,
        ).slice(0, 10);
        document.querySelector("#prioridade").value = doacao.prioridade;
        document.querySelector("#id_doador").value = doacao.id_doador;
        document.querySelector("#validade").value = doacao.validade
          ? String(doacao.validade).slice(0, 10)
          : "";
        document.querySelector("#observacao").value = doacao.observacao || "";

        botaoSalvar.textContent = "Salvar alterações";
        botaoCancelar.hidden = false;
        mensagem.textContent = "Editando doação ID " + id;

        formulario.scrollIntoView({ behavior: "smooth" });
      });
    });

    // BOTÃO EXCLUIR
    document.querySelectorAll(".btn-excluir").forEach((botao) => {
      botao.addEventListener("click", async () => {
        const id = botao.dataset.id;

        const confirmar = window.confirm(
          "Tem certeza que deseja excluir esta doação?",
        );

        if (!confirmar) return;

        try {
          const resposta = await fetch(`/api/doacoes/${id}`, {
            method: "DELETE",
          });

          const resultado = await resposta.json();

          if (!resposta.ok) {
            throw new Error(resultado.erro || "Erro ao excluir.");
          }

          mensagem.textContent = "Doação excluída com sucesso!";

          if (doacaoEditando === Number(id)) {
            formulario.reset();
            doacaoEditando = null;
            botaoSalvar.textContent = "Cadastrar doação";
            botaoCancelar.hidden = true;
          }

          await listarDoacoes();
        } catch (erro) {
          mensagem.textContent = erro.message;
        }
      });
    });
  }

  // CADASTRAR OU ATUALIZAR DOAÇÃO
  formulario.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const dados = {
      categoria: document.querySelector("#categoria").value,
      quantidade: Number(document.querySelector("#quantidade").value),
      data_entrada: document.querySelector("#data_entrada").value,
      prioridade: document.querySelector("#prioridade").value,
      validade: document.querySelector("#validade").value || null,
      id_doador: Number(document.querySelector("#id_doador").value),
      observacao: document.querySelector("#observacao").value,
    };

    try {
      const url = doacaoEditando
        ? `/api/doacoes/${doacaoEditando}`
        : "/api/doacoes";

      const resposta = await fetch(url, {
        method: doacaoEditando ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(dados),
      });

      const resultado = await resposta.json();

      if (!resposta.ok) {
        throw new Error(resultado.erro || "Não foi possível salvar.");
      }

      mensagem.textContent = resultado.mensagem;

      formulario.reset();
      doacaoEditando = null;
      botaoSalvar.textContent = "Cadastrar doação";
      botaoCancelar.hidden = true;

      await listarDoacoes();
    } catch (erro) {
      mensagem.textContent = erro.message;
    }
  });

  // CANCELAR EDIÇÃO
  botaoCancelar.addEventListener("click", () => {
    formulario.reset();
    doacaoEditando = null;
    botaoSalvar.textContent = "Cadastrar doação";
    botaoCancelar.hidden = true;
    mensagem.textContent = "Edição cancelada.";
  });

  // VOLTAR AO INÍCIO
  document.querySelector("#voltar-inicio").addEventListener("click", () => {
    window.location.reload();
  });

  await listarDoacoes();
}

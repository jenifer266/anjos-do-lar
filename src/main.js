import "./style.css";
import logo from "./logoanjosdolar.png";
import { telaDoadores } from "./pages/doadores.js";
import { telaDoacoes } from "./pages/doacoes.js";

const app = document.querySelector("#app");

function telaInicial() {
  app.innerHTML = `
    <main class="pagina-inicial">
      <header class="cabecalho">
        <img src="${logo}" alt="Pessoa abraçando um anjo" class="logo">
        <h1>Associação Beneficente Anjos do Lar</h1>
        <p>Cuidando de pessoas, transformando vidas.</p>
      </header>

      <section class="boas-vindas">
        <h2>Bem-vindo ao nosso sistema!</h2>
        <p>É uma alegria ter você aqui.</p>
      </section>

      <section class="status">
        <h2>Status da API</h2>
        <p id="api-status">Verificando conexão...</p>
      </section>

      <section class="cartao">
        <h2>Menu principal</h2>
        <div class="acoes">
          <button id="btn-doadores">Doadores</button>
          <button id="btn-doacoes">Doações</button>
        </div>
      </section>
    </main>
  `;

  document.querySelector("#btn-doadores").addEventListener("click", () => {
    telaDoadores(app, telaInicial);
  });

  document.querySelector("#btn-doacoes").addEventListener("click", () => {
    telaDoacoes();
  });

  verificarApi();
}

async function verificarApi() {
  const status = document.querySelector("#api-status");

  if (!status) return;

  try {
    const resposta = await fetch("/api/health");

    if (!resposta.ok) {
      throw new Error("Erro ao consultar a API");
    }

    const dados = await resposta.json();

    status.textContent = `Status: ${dados.status} | Banco: ${dados.banco}`;
  } catch {
    status.textContent = "Não foi possível conectar à API.";
  }
}

telaInicial();

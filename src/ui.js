// Funções de apoio usadas por todas as telas.

// Cria um elemento HTML.
export function el(tag, atributos = {}, ...filhos) {
  const elemento = document.createElement(tag);

  for (const [nome, valor] of Object.entries(atributos)) {
    if (nome.startsWith("on")) {
      elemento.addEventListener(nome.slice(2), valor);
    } else {
      elemento.setAttribute(nome, valor);
    }
  }

  elemento.append(
    ...filhos.filter((filho) => filho !== null && filho !== undefined),
  );

  return elemento;
}

// Mostra uma mensagem de sucesso ou erro.
export function mostrarMensagem(caixa, texto, tipo = "sucesso") {
  caixa.textContent = texto;
  caixa.className = `mensagem ${tipo}`;
  caixa.hidden = false;
}

// Esconde a mensagem.
export function esconderMensagem(caixa) {
  caixa.hidden = true;
}

// Cria um item para indicar carregamento ou lista vazia.
export function estado(texto) {
  return el("li", { class: "estado" }, texto);
}

// Formata a data para o padrão brasileiro.
export function formatarData(data) {
  const [ano, mes, dia] = data.split("-");
  return `${dia}/${mes}/${ano}`;
}

// Retorna a data de hoje.
export function hoje() {
  const agora = new Date();
  const mes = String(agora.getMonth() + 1).padStart(2, "0");
  const dia = String(agora.getDate()).padStart(2, "0");

  return `${agora.getFullYear()}-${mes}-${dia}`;
}

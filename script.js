// Estado: a fonte da verdade
let gastos = [];

// Elementos da tela
const formulario = document.querySelector("#formulario");
const campoDescricao = document.querySelector("#descricao");
const campoValor = document.querySelector("#valor");
const campoCategoria = document.querySelector("#categoria");
const lista = document.querySelector("#lista");
const listaCategorias = document.querySelector("#categorias");
const textoVazio = document.querySelector("#vazio");
const textoTotal = document.querySelector("#total");

// Cálculos (da Aula 5)
function formatarReal(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function calcularTotal(itens) {
  return itens.reduce((soma, gasto) => soma + gasto.valor, 0);
}

function totalPorCategoria(itens) {
  return itens.reduce((totais, gasto) => {
    totais[gasto.categoria] = (totais[gasto.categoria] || 0) + gasto.valor;
    return totais;
  }, {});
}

function render() {
  // 1. a lista de gastos
  lista.innerHTML = "";
  gastos.forEach((gasto) => {
    const item = document.createElement("li");
    item.className = "item";

    const info = document.createElement("div");
    const nome = document.createElement("strong");
    nome.textContent = gasto.descricao;
    const categoria = document.createElement("span");
    categoria.className = "tag";
    categoria.textContent = gasto.categoria;
    info.append(nome, categoria);

    const valor = document.createElement("span");
    valor.className = "valor";
    valor.textContent = formatarReal(gasto.valor);

    const botao = document.createElement("button");
    botao.className = "excluir";
    botao.dataset.id = gasto.id;
    botao.setAttribute("aria-label", `Excluir ${gasto.descricao}`);
    botao.textContent = "✕";

    item.append(info, valor, botao);
    lista.append(item);
  });

  // 2. a mensagem de lista vazia
  textoVazio.hidden = gastos.length > 0;

  // 3. os totais por categoria
  listaCategorias.innerHTML = "";
  Object.entries(totalPorCategoria(gastos)).forEach(([nome, valor]) => {
    const li = document.createElement("li");
    li.textContent = `${nome}: ${formatarReal(valor)}`;
    listaCategorias.append(li);
  });

  // 4. o total geral
  textoTotal.textContent = formatarReal(calcularTotal(gastos));
}

// Adicionar
formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const descricao = campoDescricao.value.trim();
  const valor = Number(campoValor.value); // texto → número!
  if (descricao === "" || valor <= 0) return;

  gastos.push({
    id: Date.now(),
    descricao,
    valor,
    categoria: campoCategoria.value,
  });
  render();
  formulario.reset();
  campoDescricao.focus(); // cursor volta para o 1º campo
});

// Excluir (delegação)
lista.addEventListener("click", (evento) => {
  const botao = evento.target.closest(".excluir");
  if (!botao) return;
  const id = Number(botao.dataset.id);
  gastos = gastos.filter((gasto) => gasto.id !== id);
  render();
});

// Primeiro desenho da tela
render();

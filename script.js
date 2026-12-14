// ===== 1. Estado: a lista de gastos é a "fonte da verdade" =====
const CHAVE = "gastos";
let gastos = JSON.parse(localStorage.getItem(CHAVE)) || [];
let cotacaoDolar = null;

// ===== 2. Elementos da tela =====
const formulario = document.querySelector("#formulario");
const campoDescricao = document.querySelector("#descricao");
const campoValor = document.querySelector("#valor");
const campoCategoria = document.querySelector("#categoria");
const lista = document.querySelector("#lista");
const listaCategorias = document.querySelector("#categorias");
const textoVazio = document.querySelector("#vazio");
const textoTotal = document.querySelector("#total");
const textoDolar = document.querySelector("#total-dolar");

// ===== 3. Funções de cálculo (Aulas 4 e 5) =====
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

// ===== 4. Salvar no navegador (Aula 8) =====
function salvar() {
  localStorage.setItem(CHAVE, JSON.stringify(gastos));
}

// ===== 5. Desenhar a tela a partir do estado (Aula 6) =====
function render() {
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

  textoVazio.hidden = gastos.length > 0;

  listaCategorias.innerHTML = "";
  const totais = totalPorCategoria(gastos);
  Object.entries(totais).forEach(([nome, valor]) => {
    const li = document.createElement("li");
    li.textContent = `${nome}: ${formatarReal(valor)}`;
    listaCategorias.append(li);
  });

  const total = calcularTotal(gastos);
  textoTotal.textContent = formatarReal(total);
  if (cotacaoDolar) {
    const emDolar = total / cotacaoDolar;
    textoDolar.textContent = emDolar.toLocaleString("en-US", { style: "currency", currency: "USD" });
  }
}

// ===== 6. Eventos (Aula 6) =====
formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const descricao = campoDescricao.value.trim();
  const valor = Number(campoValor.value);
  if (descricao === "" || valor <= 0) return;

  gastos.push({ id: Date.now(), descricao, valor, categoria: campoCategoria.value });
  salvar();
  render();
  formulario.reset();
  campoDescricao.focus();
});

// Delegação: um só ouvinte para todos os botões de excluir
lista.addEventListener("click", (evento) => {
  const botao = evento.target.closest(".excluir");
  if (!botao) return;
  const id = Number(botao.dataset.id);
  gastos = gastos.filter((gasto) => gasto.id !== id);
  salvar();
  render();
});

// ===== 7. Cotação do dólar via API (Aula 7) =====
async function buscarCotacao() {
  try {
    const resposta = await fetch("https://economia.awesomeapi.com.br/json/last/USD-BRL");
    if (!resposta.ok) throw new Error("Falha na API");
    const dados = await resposta.json();
    cotacaoDolar = Number(dados.USDBRL.bid);
    render();
  } catch (erro) {
    textoDolar.textContent = "indisponível";
  }
}

render();
buscarCotacao();
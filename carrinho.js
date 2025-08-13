// carrinho.js

const modalCarrinho = document.getElementById("modal-carrinho");
const listaCarrinho = document.getElementById("lista-carrinho");
const contadorCarrinho = document.querySelectorAll("#contador-carrinho");
const totalCarrinho = document.getElementById("total-carrinho");

let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

function salvarCarrinho() {
  localStorage.setItem("carrinho", JSON.stringify(carrinho));
  atualizarContador();
}

function atualizarContador() {
  const totalItens = carrinho.reduce((acc, item) => acc + item.quantidade, 0);
  contadorCarrinho.forEach(el => (el.textContent = totalItens));
}

function abrirCarrinho() {
  atualizarListaCarrinho();
  modalCarrinho.style.display = "block";
}

function fecharCarrinho() {
  modalCarrinho.style.display = "none";
}

function atualizarListaCarrinho() {
  listaCarrinho.innerHTML = "";
  if (carrinho.length === 0) {
    listaCarrinho.innerHTML = "<li>Carrinho vazio</li>";
    totalCarrinho.textContent = "Total: R$ 0,00";
    return;
  }

  let total = 0;
  carrinho.forEach((item, index) => {
    const subtotal = item.preco * item.quantidade;
    total += subtotal;
    const li = document.createElement("li");
    li.innerHTML = `
      <img src="${item.imagem}" alt="${item.nome}" style="width:40px; height:40px; object-fit:cover; border-radius:4px;" />
      <span>${item.nome} (${item.tamanho})</span>
      <span>Qtd: ${item.quantidade}</span>
      <span>R$ ${subtotal.toFixed(2)}</span>
      <button class="btn-remover" data-index="${index}">Remover</button>
    `;
    listaCarrinho.appendChild(li);
  });

  totalCarrinho.textContent = `Total: R$ ${total.toFixed(2)}`;

  // Adicionar eventos remover
  document.querySelectorAll(".btn-remover").forEach(btn => {
    btn.addEventListener("click", e => {
      const i = parseInt(e.target.getAttribute("data-index"));
      if (i >= 0) {
        carrinho.splice(i, 1);
        salvarCarrinho();
        atualizarListaCarrinho();
      }
    });
  });
}

function adicionarAoCarrinho(produto) {
  const existe = carrinho.find(
    item => item.id === produto.id && item.tamanho === produto.tamanho
  );
  if (existe) {
    existe.quantidade++;
  } else {
    carrinho.push(produto);
  }
  salvarCarrinho();
}

window.addEventListener("load", () => {
  atualizarContador();
});

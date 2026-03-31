const secaoLogin = document.getElementById("secaoLogin");
const secaoApp = document.getElementById("secaoApp");

const inputUsuario = document.getElementById("usuario");
const inputSenha = document.getElementById("senha");

const btnLogin = document.getElementById("btnLogin");
const btnLogout = document.getElementById("btnLogout");

const nomeUsuario = document.getElementById("nomeUsuario");

const inputProduto = document.getElementById("nomeProduto");
const inputPreco = document.getElementById("precoProduto");
const btnAdicionar = document.getElementById("btnAdicionar");

const lista = document.getElementById("lista");

let carrinho = JSON.parse(localStorage.getItem("cart")) || [];

function atualizarLogin() {
  const usuario = localStorage.getItem("user");

  if (usuario) {
    secaoLogin.classList.add("hidden");
    secaoApp.classList.remove("hidden");

    nomeUsuario.textContent = "Usuário: " + usuario;
    renderizarCarrinho();
  } else {
    secaoLogin.classList.remove("hidden");
    secaoApp.classList.add("hidden");
  }
}
btnLogin.addEventListener("click", () => {
  const usuario = inputUsuario.value.trim();
  const senha = inputSenha.value.trim();

  if (usuario && senha) {
    localStorage.setItem("user", usuario);
    atualizarLogin();
  } else {
    alert("Preencha todos os campos");
  }
});
btnLogout.addEventListener("click", () => {
  localStorage.removeItem("user");
  inputUsuario.value = "";
  inputSenha.value = "";
  atualizarLogin();
});

btnAdicionar.addEventListener("click", () => {
  const nome = inputProduto.value.trim();
  const preco = inputPreco.value;

  if (!nome || !preco) {
    alert("Preencha todos os campos");
    return;
  }

  carrinho.push({ nome, preco });

  salvarCarrinho();
  renderizarCarrinho();

  inputProduto.value = "";
  inputPreco.value = "";
});

function renderizarCarrinho() {
  lista.innerHTML = "";

  carrinho.forEach((item, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
      ${item.nome} - R$ ${item.preco}
      <button onclick="removerItem(${index})">X</button>
    `;

    lista.appendChild(li);
  });
}

function removerItem(index) {
  carrinho.splice(index, 1);
  salvarCarrinho();
  renderizarCarrinho();
}

function salvarCarrinho() {
  localStorage.setItem("cart", JSON.stringify(carrinho));
}

window.addEventListener("storage", (event) => {

  if (event.key === "user") {
    atualizarLogin();
  }

  if (event.key === "cart") {
    carrinho = JSON.parse(localStorage.getItem("cart")) || [];
    renderizarCarrinho();
  }

});

atualizarLogin();
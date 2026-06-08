// Modal Carrinho
const abrirModalCarrinho = document.querySelector("#abrirModalCarrinho");
const modalCarrinho = document.querySelector("#modalCarrinho");
const fecharModalCarrinho = document.querySelector("#fecharModalCarrinho");

abrirModalCarrinho.onclick = function () {
    modalCarrinho.showModal();
}

fecharModalCarrinho.onclick = function () {
    modalCarrinho.close();
}

// Modal Login
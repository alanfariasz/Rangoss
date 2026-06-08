//criando variaveis para ler os botões e os conteudos no cardápio
const botoesCardapioCar = document.querySelectorAll('.botaoMenu');
const conteudos = document.querySelectorAll('.conteudoCardapio');


// estrutura para executar as funções e adicionar aos parametros( foreach )
botoesCardapioCar.forEach((botaoMenu, indice) => {
    botaoMenu.addEventListener('click', () => {
        desativarBotaoSelecionadoCar();

        selecionarBotaoCarrossel(botaoMenu);

        esconderConteudoAnterior();

        mostrarConteudoRelacionado(indice);

    })
})

function mostrarConteudoRelacionado(indice) {
    conteudos[indice].classList.add('ativa');
}

function selecionarBotaoCarrossel(botaoMenu) {
    botaoMenu.classList.add('selecionadoCar');
}

function esconderConteudoAnterior() {
    const conteudoAtivoCar = document.querySelector('.ativa');
    conteudoAtivoCar.classList.remove('ativa');
}

function desativarBotaoSelecionadoCar() {
    const botaoSelecionadoCar = document.querySelector('.selecionadoCar');
    botaoSelecionadoCar.classList.remove('selecionadoCar');
}
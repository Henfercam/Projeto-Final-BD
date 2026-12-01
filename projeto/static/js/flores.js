
const flores = [
    {
        id: 1,
        nome: "Rosa",
        imagem: "/static/imagens/flores/1.png",
        significado: "Amor, paixão e beleza.",
        historia: "A rosa é uma das flores mais conhecidas da linguagem das flores. Tradicionalmente, representa sentimentos de amor e admiração.",
        combinacoes: "Jasmim e violeta."
    },
    {
        id: 2,
        nome: "Girassol",
        imagem: "/static/imagens/flores/2.png",
        significado: "Adoração, felicidade e lealdade.",
        historia: "O girassol é conhecido por sua relação com a luz solar. Seu significado está associado à alegria, à admiração e à dedicação.",
        combinacoes: "Margarida e tulipa."
    },
    {
        id: 3,
        nome: "Lírio",
        imagem: "/static/imagens/flores/46.pdf",
        significado: "Purificação, inocência e renovação.",
        historia: "O lírio é uma flor simbólica de pureza e renovação. É frequentemente associado à virgindade e à transformação.",
        combinacoes: "Margarida e cravo."
    }
];

// Funções gerais dos modais

function fecharModal(id) {
    document.getElementById(id).style.display = "none";
}

// DICIONÁRIO

function carregarDicionario() {
    const lista = document.getElementById("lista-flores");

    if (!lista) return;

    lista.innerHTML = "";

    flores.forEach(flor => {
        lista.innerHTML += `
            <div class="card-flor" onclick="abrirDetalhes(${flor.id})">
                <img src="${flor.imagem}" alt="${flor.nome}">
                <h3>${flor.nome}</h3>
                <p>${flor.significado}</p>
            </div>
        `;
    });
}

function abrirDetalhes(id) {
    const flor = flores.find(f => f.id === id);

    if (!flor) return;

    document.getElementById("detalhe-imagem").src = flor.imagem;
    document.getElementById("detalhe-nome").textContent = flor.nome;
    document.getElementById("detalhe-significado").textContent = flor.significado;
    document.getElementById("detalhe-historia").textContent = flor.historia;
    document.getElementById("detalhe-combinacoes").textContent = flor.combinacoes;

    document.getElementById("modal-detalhes").style.display = "flex";
}

// CRIAÇÃO DE BUQUÊS

let slotSelecionado = null;

function carregarSelecao() {
    const lista = document.getElementById("lista-selecao");

    if (!lista) return;

    lista.innerHTML = "";

    flores.forEach(flor => {
        lista.innerHTML += `
            <div class="card-flor" onclick="selecionarFlor(${flor.id})">
                <img src="${flor.imagem}" alt="${flor.nome}">
                <h3>${flor.nome}</h3>
                <p>${flor.significado}</p>
            </div>
        `;
    });
}

function abrirSelecao(slot) {
    slotSelecionado = slot;
    document.getElementById("modal-selecao").style.display = "flex";
}

function selecionarFlor(id) {
    const flor = flores.find(f => f.id === id);

    if (!flor || slotSelecionado === null) return;

    const numero = slotSelecionado;

    document.getElementById("slot-" + numero).innerHTML = `
        <img src="${flor.imagem}" alt="${flor.nome}">
        <span>${flor.nome}</span>
    `;

    document.getElementById("flor" + numero).value = flor.nome;

    fecharModal("modal-selecao");
    slotSelecionado = null;
}

// Inicialização

document.addEventListener("DOMContentLoaded", function () {
    carregarDicionario();
    carregarSelecao();
});

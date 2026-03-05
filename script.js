const palavras = [
    { palavra: "curso técnico", dica: "Senai" },
    { palavra: "computador", dica: "máquina usada para programar" },
    { palavra: "abacaxi", dica: "tem coroa mas não é rei" },
    { palavra: "tempo", dica: "corre mas não tem pernas" }
];

let estado = {
    palavra: [],
    letrasCorretas: [],
    letrasErradas: [],
    tentativasRestantes: 6,
    status: "jogando"
};

function iniciarJogo() {

    let sorteada = palavras[Math.floor(Math.random() * palavras.length)];

    estado.palavra = sorteada.palavra.split("");
    estado.letrasCorretas = [];
    estado.letrasErradas = [];
    estado.tentativasRestantes = 6;
    estado.status = "jogando";

    document.getElementById("dica").textContent = "Dica: " + sorteada.dica;

    criarTeclado();

    atualizarTela();

}

function criarTeclado() {

    let letras = "abcdefghijklmnopqrstuvwxyz";
    let teclado = document.getElementById("teclado");

    teclado.innerHTML = "";

    for (let letra of letras) {

        let botao = document.createElement("button");

        botao.textContent = letra;

        botao.onclick = function () {
            verificarLetra(letra, botao);
        }

        teclado.appendChild(botao);

    }

}

function verificarLetra(letra, botao) {

    let encontrou = false;

    for (let l of estado.palavra) {

        if (l === letra) {
            encontrou = true;
        }

    }

    if (encontrou) {

        estado.letrasCorretas.push(letra);
        botao.classList.add("correta");

    } else {

        estado.letrasErradas.push(letra);
        estado.tentativasRestantes--;
        botao.classList.add("errada");

    }

    botao.disabled = true;

    verificarFim();

    atualizarTela();

}

function verificarFim() {

    let venceu = true;

    for (let letra of estado.palavra) {

        if (!estado.letrasCorretas.includes(letra)) {
            venceu = false;
        }

    }

    if (venceu) {
        estado.status = "venceu";
    }

    if (estado.tentativasRestantes === 0) {
        estado.status = "perdeu";
    }

}

function atualizarTela() {

    let palavraDiv = document.getElementById("palavra");

    palavraDiv.innerHTML = "";

    for (let letra of estado.palavra) {

        if (estado.letrasCorretas.includes(letra)) {
            palavraDiv.innerHTML += letra + " ";
        } else {
            palavraDiv.innerHTML += "_ ";
        }

    }

    mostrarForca();

    mostrarMensagem();

}

function mostrarForca() {

    let partes = document.querySelectorAll(".parte");

    for (let i = 0; i < estado.letrasErradas.length; i++) {

        partes[i].classList.add("mostrar");

    }

}

function mostrarMensagem() {

    let msg = document.getElementById("mensagem");

    if (estado.status === "venceu") {
        msg.textContent = "Você venceu!";
    }

    if (estado.status === "perdeu") {
        msg.textContent = "Você perdeu!";
    }
}
document.getElementById("cabeca").classList.add("mostrar")


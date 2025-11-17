const perguntas = [
    {
        pergunta: "Qual é o lema do escoteiro?",
        opcoes: ["Sempre Pronto", "Sempre Alerta", "Sempre Forte"],
        resposta: 1
    },
    {
        pergunta: "Qual destes NÃO é um ramo escoteiro?",
        opcoes: ["Lobinho", "Escoteiro", "Veterano"],
        resposta: 2
    },
    {
        pergunta: "O que simboliza a Flor-de-Lis?",
        opcoes: ["Vida longa", "Caminho certo", "Honra"],
        resposta: 1
    },
    {
        pergunta: "Quem fundou o escotismo?",
        opcoes: ["Robert Baden-Powell", "Ernest Thompson", "James Wilson"],
        resposta: 0
    },
    {
        pergunta: "Qual destes é um método escoteiro?",
        opcoes: ["Jogo ativo", "Sistema de patrulhas", "Aprendizado militar"],
        resposta: 1
    },
    {
        pergunta: "O que significa ser 'Sempre Alerta'?",
        opcoes: ["Estar pronto para agir", "Chegar cedo", "Ser rápido"],
        resposta: 0
    },
    {
        pergunta: "Qual destes itens faz parte do uniforme escoteiro?",
        opcoes: ["Lenço", "Boina", "Capacete"],
        resposta: 0
    },
    {
        pergunta: "O que normalmente acontece em um acampamento escoteiro?",
        opcoes: ["Guerra de água", "Atividades de campo, jogos e aprendizado", "Paintball"],
        resposta: 1
    },
    {
        pergunta: "Qual é o foco principal do escotismo?",
        opcoes: ["Competição", "Caridade", "Desenvolvimento do jovem"],
        resposta: 2
    },
    {
        pergunta: "Como os escoteiros aprendem?",
        opcoes: ["Somente pelo livro", "Aprender fazendo", "Provas teóricas"],
        resposta: 1
    }
];

let indice = 0;
let pontos = 0;

const perguntaEl = document.getElementById("pergunta");
const opcoesEl = document.getElementById("opcoes");
const resultadoEl = document.getElementById("resultado");
const proximoBtn = document.getElementById("proximo");

function carregarPergunta() {
    let p = perguntas[indice];
    perguntaEl.textContent = p.pergunta;

    opcoesEl.innerHTML = "";

    p.opcoes.forEach((opc, i) => {
        let div = document.createElement("div");
        div.textContent = opc;
        div.className = "opcao";
        div.onclick = () => selecionar(i);
        opcoesEl.appendChild(div);
    });
}

function selecionar(i) {
    let p = perguntas[indice];

    if (i === p.resposta) pontos++;

    proximoBtn.style.display = "block";

    document.querySelectorAll(".opcao").forEach((op, idx) => {
        op.style.borderColor = idx === p.resposta ? "green" : "red";
        op.style.pointerEvents = "none";
    });
}

function proximaPergunta() {
    indice++;

    if (indice >= perguntas.length) {
        finalizar();
        return;
    }

    proximoBtn.style.display = "none";
    carregarPergunta();
}

function finalizar() {
    document.getElementById("quiz-box").classList.add("hidden");
    resultadoEl.classList.remove("hidden");

    resultadoEl.innerHTML = `
        <h2>Resultado</h2>
        <p>Você acertou <strong>${pontos}</strong> de ${perguntas.length}</p>
    `;
}

proximoBtn.style.display = "none";
carregarPergunta();

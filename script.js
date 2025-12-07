const modal = document.getElementById("modal");
const fechar = document.getElementById("fecharModal");
const btMais1 = document.getElementById("btMais1");
const btMais2 = document.getElementById("btMais2");
const btMais3 = document.getElementById("btMais3");
const salvar = document.getElementById("salvar");
const dataInput = document.getElementById("dataTarefa");

const tituloInput = document.getElementById("tituloTarefa");
const descInput = document.getElementById("descTarefa");

const listaAfazer = document.getElementById("listaAfazer");
const listaProgresso = document.getElementById("listaProgresso");
const listaConcluido = document.getElementById("listaConcluido");

let prioridadeSelecionada = 0;

const botoesPrioridade = document.querySelectorAll(".prior");

let colunaAtual = null;

botoesPrioridade.forEach(btn => {
    btn.addEventListener("click", () => {
        prioridadeSelecionada = btn.classList[1]; 
    });
});

botoesPrioridade.forEach(btn => {
    btn.addEventListener("click", () => {
        botoesPrioridade.forEach(b => b.classList.remove("selecionado"));
        btn.classList.add("selecionado");

        prioridadeSelecionada = btn.id;
    });
});

btMais1.addEventListener("click", () => {
    colunaAtual = "afazer";
    modal.style.display = "flex";
});

btMais2.addEventListener("click", () => {
    colunaAtual = "progresso";
    modal.style.display = "flex";
});

btMais3.addEventListener("click", () => {
    colunaAtual = "concluido";
    modal.style.display = "flex";
});

fechar.addEventListener("click", () => {
    modal.style.display = "none";
});

window.addEventListener("click", (event) => {
    if (event.target === modal) {
        modal.style.display = "none";
    }
});

salvar.addEventListener("click", () => {

    if (!tituloInput.value.trim()) return alert("Digite um título!");

    const tarefa = {
        titulo: tituloInput.value,
        descricao: descInput.value,
        prioridade: prioridadeSelecionada,
        vencimento: dataInput.value     
    };

    let tarefas = JSON.parse(localStorage.getItem(colunaAtual)) || [];
    tarefas.push(tarefa);
    localStorage.setItem(colunaAtual, JSON.stringify(tarefas));

    adicionarNaTela(tarefa, colunaAtual);

    tituloInput.value = "";
    descInput.value = "";
    prioridadeSelecionada = 0;

    modal.style.display = "none";
});

dataInput.value = "";

function adicionarNaTela(t, coluna, index) {

    const div = document.createElement("div");
    div.classList.add("tarefa");

    if (t.prioridade === "p1") div.style.backgroundColor = "rgb(149, 238, 60)";
    else if (t.prioridade === "p2") div.style.backgroundColor = "yellow";
    else if (t.prioridade === "p3") div.style.backgroundColor = "rgb(230, 45, 70)";
    else div.style.backgroundColor = "white";
    div.setAttribute("data-index", index);
    div.setAttribute("data-coluna", coluna);

    let dataFormatada = t.vencimento
        ? new Date(t.vencimento + "T00:00").toLocaleDateString("pt-BR")
        : "Sem data";

    div.innerHTML = `
        <button class="excluir">X</button>
        <h3>${t.titulo}</h3>
        <p>${t.descricao}</p>
        <small>Vencimento: ${dataFormatada}</small>
    `;

    if (coluna === "afazer") listaAfazer.appendChild(div);
    if (coluna === "progresso") listaProgresso.appendChild(div);
    if (coluna === "concluido") listaConcluido.appendChild(div);
}

function carregarTarefas() {

    let afazer = JSON.parse(localStorage.getItem("afazer")) || [];
    afazer.forEach((t, i) => adicionarNaTela(t, "afazer", i));

    let progresso = JSON.parse(localStorage.getItem("progresso")) || [];
    progresso.forEach((t, i) => adicionarNaTela(t, "progresso", i));

    let concluido = JSON.parse(localStorage.getItem("concluido")) || [];
    concluido.forEach((t, i) => adicionarNaTela(t, "concluido", i));
}

function atualizarIndices(coluna) {
    let container;

    if (coluna === "afazer") container = listaAfazer;
    if (coluna === "progresso") container = listaProgresso;
    if (coluna === "concluido") container = listaConcluido;

    [...container.children].forEach((el, i) => {
        el.setAttribute("data-index", i);
    });
}


document.addEventListener("click", (event) => {

    if (!event.target.classList.contains("excluir")) return;

    const tarefaEl = event.target.parentElement;
    const index = Number(tarefaEl.getAttribute("data-index"));
    const coluna = tarefaEl.getAttribute("data-coluna");

    let tarefas = JSON.parse(localStorage.getItem(coluna)) || [];

    tarefas.splice(index, 1); 
    localStorage.setItem(coluna, JSON.stringify(tarefas));

    tarefaEl.remove();

    atualizarIndices(coluna);
});

carregarTarefas();




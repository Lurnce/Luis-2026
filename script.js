
const frutas = ["Maçã", "Banana", "Uva", "Morango", "Abacaxi", "Laranja", "Melancia", "Kiwi", "Cereja", "Jabuticaba", "Pessego", "Manga", "Abacate", "Melão", "Tomate"];

function inicializarFrutas() {
    const container = document.getElementById("lista-frutas");
    if (!container) return;
    
    container.innerHTML = "";

    frutas.forEach((fruta, index) => {
        const item = document.createElement("div");
        item.classList.add("fruta-item");
        item.innerText = fruta;
        item.setAttribute("data-index", index);
        item.addEventListener("click", () => destacarFruta(index));
        
        container.appendChild(item);
    });
}

function destacarFruta(index) {

    document.querySelectorAll(".fruta-item").forEach(el => el.classList.remove("ativo"));

    const itemClicado = document.querySelector(`[data-index='${index}']`);
    if (itemClicado) {
        itemClicado.classList.add("ativo");
        document.getElementById("fruta-selecionada").innerText = `Você selecionou: ${frutas[index]} (Índice [${index}])`;
        document.getElementById("resultado-dinamico").innerText = `Fruta encontrada com sucesso!`;
    }
}

function buscarNoArray() {
    const inputElement = document.getElementById("busca-fruta");
    if (!inputElement) return;

    const input = inputElement.value.toLowerCase().trim();
    const resultadoBox = document.getElementById("resultado-dinamico");

    const indexEncontrado = frutas.findIndex(fruta => 
        fruta.toLowerCase().includes(input)
    );

    if (indexEncontrado !== -1 && input !== "") {
        destacarFruta(indexEncontrado);
    
        const item = document.querySelector(`[data-index='${indexEncontrado}']`);
        if (item) {
            item.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
        resultadoBox.innerText = `Encontrado: ${frutas[indexEncontrado]} está no índice [${indexEncontrado}]!`;
    } else {
        document.querySelectorAll(".fruta-item").forEach(el => el.classList.remove("ativo"));
        document.getElementById("fruta-selecionada").innerText = "";
        resultadoBox.innerText = "❌ Fruta não encontrada ou termo inválido.";
    }
}

function selecionarCelula(linha, coluna, elemento) {

    document.querySelectorAll(".grade-matriz td").forEach(td => td.classList.remove("celula-ativa"));
    elemento.classList.add("celula-ativa");
    const valor = elemento.innerText;
    document.getElementById("resultado-matriz").innerText = `Célula Selecionada ➡️ Linha: [${linha}], Coluna: [${coluna}] | Valor armazenado: ${valor}`;
}

inicializarFrutas();
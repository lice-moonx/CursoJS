function adicionarItens() {
    let valor = document.getElementById("novoItem").value;
    if (valor.trim() !== "") {
        let li = document.createElement("li");
        li.innerText = valor;
        aplicarHover(li); // Aplica hover ao novo item
        document.getElementById("lista").appendChild(li);
        document.getElementById("novoItem").value = "";
    } else {
        alert("Digite um valor antes de adicionar");
    }
}

function removerUltimo() {
    let lista = document.getElementById("lista");
    if (lista.lastChild) {
        lista.removeChild(lista.lastChild);
    } else {
        alert("Lista vazia");
    }
}

function aplicarHover(li) {
    li.addEventListener("mouseover", function () {
        this.style.backgroundColor = "pink";
    });
    li.addEventListener("mouseout", function () {
        this.style.backgroundColor = "";
    });
}

document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("#lista li").forEach(aplicarHover);
});

alert()
function trocarTexto(){
    alert("deseja trocar?")
    document.getElementById("meuParagrafo").innerText = "Agora o texto  foi trocado"
}

const cores = {
    rosa: "pink"
    branco: "white" 
};

function mudarCor(){
    document.getElementById("fundo").style.backgroundColor = cores[indicecor];
    indicecor = (indicecor + 1) % cores.length;
}
buttoncolor.addEventListener("click", mudarCor)
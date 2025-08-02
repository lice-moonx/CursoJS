document.getElementById("P1").innerText = "personalizar sua página"
document.getElementById("P2").innerText = "Pereira 2"
document.getElementById("P3").innerText = "da 3"
document.getElementById("P4").innerText = "Silva 4"
document.getElementById("P5").innerText = "17 anos 5"
document.getElementById("P6").innerText = "to com fome 6"
document.getElementById("PP").innerText = "ola 00"

const buttoncolor = document.querySelector("button")
const cores = ["pink", "purple", "orange", "blue", "cyan"]
let indicecor = 0; 

function mudarCor(){
    document.getElementById("fundo").style.backgroundColor = cores[indicecor];
    indicecor = (indicecor + 1) % cores.length;
}
buttoncolor.addEventListener("click", mudarCor)

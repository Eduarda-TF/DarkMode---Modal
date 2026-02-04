function abrirModal() {
    document.getElementById("meuModal").style.display = "block";
    document.getElementById("titulo").innerText = titulo;
}

function fecharModal() {
    document.getElementById("meuModal").style.display = "none";
}

function dark() {
    document.body.classList.toggle("darkMode");
}
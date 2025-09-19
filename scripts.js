// pega o botão
let botao = document.querySelector("button");

// adiciona evento de clique
botao.addEventListener("click", () => {
  alert("This feature will be available soon!");
});


let bgCirculo = document.querySelector(".circulo");
let copo = document.querySelector(".imagem-copo"); // classe certa!

function changeColor(color, copoSrc) {
    bgCirculo.style.backgroundColor = color; // muda a cor
    copo.src = copoSrc;                      // troca a imagem do copo
}

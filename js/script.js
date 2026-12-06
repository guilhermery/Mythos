const botoes = document.querySelectorAll(".historia-btn")

botoes.forEach(botao => {
    botao.addEventListener("click", function() {
        const card = this.parentElement;
        const historia = card.querySelector(".historia");
        historia.classList.toggle("visivel");
    })
});
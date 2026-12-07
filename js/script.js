const botoes = document.querySelectorAll(".historia-btn");
const cards = document.querySelectorAll(".card");
const formulario = document.querySelector("#formulario");

botoes.forEach(botao => {
    /* Função que abre e fecha história de uma criatura pelo clique */
    botao.addEventListener("click", function() {
        const card = this.closest(".card");
        const historia = card.querySelector(".historia");
        historia.classList.toggle("visivel");
    });
});

cards.forEach(card => {
    /* Função que faz a animação do card ao clicar nele */
    card.addEventListener("click", function() {
        card.classList.toggle("animar");
    });
});

if (formulario) {
    /* Condicional para saber se no site possui o forms */
    formulario.addEventListener("reset", function(event) {
        /* Função que evita o navegador limpar os campos se o usuario clicar em cancelar */
        if (!confirm("Deseja limpar o formulário?")) {
            event.preventDefault();
        }
    });
    formulario.addEventListener("submit", function(event) {
        /* Função que evita limpar os campos quando o forms é enviado e faz todas as validações */
        event.preventDefault();

        const nome = document.querySelector("#nome");
        const email = document.querySelector("#email");
        const descricao = document.querySelector("#descricao");

        nome.value = nome.value.trim();
        email.value = email.value.trim();
        descricao.value = descricao.value.trim();

        let valido = true;

        if (nome.value.length < 3) {
            document.querySelector("#erro-nome").textContent = "Digite pelo menos 3 caracteres.";
            nome.classList.add("campo-invalido");
            valido = false;
        } else {
            document.querySelector("#erro-nome").textContent = "";
            nome.classList.remove("campo-invalido");
        }

        if (email.value !== "" && !email.value.includes("@")) {
            document.querySelector("#erro-email").textContent = "Digite um e-mail válido.";
            email.classList.add("campo-invalido");
            valido = false;
        } else {
            document.querySelector("#erro-email").textContent = "";
            email.classList.remove("campo-invalido");
        }

        if (descricao.value.length < 10) {
            document.querySelector("#erro-descricao").textContent = "Digite pelo menos 10 caracteres.";
            descricao.classList.add("campo-invalido");
            valido = false;
        } else {
            document.querySelector("#erro-descricao").textContent = "";
            descricao.classList.remove("campo-invalido");
        }

        if (valido) {
            document.querySelector("#mensagem-sucesso").textContent = "Formulário validado com sucesso!";
        }
    });
}
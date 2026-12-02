
console.log("Bella Moda funcionando!");

// Número de WhatsApp da loja
// Substitua pelo número real quando houver um cliente.
const telefone = "5531999999999";

// Função para comprar um produto
function comprarProduto(nome, preco) {

    const mensagem =
        `Olá! Tenho interesse no produto ${nome}, no valor de R$ ${preco}. Gostaria de mais informações!`;

    const link =
        `https://wa.me/${telefone}?text=${encodeURIComponent(mensagem)}`;

    window.open(link, "_blank");
}

// FORMULÁRIO DE CONTATO

const formulario = document.getElementById("formContato");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const mensagem = document.getElementById("mensagem").value;

    const texto = `Olá! Meu nome é ${nome}.
Meu e-mail: ${email}.
Mensagem: ${mensagem}`;

    const telefone = "5531999999999";

    const link = `https://wa.me/${telefone}?text=${encodeURIComponent(texto)}`;

    window.open(link, "_blank");

});

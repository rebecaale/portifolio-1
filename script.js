// Espera a página carregar todinha pra começar!
document.addEventListener('DOMContentLoaded', function () {

    // Botão mágico de acessibilidade (pra deixar o site mais fácil de ler)
    const botaoMagico = document.getElementById('botao-acessibilidade');
    const caixaMagica = document.getElementById('opcoes-acessibilidade');

    // Quando a criança clicar no botão mágico...
    botaoMagico.addEventListener('click', function () {
        // Gira o botão (só pra ficar divertido!)
        botaoMagico.classList.toggle('rotacao-botao');
        // Mostra ou esconde a caixinha de opções
        caixaMagica.classList.toggle('apresenta-lista');
    });

    // Botões para aumentar e diminuir a letra
    const botaoAumentar = document.getElementById('aumentar-fonte');
    const botaoDiminuir = document.getElementById('diminuir-fonte');

    let tamanhoFonte = 1; // Começamos com o tamanho normal

    // Quando clicar no botão "A +"
    botaoAumentar.addEventListener('click', function () {
        tamanhoFonte += 0.1; // Aumenta um pouquinho
        document.body.style.fontSize = `${tamanhoFonte}rem`; // Aplica no corpo inteiro
    });

    // Quando clicar no botão "A -"
    botaoDiminuir.addEventListener('click', function () {
        tamanhoFonte -= 0.1; // Diminui um pouquinho
        document.body.style.fontSize = `${tamanhoFonte}rem`;
    });
});

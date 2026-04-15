// 1. Variáveis globais
let numeroSecreto;
let limiteMaximo;
let tentativasRestantes;
let score = 100;
let historico = [];

// Seletores do DOM
const inputChute = document.getElementById('userGuess');
const feedback = document.getElementById('feedback');
const btnChutar = document.getElementById('guessBtn');
const displayScore = document.getElementById('score');
const displayHistorico = document.getElementById('historicoTexto');
const selecaoDif = document.getElementById('Selecao-dif');

// 2. Função para Iniciar/Configurar o Jogo

selecaoDif.addEventListener('change', iniciarNovoJogo => {
    iniciarNovoJogo() 

    const dificuldade = selecaoDif.value;

    if (dificuldade === 'Choose...') {
        alert('Por favor, escolha uma dificuldade');
        return;
    }

    // Desafio: Switch Case para definir níveis
    switch (dificuldade) {
        case "1": // Fácil
            limiteMaximo = 50;
            tentativasRestantes = 8;
            break;
        case "2": // Médio
            limiteMaximo = 100;
            tentativasRestantes = 5;
            break;
        case "3": // Difícil
            limiteMaximo = 200;
            tentativasRestantes = 3;
            break;
        case "4": // Impossível
            limiteMaximo = 1000;
            tentativasRestantes = 1;
            break;
    }

    // Reset de estado
    numeroSecreto = Math.floor(Math.random() * limiteMaximo) + 1;
    score = 100;
    historico = [];
    
    // Reset da tela
    btnChutar.disabled = false;
    displayScore.innerText = score;
    displayHistorico.innerText = "";
    feedback.innerText = `Jogo iniciado! Tente um número de 1 a ${limiteMaximo}`;
    feedback.style.color = "black";
    inputChute.value = "";
    console.log("Número secreto: " + numeroSecreto); // Para seu teste
})


// 3. Lógica do Chute
function verificarChute() {
    const chute = Number(inputChute.value);

    // Validação
    if (!chute || chute < 1 || chute > limiteMaximo) {
        feedback.innerText = `Digite um número entre 1 e ${limiteMaximo}!`;
        return;
    }

    tentativasRestantes--;
    historico.push(chute);
    
    // Atualiza Histórico na tela
    displayHistorico.innerText = "Histórico de tentativas: " + historico.join(", ");

    if (chute === numeroSecreto) {
        feedback.innerText = "🎉 Parabéns! Você acertou!";
        feedback.style.color = "green";
        finalizarJogo();
    } else if (tentativasRestantes === 0) {
        feedback.innerText = `Game Over! O número era ${numeroSecreto}.`;
        feedback.style.color = "red";
        score = 0;
        displayScore.innerText = score;
        finalizarJogo();
    } else {
        // Errou, mas tem tentativas
        score -= 10; // Perde pontos a cada erro
        displayScore.innerText = score;
        feedback.style.color = "orange";
        feedback.innerText = chute > numeroSecreto ? 
            `Muito alto! Restam ${tentativasRestantes} tentativas.` : 
            `Muito baixo! Restam ${tentativasRestantes} tentativas.`;
    }

    inputChute.value = "";
    inputChute.focus();
}

//mostra as tentativas anteriores



function finalizarJogo() {
    btnChutar.disabled = true;
}

// Desafio 2: Função de Reiniciar
function reiniciarJogo() {
    // Apenas chama a função de iniciar novamente
    iniciarNovoJogo();
}

// 4. Eventos
btnChutar.addEventListener('click', verificarChute);

// Ouvinte para mudar o jogo automaticamente ao trocar o select

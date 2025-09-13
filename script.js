document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('verificarBtn').addEventListener('click', verificarImparOuPar);
});

function verificarImparOuPar() {
    const input = document.getElementById('numero');
    const resultado = document.getElementById('resultado');
    const numero = parseInt(input.value, 10);

    if (isNaN(numero)) {
        resultado.textContent = 'Por favor, digite um número válido.';
        return;
    }

    if (numero % 2 === 0) {
        resultado.textContent = `O número ${numero} é Par.`;
    } else {
        resultado.textContent = `O número ${numero} é Ímpar.`;
    }
}
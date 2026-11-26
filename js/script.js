// ===============================
// Calculadora de Parcelas
// ===============================

// Capturando os elementos HTML
const formulario = document.getElementById("formulario");
const campoValor = document.getElementById("valor");
const campoParcelas = document.getElementById("parcelas");
const resultado = document.getElementById("resultado");

// Taxas de juros (%) por quantidade de parcelas.
// Para adicionar uma nova opção, basta incluir aqui
// (e também no <select> e na tabela do HTML).
const taxasDeJuros = {
    1: 0,
    2: 3,
    4: 7
};

const MENSAGEM_INICIAL = "<p>Preencha os campos para visualizar o resultado.</p>";

// Formatador de moeda criado uma única vez
const formatador = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
});

// Recebe um valor em centavos e devolve o texto em reais
function formatarCentavos(centavos) {
    return formatador.format(centavos / 100);
}

// Exibe uma mensagem de erro simples
function mostrarErro(mensagem) {
    resultado.textContent = mensagem;
}

// Função principal
function calcularCompra(event) {

    // Impede o recarregamento da página
    event.preventDefault();

    // Capturando os valores digitados
    const valor = Number(campoValor.value);
    const parcelas = Number(campoParcelas.value);

    // Validando o valor da compra
    if (!Number.isFinite(valor) || valor <= 0) {
        mostrarErro("Digite um valor válido para a compra.");
        return;
    }

    // Buscando a taxa de juros da quantidade escolhida
    const juros = taxasDeJuros[parcelas];

    if (juros === undefined) {
        mostrarErro("Selecione uma quantidade de parcelas válida.");
        return;
    }

    // Trabalhando em centavos (números inteiros) para evitar
    // erros de ponto flutuante em valores monetários
    const valorCentavos = Math.round(valor * 100);
    const jurosCentavos = Math.round(valorCentavos * juros / 100);
    const totalCentavos = valorCentavos + jurosCentavos;

    // Divisão das parcelas: a última absorve a diferença do arredondamento,
    // assim a soma das parcelas é sempre igual ao total
    const parcelaBase = Math.floor(totalCentavos / parcelas);
    const ultimaParcela = totalCentavos - parcelaBase * (parcelas - 1);

    // Texto das parcelas
    let textoParcelas;

    if (ultimaParcela === parcelaBase) {
        textoParcelas = `${parcelas}x de ${formatarCentavos(parcelaBase)}`;
    } else {
        textoParcelas =
            `${parcelas - 1}x de ${formatarCentavos(parcelaBase)} ` +
            `+ última de ${formatarCentavos(ultimaParcela)}`;
    }

    // Exibindo o resultado na tela
    // (innerHTML é seguro aqui: só entram números calculados pelo código)
    resultado.innerHTML = `
        <p>Valor original: <strong>${formatarCentavos(valorCentavos)}</strong></p>
        <p>Taxa de juros: <strong>${juros}%</strong></p>
        <p>Valor dos juros: <strong>${formatarCentavos(jurosCentavos)}</strong></p>
        <p>Valor total: <strong class="destaque">${formatarCentavos(totalCentavos)}</strong></p>
        <p>Quantidade de parcelas: <strong>${parcelas}x</strong></p>
        <p>Valor das parcelas: <strong class="destaque">${textoParcelas}</strong></p>
    `;
}

// Evento de envio do formulário
formulario.addEventListener("submit", calcularCompra);

// Evento para limpar o resultado
formulario.addEventListener("reset", () => {
    resultado.innerHTML = MENSAGEM_INICIAL;
});

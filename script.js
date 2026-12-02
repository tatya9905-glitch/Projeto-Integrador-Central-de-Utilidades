
function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function solicitarNumero(mensagem) {
    let entrada = prompt(mensagem);

    if (entrada === null) {
        return null;
    }

    let valor = Number(entrada.trim().replace(",", "."));

    if (entrada.trim() === "" || !Number.isFinite(valor)) {
        alert("Digite um valor válido!");
        return NaN;
    }

    return valor;
}

// 1 - CALCULADORA DE DESCONTOS

function calcularDesconto(preco, desconto) {
    let economia = preco * desconto / 100;
    let valorFinal = preco - economia;

    return {
        economia: economia,
        valorFinal: valorFinal
    };
}

function iniciarDesconto() {
    let preco = solicitarNumero("Digite o preço do produto:");

    if (preco === null || Number.isNaN(preco)) return;

    if (preco < 0) {
        alert("O preço não pode ser negativo!");
        return;
    }

    let desconto = solicitarNumero("Digite o percentual de desconto:");

    if (desconto === null || Number.isNaN(desconto)) return;

    if (desconto < 0 || desconto > 100) {
        alert("O desconto deve estar entre 0 e 100%!");
        return;
    }

    let resultado = calcularDesconto(preco, desconto);

    alert(
        "CALCULADORA DE DESCONTOS\n\n" +
        "Preço original: " + formatarMoeda(preco) +
        "\nDesconto: " + desconto.toFixed(2) + "%" +
        "\nValor economizado: " + formatarMoeda(resultado.economia) +
        "\nPreço final: " + formatarMoeda(resultado.valorFinal)
    );
}

// 2 - CALCULADORA DE PARCELAS

function calcularParcela(total, quantidade) {
    return total / quantidade;
}

function iniciarParcelas() {
    let total = solicitarNumero("Digite o valor total da compra:");

    if (total === null || Number.isNaN(total)) return;

    if (total <= 0) {
        alert("O valor deve ser maior que zero!");
        return;
    }

    let quantidade = solicitarNumero("Digite a quantidade de parcelas:");

    if (quantidade === null || Number.isNaN(quantidade)) return;

    if (!Number.isInteger(quantidade) || quantidade <= 0) {
        alert("Quantidade de parcelas inválida!");
        return;
    }

    let parcela = calcularParcela(total, quantidade);

    alert(
        "CALCULADORA DE PARCELAS\n\n" +
        "Valor total: " + formatarMoeda(total) +
        "\nQuantidade de parcelas: " + quantidade +
        "\nValor de cada parcela: " + formatarMoeda(parcela)
    );
}

// 3 - SIMULADOR DE INVESTIMENTOS

function simularInvestimento(inicial, aporte, taxa, meses) {
    let saldo = inicial;
    let totalInvestido = inicial;

    for (let mes = 1; mes <= meses; mes++) {
        saldo = saldo + (saldo * taxa / 100);
        saldo = saldo + aporte;
        totalInvestido = totalInvestido + aporte;
    }

    return {
        saldoFinal: saldo,
        totalInvestido: totalInvestido,
        rendimento: saldo - totalInvestido
    };
}

function iniciarInvestimento() {
    let inicial = solicitarNumero("Digite o valor inicial do investimento:");

    if (inicial === null || Number.isNaN(inicial)) return;

    if (inicial < 0) {
        alert("O valor inicial não pode ser negativo!");
        return;
    }

    let aporte = solicitarNumero("Digite o valor do aporte mensal:");

    if (aporte === null || Number.isNaN(aporte)) return;

    if (aporte < 0) {
        alert("O aporte não pode ser negativo!");
        return;
    }

    let taxa = solicitarNumero("Digite a taxa de rendimento mensal (%):");

    if (taxa === null || Number.isNaN(taxa)) return;

    if (taxa < 0) {
        alert("A taxa não pode ser negativa!");
        return;
    }

    let meses = solicitarNumero("Digite o período em meses:");

    if (meses === null || Number.isNaN(meses)) return;

    if (!Number.isInteger(meses) || meses <= 0) {
        alert("Informe um período válido!");
        return;
    }

    let resultado = simularInvestimento(inicial, aporte, taxa, meses);

    alert(
        "SIMULADOR DE INVESTIMENTOS\n\n" +
        "Saldo final: " + formatarMoeda(resultado.saldoFinal) +
        "\nTotal investido: " + formatarMoeda(resultado.totalInvestido) +
        "\nRendimento obtido: " + formatarMoeda(resultado.rendimento)
    );
}

// 4 - DIVISOR DE DESPESAS

function dividirDespesas(total, pessoas) {
    return total / pessoas;
}

function iniciarDespesas() {
    let total = 0;
    let despesa;
    let quantidade = 0;

    do {
        despesa = solicitarNumero(
            "Digite o valor da despesa.\nDigite 0 para finalizar."
        );

        if (despesa === null || Number.isNaN(despesa)) return;

        if (despesa < 0) {
            alert("A despesa não pode ser negativa!");
        } else if (despesa > 0) {
            total = total + despesa;
            quantidade++;
        }

    } while (despesa !== 0);

    if (quantidade === 0) {
        alert("Nenhuma despesa foi informada!");
        return;
    }

    let pessoas = solicitarNumero("Digite a quantidade de pessoas:");

    if (pessoas === null || Number.isNaN(pessoas)) return;

    if (!Number.isInteger(pessoas) || pessoas <= 0) {
        alert("Informe uma quantidade válida de pessoas!");
        return;
    }

    let valorPessoa = dividirDespesas(total, pessoas);

    alert(
        "DIVISOR DE DESPESAS\n\n" +
        "Quantidade de despesas: " + quantidade +
        "\nTotal das despesas: " + formatarMoeda(total) +
        "\nQuantidade de pessoas: " + pessoas +
        "\nValor para cada pessoa: " + formatarMoeda(valorPessoa)
    );
}

// MENU DE FERRAMENTAS

function executarFerramenta(opcao) {
    switch (opcao) {
        case 1:
            iniciarDesconto();
            break;

        case 2:
            iniciarParcelas();
            break;

        case 3:
            iniciarInvestimento();
            break;

        case 4:
            iniciarDespesas();
            break;

        default:
            alert("Opção inválida!");
    }
}

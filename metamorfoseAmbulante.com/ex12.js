class Pagamento {
    constructor(valor) {
        if (this.constructor === Pagamento) {
            throw new Error("Não é possível instanciar a classe abstrata do Pagamento.");
        }

        this.valor = valor;
    }

    processar() {
        throw new Error("O método processar() deve ser implementado.");
    }
}

class CartaoCredito extends Pagamento {
    constructor(valor, parcelamento) {
        super(valor);
        this.parcelamento = parcelamento;
    }

    processar() {
        console.log(
 `Pagamento de R$ ${this.valor} no Cartão de Crédito em ${this.parcelamento}.`
        );
    }
}

class Pix extends Pagamento {
    constructor(valor, chavePix) {
        super(valor);
        this.chavePix = chavePix;
    }

    processar() {
        console.log(
            `Pagamento de R$ ${this.valor} via PIX para a chave ${this.chavePix}.`
        );
    }
}

class Boleto extends Pagamento {
    constructor(valor, codigoDeBarras) {
        super(valor);
        this.codigoDeBarras = codigoDeBarras;
    }

    processar() {
        console.log(
           `Pagamento de R$ ${this.valor} via Boleto. Código: ${this.codigoDeBarras}`
        );
    }
}

function processarTodos(pagamentos) {
    pagamentos.forEach(pagamento => pagamento.processar());
}


const p1 = new CartaoCredito(500, 5);
const p2 = new Pix(150, "luiz@email.com");
const p3 = new Boleto(300, "12345678901234567890");

const pagamentos = [p1, p2, p3];

processarTodos(pagamentos);
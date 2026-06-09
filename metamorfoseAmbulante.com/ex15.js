class Conta {
    #saldo;

    constructor(titular, saldoInicial) {
        this.titular = titular;
        this.#saldo = saldoInicial;
    }
    depositar(valor) {
    if (valor > 0) {
            this.#saldo += valor;
    }
    }
    sacar(valor) {
    if (
            valor > 0 &&
            valor <= this.#saldo
        ) {
            this.#saldo -= valor;
    }
    }

    consultarSaldo() {
    return this.#saldo;
    }
}

    const conta = new Conta(
    "Josepp",
    167.00,
);
conta.depositar(500);
conta.sacar(250);
console.log(
conta.consultarSaldo()
);
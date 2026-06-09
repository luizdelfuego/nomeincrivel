class ContaBancaria {
constructor(titular, saldo, numeroConta) {
this.titular = titular;
this.saldo = saldo;
this.numeroConta = numeroConta;
    }
depositar(valor) {
if (valor > 0) {
this.saldo += valor;
console.log("Depósito realizado com sucesso.");
        }
 }

sacar(valor) {
        if (valor <= this.saldo) {
            this.saldo -= valor;
            console.log("Saque realizado.");
        }
    }

exibirSaldo() {
console.log(`Saldo atual: R$ ${this.saldo}`);
    }
}


class Veiculo {
    constructor(marca, modelo, velocidade) {
        this.marca = marca;
        this.modelo = modelo;
        this.velocidade = velocidade;
    }

    acelerar(valor) {
        this.velocidade += valor;
        return this.velocidade;
    }

    frear(valor) {
        this.velocidade -= valor;
        return this.velocidade;
    }
}

class Carro extends Veiculo {
constructor(marca, modelo, velocidade, combustivel, tanque) {
super(marca, modelo, velocidade);
this.combustivel = combustivel;
this.tanque = tanque;
    }

acelerar(consumo, valor) {
this.tanque -= consumo;
return super.acelerar(valor);
    }
}

class CarroNovo extends Veiculo {
constructor(marca, modelo, velocidade, gasoline) {
super(marca, modelo, velocidade);
this.gasoline = gasoline;
    }

        acelerar(consumo, valor) {
        this.gasoline -= consumo;
        return super.acelerar(valor);
    }
}

const veiculo = new Veiculo(
    "Fusca",
    "Fusca alguma coisa",
    0
);

const carro = new Carro(
    "Gol",
    "Gol quadrado",
    0,
    "Gasolina",
    70
);

const carroNovo = new CarroNovo(
    "Fiat",
    "Fiat uno",
    0,
    120
);

console.log(veiculo.acelerar(80));
console.log(veiculo.frear(20));

console.log(carro.acelerar(5, 70));
console.log(carro.frear(40));

console.log(eletrico.acelerar(20, 150));
console.log(eletrico.frear(50));
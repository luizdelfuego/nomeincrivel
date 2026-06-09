class Funcionario {
    constructor(nome, salario, cargo) {
        this.nome = nome;
        this.salario = salario;
        this.cargo = cargo;
    }
}

class gerente extends Funcionario {
    constructor(nome, salario, bonus) {
        super(nome, salario, "gerente");
        this.bonus = bonus;
        this.equipe = [];
    }

    adicionarMembro(nomeFuncionario) {
        this.equipe.push(nomeFuncionario);
    }

    calcularSalarioTotal() {
        return this.salario + this.bonus;
    }
}

const funcionario = new Funcionario(
    "Saulo",
    1200,
    "estagiário"
);

const gerente = new Supervisor(
    "Luiz",
    10.000,
    1200
);

supervisor.adicionarMembro("Helder");
supervisor.adicionarMembro("Kurt Cobain");

console.log(funcionario);
console.log(supervisor.calcularSalarioTotal());
console.log(supervisor.equipe);
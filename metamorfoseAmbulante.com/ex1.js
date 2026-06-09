class Pessoa {
    constructor(nome, idade, email) {
  this.nome = nome;
    this.idade = idade;
      this.email = email;
}

    fazerAniversario() {
        this.idade++;
}

    apresentar() {
        console.log(`eae, eu sou ${this.nome}, eu tenho ${this.idade} de ano de idade, aqui meu email: ${this.email}`);
}
}
const pessoa = new Pessoa(
    "Rita lee", 20,"ritalee1010@gmail.com",
);
pessoa.fazerAniversario();
pessoa.apresentar();
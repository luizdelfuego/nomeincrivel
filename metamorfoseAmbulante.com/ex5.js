class Usuario {

    constructor(nome, senha) {
        this.nome = nome;
        this.senha = senha;
    }

    autenticar(senha) {
        return senha === this.#senha;
    }

    alterarSenha(senhaAtual, novaSenha) {
        if (senhaAtual === this.#senha) {
            this.senha = novaSenha;
            return true;
        }

        return false;
    }
}

const user = new Usuario("Luizao", "2010");

console.log(user.autenticar("2010"));
console.log(user.autenticar("0000"));

console.log(user.alterarSenha("2010", "abcd"));
console.log(user.autenticar("abcd"));
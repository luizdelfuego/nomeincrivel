class Produto {
    constructor(nome, preco, estoque) {
        this.nome = nome;
        this.preco = preco;
        this.estoque = estoque;
}
vender(quantidade) {
        if (quantidade <= this.estoque) {
            this.estoque -= quantidade;
}
}
mostrarDados() {
   console.log(
     `${this.nome} | Preço: R$${this.preco} | Estoque: ${this.estoque}`
);
}
}
const produto = new Produto("Vibrador", 67.90, 42);
produto.vender(1);
produto.mostrarDados();
//esqueci de fazer esse no exe. anterior, loll//
class Pilha {
#elementos;
 constructor() {
        this.#elementos = [];
    }

    adicionar(item) {
        this.#elementos.push(item);
    }

    remover() {
        return this.#elementos.pop();
    }

    vazia() {
        return this.#elementos.length === 0;
    }

    ultimoItem() {
        return this.#elementos[this.#elementos.length - 1];
    }

    get quantidade() {
        return this.#elementos.length;
    }
}

const pilha = new Pilha();

console.log(pilha.vazia());

pilha.adicionar("caderno");
pilha.adicionar("livros");

console.log(pilha.ultimoItem());
console.log(pilha.quantidade);

pilha.remover();

console.log(pilha.ultimoItem());
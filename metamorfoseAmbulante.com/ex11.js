class Livro {
    constructor(titulo, autor) {
        this.titulo = titulo;
        this.autor = autor;
    }

    toString() {
        return `Livro: ${this.titulo} - Autor: ${this.autor}`;
    }
}

class Filme {
    constructor(titulo, diretor) {
        this.titulo = titulo;
        this.diretor = diretor;
    }

    toString() {
        return `Filme: ${this.titulo} - Diretor: ${this.diretor}`;
    }
}

class Musica {
    constructor(titulo, artista) {
        this.titulo = titulo;
        this.artista = artista;
    }

    toString() {
        return `Música: ${this.titulo} - Artista: ${this.artista}`;
    }
}

const midias = [
new Livro("Saboroso Cadaver", "Agustina Bazterrica"),
new Filme("Scream", "Kevin Williamson"),
new Musica("Yo no creo Pero", "Rita Lee")
];

// Polimorfismo
midias.forEach(item => {
console.log(item.toString());
});
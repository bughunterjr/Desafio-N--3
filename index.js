// Classe genérica de Herói
class Heroi {
  constructor(nome, idade, tipo) {
    this.nome = nome;
    this.idade = idade;
    this.tipo = tipo;
  }

  atacar() {
    let ataque = "";

    // Estrutura de decisão para escolher o ataque de acordo com o tipo
    if (this.tipo === "mago") {
      ataque = "magia";
    } else if (this.tipo === "guerreiro") {
      ataque = "espada";
    } else if (this.tipo === "monge") {
      ataque = "artes marciais";
    } else if (this.tipo === "ninja") {
      ataque = "shuriken";
    } else {
      ataque = "um ataque indefinido";
    }

    // Exibindo a mensagem final
    console.log(`O ${this.tipo} atacou usando ${ataque}`);
  }
}

// Criando alguns heróis para testar
let heroi1 = new Heroi("Arthus", 30, "guerreiro");
let heroi2 = new Heroi("Merlin", 150, "mago");
let heroi3 = new Heroi("Lee", 25, "monge");
let heroi4 = new Heroi("Kenshin", 20, "ninja");

// Chamando o método atacar para cada herói
heroi1.atacar(); // O guerreiro atacou usando espada
heroi2.atacar(); // O mago atacou usando magia
heroi3.atacar(); // O monge atacou usando artes marciais
heroi4.atacar(); // O ninja atacou usando shuriken

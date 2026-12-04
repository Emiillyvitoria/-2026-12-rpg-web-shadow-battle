
import { Guerreiro } from "./Guerreiro";
import { Goblin } from "./Goblin";

export class Batalha {
  jogador: Guerreiro;
  inimigo: Goblin;
  terminou: boolean = false;
  resultado: string = "";

  constructor() {
    this.jogador = new Guerreiro();
    this.inimigo = new Goblin();
  }

  turnoJogador(acao: string): string {
    
    if (this.terminou) return "A batalha terminou!";

    let dano = 0;
    let mensagem = "";

   if (acao === "atacar") {
  dano = this.jogador.executarAcao("atacar", this.inimigo);
  mensagem = `Você causou ${dano} de dano!`;
}

else if (acao === "magia") {
  dano = this.jogador.executarAcao("magia", this.inimigo);
  mensagem = `Você lançou magia e causou ${dano} de dano!`;
}

else if (acao === "curar") {
  const cura = this.jogador.executarAcao("curar", this.jogador);
  mensagem = `Você recuperou ${cura} de vida!`;
}

    if (!this.inimigo.estaVivo()) {
      this.terminou = true;
      this.resultado = "VITÓRIA!";
      return mensagem + " O Goblin foi derrotado!";
    }

    const danoInimigo = this.inimigo.agir(this.jogador);

    mensagem += ` O Goblin atacou e causou ${danoInimigo} de dano!`;

    if (!this.jogador.estaVivo()) {
      this.terminou = true;
      this.resultado = "DERROTA!";
      mensagem += " Você foi derrotado!";
    }

    return mensagem;
  }
}

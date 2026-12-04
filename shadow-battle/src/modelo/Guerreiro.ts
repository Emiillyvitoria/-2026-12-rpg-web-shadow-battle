
import { Personagem } from "./Personagem";
import type { Acao } from "./contratos/Acao";

class Ataque implements Acao {
  nome = "atacar";

  executar(alvo: Personagem): number {
    return alvo.receberDano(25);
  }
}

class Magia implements Acao {
  nome = "magia";

  executar(alvo: Personagem): number {
    return alvo.receberDano(40);
  }
}

class Cura implements Acao {
  nome = "curar";

  executar(alvo: Personagem): number {
    return alvo.curar(30);
  }
}

export class Guerreiro extends Personagem {
  constructor() {
    super("Guerreiro", 120, 25, 5);

    this.adicionarAcao(new Ataque());
    this.adicionarAcao(new Magia());
    this.adicionarAcao(new Cura());
  }

  agir(alvo: Personagem): number {
    return alvo.receberDano(this.ataque);
  }

  usarMagia(alvo: Personagem): number {
    return this.executarAcao("magia", alvo);
  }
}

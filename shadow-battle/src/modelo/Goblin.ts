
import { Personagem } from "./Personagem";

export class Goblin extends Personagem {
  constructor() {
    super("Goblin", 100, 18, 3);
  }

  agir(alvo: Personagem): number {
    return alvo.receberDano(this.ataque);
  }
}

import type { Personagem } from "../Personagem";

export interface Acao {
  nome: string;
  executar(alvo: Personagem): number;
}
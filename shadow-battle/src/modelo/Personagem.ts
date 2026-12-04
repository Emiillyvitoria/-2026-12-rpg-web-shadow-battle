import type { Acao } from "./contratos/Acao";
export abstract class Personagem {
  protected vida: number;
  protected vidaMaxima: number;
  protected ataque: number;
  protected defesa: number;
  public nome: string;
  protected acoes: Acao[] = [];

adicionarAcao(acao: Acao): void {
  this.acoes.push(acao);
}

executarAcao(nome: string, alvo: Personagem): number {
  const acao = this.acoes.find(a => a.nome === nome);

  if (!acao) return 0;

  return acao.executar(alvo);
}
  constructor(
    nome: string,
    vida: number,
    ataque: number,
    defesa: number
  ) {
    this.nome = nome;
    this.vida = vida;
    this.vidaMaxima = vida;
    this.ataque = ataque;
    this.defesa = defesa;
  }

  getVida(): number {
    return this.vida;
  }

  getVidaMaxima(): number {
    return this.vidaMaxima;
  }

  estaVivo(): boolean {
    return this.vida > 0;
  }

  receberDano(dano: number): number {
    const danoFinal = Math.max(1, dano - this.defesa);
    this.vida = Math.max(0, this.vida - danoFinal);
    return danoFinal;
  }

  curar(valor: number): number {
    const curaReal = Math.min(valor, this.vidaMaxima - this.vida);
    this.vida += curaReal;
    return curaReal;
  }

  abstract agir(alvo: Personagem): number;
}
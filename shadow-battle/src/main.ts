
import { Batalha } from "./modelo/Batalha";
import "./style.css";

const batalha = new Batalha();

const app = document.querySelector<HTMLDivElement>("#app")!;

function mostrarDano(personagem: HTMLElement, dano: number) {
  personagem.classList.add("shake");

  const numero = document.createElement("span");
  numero.className = "damage-number";
  numero.textContent = `-${dano}`;

  personagem.appendChild(numero);

  setTimeout(() => {
    numero.remove();
    personagem.classList.remove("shake");
  }, 1000);
}

function desenhar() {
  app.innerHTML = `
    <main class="game">
      <h1>⚔️ SHADOW BATTLE</h1>
      <p class="subtitle">Uma batalha pela sobrevivência</p>

      <section class="arena">
        <div class="character">
          <h2>🛡️ ${batalha.jogador.nome}</h2>

          <div class="health">
            <div class="health-fill" style="width: ${
              (batalha.jogador.getVida() /
                batalha.jogador.getVidaMaxima()) *
              100
            }%"></div>
          </div>

          <p>HP: ${batalha.jogador.getVida()} / ${batalha.jogador.getVidaMaxima()}</p>

          <div class="avatar">
            <img src="/src/imagens/guerreiro.png" alt="Herói">
          </div>
        </div>

        <div class="versus">VS</div>

        <div class="character">
          <h2>👹 ${batalha.inimigo.nome}</h2>

          <div class="health enemy">
            <div class="health-fill" style="width: ${
              (batalha.inimigo.getVida() /
                batalha.inimigo.getVidaMaxima()) *
              100
            }%"></div>
          </div>

          <p>HP: ${batalha.inimigo.getVida()} / ${batalha.inimigo.getVidaMaxima()}</p>

          <div class="avatar">
            <img src="/src/imagens/goblin.png" alt="Vilão">
          </div>
        </div>
      </section>

      <section class="actions">
        <h2>Escolha sua ação</h2>

        <button data-acao="atacar">⚔️ Atacar</button>
        <button data-acao="magia">🔥 Magia</button>
        <button data-acao="curar">💚 Curar</button>
      </section>

      <div class="message" id="message">
        A batalha começou! Escolha seu ataque.
      </div>

      ${
        batalha.terminou
          ? `
            <div class="result">
              <h2>${batalha.resultado}</h2>
              <button id="restart">Jogar novamente</button>
            </div>
          `
          : ""
      }
    </main>
  `;

  app.querySelectorAll<HTMLButtonElement>("[data-acao]").forEach((botao) => {
    botao.addEventListener("click", () => {
      const vidaJogadorAntes = batalha.jogador.getVida();
      const vidaInimigoAntes = batalha.inimigo.getVida();

      const acao = botao.dataset.acao!;
      const mensagem = batalha.turnoJogador(acao);

      const danoJogador =
        vidaJogadorAntes - batalha.jogador.getVida();

      const danoInimigo =
        vidaInimigoAntes - batalha.inimigo.getVida();

      desenhar();

      const personagens = app.querySelectorAll<HTMLElement>(".character");

      if (danoJogador > 0) {
        mostrarDano(personagens[0], danoJogador);
      }

      if (danoInimigo > 0) {
        mostrarDano(personagens[1], danoInimigo);
      }

      const message = document.querySelector("#message");

      if (message) {
        message.textContent = mensagem;
      }
    });
  });

  document.querySelector<HTMLButtonElement>("#restart")?.addEventListener("click", () => {
    location.reload();
  });
}

desenhar();

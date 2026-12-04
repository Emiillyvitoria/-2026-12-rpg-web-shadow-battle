# SHADOW BATTLE
## Desenvolvimento de um RPG de batalha por turnos utilizando TypeScript e Programação Orientada a Objetos

**Projeto acadêmico:** Shadow Battle  
**Linguagem de programação:** TypeScript  
**Ambiente de desenvolvimento:** Visual Studio Code  
**Ferramenta de execução:** Vite  
**Tipo de aplicação:** Jogo web interativo  
**Desenvolvimento:** Individual

---

# 1. Introdução

O desenvolvimento de aplicações utilizando Programação Orientada a Objetos permite organizar sistemas por meio de classes, objetos, atributos e métodos, facilitando a reutilização de código e a separação de responsabilidades.

Com o objetivo de aplicar esses conceitos na prática, foi desenvolvido o **Shadow Battle**, um jogo de RPG de batalha por turnos utilizando TypeScript.

O jogo apresenta um confronto entre dois personagens: um Guerreiro, controlado pelo jogador, e um Goblin, controlado pelo sistema. Durante a partida, o jogador pode escolher diferentes ações, acompanhar os pontos de vida dos personagens e observar o resultado de cada turno.

Além de desenvolver uma aplicação funcional, o projeto tem como finalidade demonstrar a utilização dos principais fundamentos da Programação Orientada a Objetos, incluindo abstração, encapsulamento, herança, polimorfismo, interfaces e composição.

A implementação também contempla a separação entre a lógica responsável pelo funcionamento do jogo e os elementos responsáveis pela apresentação visual.

# 2. Objetivos do projeto

## 2.1 Objetivo geral

Desenvolver um jogo de RPG baseado em batalhas por turnos utilizando TypeScript, aplicando os conceitos de Programação Orientada a Objetos na construção de uma aplicação web interativa.

## 2.2 Objetivos específicos

- Desenvolver personagens utilizando classes e objetos.
- Aplicar uma classe abstrata para representar características compartilhadas.
- Utilizar herança para especializar os personagens.
- Implementar encapsulamento por meio dos modificadores de acesso.
- Demonstrar polimorfismo através de métodos implementados nas classes derivadas.
- Utilizar interfaces para estabelecer contratos de implementação.
- Aplicar composição para organizar as ações disponíveis aos personagens.
- Desenvolver um sistema de turnos com condições de vitória e derrota.
- Construir uma interface que permita a interação do jogador com o sistema.

# 3. Apresentação do jogo

O Shadow Battle é um jogo de batalha por turnos no qual o jogador controla um Guerreiro e enfrenta um Goblin.

A aplicação apresenta os personagens, suas respectivas barras de vida e as opções de ações disponíveis.

## 3.1 Personagem principal: Guerreiro

![Guerreiro](imagens/guerreiro.png)

O Guerreiro representa o personagem controlado pelo jogador. Ele possui atributos próprios, como vida, ataque e defesa, além de três ações disponíveis:

| Ação | Funcionamento |
|---|---|
| Atacar | Executa um ataque físico contra o inimigo. |
| Magia | Realiza um ataque com maior poder de dano. |
| Curar | Recupera parte dos pontos de vida do próprio personagem. |

Essas ações permitem diferentes estratégias durante o combate, pois o jogador pode escolher entre causar dano ou recuperar sua vida.

## 3.2 Inimigo: Goblin

![Goblin](imagens/goblin.png)

O Goblin é o adversário controlado pelo sistema. Assim como o Guerreiro, possui atributos de vida, ataque e defesa.

Seu comportamento consiste em realizar ataques automaticamente após as ações do jogador, desde que a batalha ainda esteja em andamento.

## 3.3 Regras da batalha

O funcionamento do jogo é baseado em turnos:

1. O jogador escolhe uma das ações disponíveis.
2. O sistema executa a ação selecionada.
3. Os pontos de vida são atualizados.
4. Caso a batalha não tenha terminado, o Goblin realiza seu ataque.
5. O sistema verifica as condições de vitória e derrota.

A partida termina quando um dos personagens perde todos os seus pontos de vida.

# 4. Tecnologias utilizadas

## 4.1 TypeScript

O TypeScript é a linguagem principal utilizada no desenvolvimento do projeto. Ele é baseado em JavaScript e acrescenta recursos de tipagem estática, interfaces e suporte à Programação Orientada a Objetos.

A utilização de tipos permite definir quais valores são esperados nos atributos, parâmetros e retornos dos métodos, contribuindo para a organização e identificação de erros durante o desenvolvimento.

## 4.2 HTML

O HTML é utilizado como estrutura inicial da página, disponibilizando o elemento no qual a aplicação é apresentada.

## 4.3 CSS

O CSS é responsável pela apresentação visual do jogo. Ele controla cores, espaçamentos, organização dos personagens, barras de vida, botões e animações.

## 4.4 Vite

O Vite é utilizado como ferramenta de desenvolvimento e execução da aplicação. Ele disponibiliza um servidor local para visualizar o jogo no navegador e facilita o processo de desenvolvimento.

## 4.5 Visual Studio Code

O Visual Studio Code foi utilizado como ambiente de desenvolvimento para criação, edição e organização dos arquivos.

# 5. Arquitetura e organização do sistema

A organização do Shadow Battle procura separar as responsabilidades do sistema, evitando concentrar toda a lógica em um único arquivo.

A estrutura principal do projeto é:

```text
shadow-battle/
│
├── index.html
│
├── src/
│   ├── modelo/
│   │   ├── contratos/
│   │   │   └── Acao.ts
│   │   ├── Personagem.ts
│   │   ├── Guerreiro.ts
│   │   ├── Goblin.ts
│   │   └── Batalha.ts
│   │
│   ├── imagens/
│   │   ├── guerreiro.png
│   │   └── goblin.png
│   │
│   ├── ui/
│   │
│   ├── main.ts
│   └── style.css
│
└── entrega/
    ├── apresentacao.md
    └── diagrama.md
```

## 5.1 Camada de modelo

A pasta `modelo` concentra as classes responsáveis pela representação dos personagens, suas ações e o funcionamento da batalha.

Nela estão:

- `Personagem.ts`: classe abstrata que reúne características e comportamentos comuns.
- `Guerreiro.ts`: implementação do personagem controlado pelo jogador e suas ações.
- `Goblin.ts`: implementação do personagem adversário.
- `Batalha.ts`: controle das regras e dos turnos.
- `contratos/Acao.ts`: interface que define o padrão das ações.

## 5.2 Interface do jogo

O arquivo `main.ts` é responsável por apresentar os elementos do jogo no navegador, atualizar as informações dos personagens e responder às interações realizadas pelo jogador.

O arquivo `style.css` contém as regras visuais e as animações utilizadas na interface.

Essa divisão permite que as regras principais do jogo sejam organizadas independentemente dos elementos visuais.

# 6. Diagrama de classes

O diagrama de classes representa a estrutura dos principais elementos da aplicação e os relacionamentos existentes entre eles.

A classe abstrata `Personagem` funciona como base para `Guerreiro` e `Goblin`. A interface `Acao` estabelece um contrato para as ações implementadas no sistema. A classe `Batalha` coordena os personagens durante o combate.

O diagrama completo está disponível no arquivo `diagrama.md`, que acompanha este documento.

# 7. Aplicação dos conceitos de Programação Orientada a Objetos

A Programação Orientada a Objetos constitui a base estrutural do Shadow Battle. Os conceitos foram aplicados para organizar os personagens, definir comportamentos e estruturar as funcionalidades do sistema.

## 7.1 Abstração

A abstração consiste em representar no sistema as características e os comportamentos essenciais de determinado elemento, sem precisar reproduzir todos os seus detalhes.

No Shadow Battle, esse conceito está presente na classe abstrata `Personagem`.

Ela reúne características compartilhadas pelos personagens, como nome, vida, vida máxima, ataque e defesa.

Trecho da implementação:

```typescript
export abstract class Personagem {
    public nome: string;
    protected vida: number;
    protected vidaMaxima: number;
    protected ataque: number;
    protected defesa: number;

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

    abstract agir(alvo: Personagem): number;
}
```

A palavra-chave `abstract` indica que a classe não deve ser instanciada diretamente. Sua finalidade é servir como estrutura de referência para outras classes.

O método `agir` também é abstrato, pois cada personagem deve fornecer sua própria implementação.

Dessa maneira, a abstração permite reunir características comuns e estabelecer uma estrutura que será aproveitada pelas classes derivadas.

## 7.2 Herança

A herança permite que uma classe receba atributos e métodos de outra classe, possibilitando a reutilização de código e a especialização de comportamentos.

No projeto, `Guerreiro` e `Goblin` herdam da classe `Personagem`.

Exemplo da classe Guerreiro:

```typescript
export class Guerreiro extends Personagem {
    constructor() {
        super("Guerreiro", 120, 25, 5);
    }

    agir(alvo: Personagem): number {
        return alvo.receberDano(this.ataque);
    }
}
```

A palavra-chave `extends` estabelece a herança entre as classes.

Já `super` permite chamar o construtor da classe principal, inicializando os atributos herdados.

O Goblin também utiliza `extends Personagem`, mas recebe valores próprios para seus atributos.

A herança evita que a estrutura básica dos personagens precise ser repetida em diferentes classes.

## 7.3 Encapsulamento

O encapsulamento consiste em controlar o acesso aos atributos e métodos de uma classe, protegendo os dados e organizando a maneira como eles são utilizados.

No TypeScript, esse controle pode ser realizado por meio de modificadores de acesso.

No projeto, foram utilizados `public` e `protected`.

**Public:** permite que o membro seja acessado externamente.

```typescript
public nome: string;
```

**Protected:** permite o acesso dentro da própria classe e de suas subclasses.

```typescript
protected vida: number;
protected ataque: number;
protected defesa: number;
```

A vida dos personagens é consultada por meio de métodos:

```typescript
getVida(): number {
    return this.vida;
}

getVidaMaxima(): number {
    return this.vidaMaxima;
}
```

Isso permite que a interface consulte os valores necessários para atualizar as barras de vida sem acessar diretamente os atributos protegidos.

O encapsulamento contribui para a organização e o controle dos dados internos dos personagens.

## 7.4 Polimorfismo

O polimorfismo permite que diferentes classes apresentem comportamentos específicos por meio de uma estrutura comum.

No Shadow Battle, a classe `Personagem` estabelece o método abstrato `agir`.

```typescript
abstract agir(alvo: Personagem): number;
```

O Guerreiro implementa esse método:

```typescript
agir(alvo: Personagem): number {
    return alvo.receberDano(this.ataque);
}
```

O Goblin também implementa o método:

```typescript
agir(alvo: Personagem): number {
    return alvo.receberDano(this.ataque);
}
```

As duas classes possuem o mesmo método definido pela classe principal, mas podem implementar comportamentos diferentes.

Isso permite que o sistema trabalhe com personagens de diferentes tipos por meio de uma estrutura comum.

O polimorfismo facilita a expansão do jogo, pois novos personagens podem implementar o mesmo comportamento de acordo com suas próprias características.

## 7.5 Interfaces

Uma interface estabelece um contrato que determina quais propriedades e métodos devem ser implementados por uma classe.

No projeto, foi criada a interface `Acao`:

```typescript
import type { Personagem } from "../Personagem";

export interface Acao {
    nome: string;
    executar(alvo: Personagem): number;
}
```

Ela determina que uma ação deve possuir um nome e um método `executar`, responsável por realizar a operação sobre um personagem.

Um exemplo é a implementação da ação de magia:

```typescript
class Magia implements Acao {
    nome = "magia";

    executar(alvo: Personagem): number {
        return alvo.receberDano(40);
    }
}
```

A palavra-chave `implements` indica que a classe está seguindo o contrato definido pela interface.

A utilização de interfaces permite estabelecer um padrão entre as diferentes ações disponíveis no sistema.

## 7.6 Composição

A composição é utilizada quando um objeto possui outros objetos como parte de sua estrutura.

No Shadow Battle, a classe `Personagem` mantém uma lista de ações:

```typescript
protected acoes: Acao[] = [];
```

Essa lista permite que um personagem possua diferentes ações.

O método responsável por adicionar uma ação é:

```typescript
adicionarAcao(acao: Acao): void {
    this.acoes.push(acao);
}
```

Para executar uma ação pelo nome, foi implementado:

```typescript
executarAcao(nome: string, alvo: Personagem): number {
    const acao = this.acoes.find(a => a.nome === nome);

    if (!acao) return 0;

    return acao.executar(alvo);
}
```

O Guerreiro recebe objetos de ações, como ataque, magia e cura, durante sua inicialização.

Assim, as funcionalidades disponíveis ao personagem são organizadas por meio de objetos que seguem o contrato definido pela interface `Acao`.

Essa estrutura facilita a adição e a organização de novas ações.

# 8. Funcionamento da lógica de batalha

A classe `Batalha` é responsável por controlar o confronto entre o Guerreiro e o Goblin.

Ela coordena as ações realizadas pelo jogador, a resposta do inimigo e a verificação das condições de encerramento.

O método `turnoJogador` recebe a ação escolhida e executa o comportamento correspondente.

As ações são encaminhadas ao personagem por meio do método `executarAcao`, que localiza a ação pelo nome e executa sua implementação.

Após a ação do jogador, o sistema verifica se o inimigo continua vivo. Caso a batalha ainda não tenha terminado, o Goblin realiza seu ataque.

O sistema também verifica a situação do Guerreiro, identificando quando seus pontos de vida chegam a zero.

Esse controle permite determinar quando a partida deve ser encerrada e qual resultado deve ser apresentado.

# 9. Interface e interatividade

A interface do Shadow Battle foi desenvolvida para permitir que o jogador acompanhe as informações da partida e execute suas ações de maneira simples.

O arquivo `main.ts` utiliza o elemento principal da página para construir a interface dinamicamente.

Entre os elementos apresentados estão:

- Título do jogo.
- Identificação dos personagens.
- Imagens do Guerreiro e do Goblin.
- Barras de vida.
- Valores atuais e máximos de HP.
- Botões para executar as ações.
- Mensagens referentes aos acontecimentos da batalha.
- Mensagem de vitória ou derrota.

## 9.1 Atualização das barras de vida

As barras de vida são atualizadas de acordo com a quantidade de vida atual de cada personagem.

O percentual é calculado utilizando a relação entre a vida atual e a vida máxima:

\[
\text{Percentual de vida} =
\frac{\text{Vida atual}}{\text{Vida máxima}}\times 100
\]

Esse cálculo permite representar visualmente a situação dos personagens durante a batalha.

## 9.2 Eventos dos botões

Os botões possuem eventos de clique que identificam a ação selecionada pelo jogador.

Quando um botão é acionado, o sistema registra os valores de vida anteriores, executa o turno e atualiza a interface.

Isso permite identificar quanto de dano foi causado a cada personagem.

## 9.3 Animações

O projeto também utiliza animações CSS para melhorar a apresentação visual.

Quando um personagem recebe dano, o sistema apresenta um número flutuante indicando a quantidade de pontos de vida perdida.

Uma animação de movimento também é aplicada ao personagem atingido.

Esses recursos tornam os acontecimentos da batalha mais perceptíveis durante a execução do jogo.

# 10. Separação entre modelo e interface

Um dos aspectos importantes da organização do projeto é a separação entre a lógica do jogo e sua apresentação visual.

A camada de modelo concentra as regras e os comportamentos dos personagens.

A interface utiliza essas classes para apresentar os dados e permitir que o jogador interaja com o sistema.

Essa organização evita que as regras principais da batalha dependam diretamente dos elementos visuais.

Por exemplo, a classe `Personagem` não precisa conhecer os botões, as imagens ou os elementos HTML utilizados na página.

Sua responsabilidade está relacionada aos dados e comportamentos do personagem.

Já a interface é responsável por apresentar essas informações ao usuário.

Essa separação favorece a manutenção e a evolução da aplicação.

# 11. Testes e validação do funcionamento

Durante o desenvolvimento, foram realizados testes diretamente no navegador para verificar o funcionamento das principais funcionalidades.

Entre os pontos verificados estão:

- Carregamento inicial do jogo.
- Apresentação dos personagens.
- Exibição das barras de vida.
- Funcionamento dos botões de ataque, magia e cura.
- Atualização dos valores de vida.
- Resposta automática do inimigo.
- Apresentação dos números de dano.
- Funcionamento das animações.
- Encerramento da batalha após a derrota de um dos personagens.

Os testes permitem verificar se as regras implementadas estão funcionando de acordo com o comportamento esperado.

# 12. Dificuldades encontradas durante o desenvolvimento

Durante a construção do Shadow Battle, foram encontrados desafios relacionados à organização das classes, à implementação dos conceitos de orientação a objetos e à integração entre a lógica e a interface.

Uma das dificuldades foi compreender como estruturar uma classe abstrata e utilizar a herança para representar personagens com características compartilhadas.

Também foi necessário organizar as ações por meio de interfaces e composição, garantindo que cada ação pudesse ser executada de acordo com seu comportamento.

Na interface, foram necessários ajustes na atualização dos dados, nos eventos dos botões e na apresentação das animações.

A resolução desses problemas envolveu análise do código, testes no navegador e correções durante o desenvolvimento.

# 13. Utilização de Inteligência Artificial

A Inteligência Artificial foi utilizada foi o chatgpt como ferramenta de apoio durante o desenvolvimento do projeto.

Sua utilização auxiliou na compreensão dos conceitos de TypeScript e Programação Orientada a Objetos, na análise de erros, na organização de trechos de código e na explicação de funcionalidades.

Também foi utilizada como apoio para compreender a relação entre as classes, as interfaces e a lógica de funcionamento do jogo.

As sugestões geradas foram analisadas e testadas no ambiente de desenvolvimento, sendo necessário realizar ajustes para atender às necessidades da aplicação.

A utilização da ferramenta teve como finalidade apoiar o processo de aprendizagem e desenvolvimento, mantendo a necessidade de compreender e validar o funcionamento das implementações.

# 14. Conclusão

O desenvolvimento do Shadow Battle possibilitou aplicar, de maneira prática, os principais conceitos da Programação Orientada a Objetos utilizando TypeScript.

A construção das classes `Personagem`, `Guerreiro` e `Goblin` permitiu trabalhar com abstração e herança. Os modificadores de acesso e os métodos de consulta demonstraram a aplicação do encapsulamento. A implementação do método `agir` nas classes derivadas permitiu estudar o polimorfismo.

Além disso, a interface `Acao` estabeleceu um contrato para as funcionalidades do jogo, enquanto a composição permitiu organizar as ações disponíveis aos personagens.

O projeto também proporcionou experiência com desenvolvimento web, manipulação de elementos da interface, eventos, atualização de informações e animações utilizando CSS.

Dessa forma, o Shadow Battle demonstra como os fundamentos teóricos estudados podem ser aplicados na construção de uma aplicação funcional, organizada e preparada para futuras melhorias.

---

**Projeto: Shadow Battle**  
**Desenvolvido com TypeScript e Programação Orientada a Objetos.**
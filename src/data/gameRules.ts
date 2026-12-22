export interface GameRuleSection {
  title: string;
  text?: string;
  bullets?: string[];
}

export interface GameRules {
  id: string;
  name: string;
  objective: string;
  players: string;
  duration: string;
  sections: GameRuleSection[];
  tips?: string[];
}

/**
 * Regras oficiais do clube para cada jogo do catálogo.
 * Textos escritos do zero no STARKER GAMES, inspirados apenas em mecânicas
 * clássicas de domínio público ou em regras autorais do próprio clube.
 */
export const GAME_RULES: Record<string, GameRules> = {
  domino: {
    id: 'domino',
    name: 'Dominó',
    objective: 'Vencer rodadas até somar a meta de pontos escolhida (50 ou 100).',
    players: '2 a 4 jogadores',
    duration: '10 a 25 min',
    sections: [
      {
        title: 'Preparação',
        bullets: [
          'O jogo usa o conjunto duplo-seis: 28 pedras, de 0–0 até 6–6.',
          'Cada jogador recebe 7 pedras e as restantes formam o monte de compra.',
          'A primeira jogada abre a mesa com qualquer pedra da mão.',
        ],
      },
      {
        title: 'Como jogar',
        bullets: [
          'Na sua vez, encaixe uma pedra em uma das pontas abertas da mesa com o mesmo número.',
          'Quando a pedra cabe nas duas pontas, o jogo pergunta se você quer jogar à esquerda ou à direita.',
          'Sem pedra compatível, compre do monte. Se o monte acabar e você não puder jogar, passe a vez.',
          'Se todos passarem em sequência, a rodada fecha e ganha quem tiver menos pontos na mão.',
        ],
      },
      {
        title: 'Pontuação e vitória',
        bullets: [
          'Quem bate (fica sem pedras) vence a rodada e soma os pontos das mãos dos adversários.',
          'Se a rodada fechar por passes, o vencedor é quem tiver menos pontos na mão (empate se houver dois empatados).',
          'Os pontos acumulam entre as rodadas até alguém atingir a meta configurada.',
        ],
      },
      {
        title: 'Modos e níveis',
        text: 'Contra IA de 2 a 4 jogadores em três níveis (Fácil, Médio e Avançado), com meta de 50 ou 100 pontos, ou em salas online. O progresso das rodadas pode ser salvo para jogar offline.',
      },
    ],
    tips: [
      'Guarde peças com números repetidos nas mãos dos outros (as “dobradinhas”) para fechar a rodada.',
      'Observe quais números já saíram para prever as pontas ainda abertas.',
    ],
  },
  xadrez: {
    id: 'xadrez',
    name: 'Xadrez',
    objective: 'Dar xeque-mate no rei adversário antes que o seu seja capturado.',
    players: '2 jogadores',
    duration: '10 a 30 min',
    sections: [
      {
        title: 'Preparação',
        bullets: [
          'Tabuleiro 8×8 com as brancas nas fileiras 1 e 2 e as pretas nas fileiras 7 e 8.',
          'As brancas jogam primeiro e os turnos se alternam, uma peça por vez.',
          'O relógio pode ser Rápido 5+0 ou Clássico 10+0; o tempo de cada lado desconta no turno correspondente.',
        ],
      },
      {
        title: 'Movimento das peças',
        bullets: [
          'Peão: avança uma casa para frente (duas no primeiro movimento) e captura na diagonal.',
          'Cavalo: anda em “L” (duas casas em uma direção e uma na perpendicular) e salta outras peças.',
          'Bispo: percorre diagonais livremente.',
          'Torre: percorre fileiras e colunas livremente.',
          'Dama: combina os movimentos de torre e bispo.',
          'Rei: move-se uma casa em qualquer direção, desde que não fique em xeque.',
        ],
      },
      {
        title: 'Regras especiais',
        bullets: [
          'Roque: o rei e uma torre se movem juntos, se nenhum dos dois já se moveu e as casas estiverem livres.',
          'En passant: um peão pode capturar o peão adversário que acabou de avançar duas casas.',
          'Promoção: o peão que alcança a última fileira é promovido (nesta versão, vira dama).',
        ],
      },
      {
        title: 'Xeque, vitória e empate',
        bullets: [
          'Xeque: o rei está atacado e precisa sair da ameaça no próximo lance.',
          'Xeque-mate: o rei está atacado e não existe lance legal para escapar; a partida termina.',
          'Afogamento: o jogador sem lances legais e com o rei fora de xeque gera empate.',
        ],
      },
      {
        title: 'Modos e níveis',
        text: 'Contra IA em três níveis, modo Local para dois jogadores no mesmo aparelho, salas online e histórico de lances com possibilidade de salvar a partida offline.',
      },
    ],
    tips: [
      'Desenvolva peças menores e cuide do centro antes de lançar ataques.',
      'No nível Avançado, a IA calcula trocas e ameaças com mais profundidade.',
    ],
  },
  'jogo-da-velha': {
    id: 'jogo-da-velha',
    name: 'Jogo da Velha',
    objective: 'Alinhar três marcas ou vencer mais mini-tabuleiros, conforme a variante escolhida.',
    players: '2 jogadores',
    duration: '2 a 10 min',
    sections: [
      {
        title: 'Clássico 3×3',
        bullets: [
          'O jogador X começa; cada um marca uma casa vazia por turno.',
          'Vence quem alinhar três marcas na horizontal, vertical ou diagonal.',
          'Se as 9 casas forem preenchidas sem linha, a partida termina em empate.',
        ],
      },
      {
        title: 'Super Velha 9×9',
        bullets: [
          'O tabuleiro contém 9 mini-tabuleiros 3×3. No primeiro lance, X pode escolher qualquer mini-tabuleiro.',
          'A casa escolhida indica o mini-tabuleiro em que o adversário deverá jogar.',
          'Se o mini-tabuleiro indicado já estiver vencido, empatado ou lotado, o adversário escolhe qualquer mini-tabuleiro em aberto.',
          'Vencer três mini-tabuleiros em linha garante a vitória geral. Se todos os mini-tabuleiros terminarem sem linha, vence quem tiver mais mini-tabuleiros conquistados.',
        ],
      },
      {
        title: 'Modos e níveis',
        text: 'Contra IA em três níveis, modo Local para dois jogadores e salas online. O tabuleiro pode alternar entre Clássico 3×3 e Super Velha 9×9 na preparação.',
      },
    ],
    tips: [
      'No clássico, o centro e os cantos controlam o maior número de linhas.',
      'Na Super Velha, envie o rival para mini-tabuleiros já decididos para ganhar um lance livre.',
    ],
  },
  'pontos-e-quadrados': {
    id: 'pontos-e-quadrados',
    name: 'Pontos e Quadrados',
    objective: 'Fechar mais quadrados que o adversário ao completar as linhas do tabuleiro.',
    players: '2 jogadores',
    duration: '5 a 15 min',
    sections: [
      {
        title: 'Preparação',
        bullets: [
          'A grade vai de 3×3 até 6×6 quadrados, escolhida na preparação da partida.',
          'Existem linhas horizontais e verticais entre os pontos vizinhos; todas começam livres.',
          'Os jogadores se alternam para desenhar uma linha por vez.',
        ],
      },
      {
        title: 'Como marcar pontos',
        bullets: [
          'Ao desenhar o quarto lado de um quadrado, ele é marcado com a sua cor e vale 1 ponto.',
          'Uma única linha pode fechar dois quadrados ao mesmo tempo e valer 2 pontos.',
          'Sempre que fechar pelo menos um quadrado, você joga novamente.',
        ],
      },
      {
        title: 'Fim da partida',
        text: 'Quando todos os quadrados da grade estiverem fechados, quem tiver mais pontos vence. Se os placares forem iguais, a partida termina em empate.',
      },
      {
        title: 'Modos e níveis',
        text: 'Contra IA em três níveis, modo Local para dois jogadores e salas online, com quatro tamanhos de grade e salvamento offline.',
      },
    ],
    tips: [
      'Evite abrir o terceiro lado de um quadrado quando houver outros lances seguros.',
      'Crie cadeias de quadrados em sequência para não devolver a vez ao rival.',
    ],
  },
  damas: {
    id: 'damas',
    name: 'Damas Clássicas',
    objective: 'Capturar ou bloquear todas as peças adversárias no tabuleiro 8×8.',
    players: '2 jogadores',
    duration: '10 a 20 min',
    sections: [
      {
        title: 'Preparação',
        bullets: [
          'Tabuleiro 8×8 com peças nas casas escuras.',
          'Cada jogador começa com 12 peças nas três fileiras mais próximas.',
          'As peças claras (Marfim) jogam primeiro; em seguida o turno alterna.',
        ],
      },
      {
        title: 'Movimento e captura',
        bullets: [
          'Peças simples andam uma casa na diagonal para frente, desde que o destino esteja vazio.',
          'A captura acontece ao saltar sobre uma peça adversária adjacente para a casa vazia logo atrás.',
          'A captura é obrigatória e deve ser feita pelo maior número de peças disponível.',
          'Quando há sequência de capturas, o movimento continua até não restar outro salto possível.',
        ],
      },
      {
        title: 'Coroação e vitória',
        bullets: [
          'Ao alcançar a última fileira, a peça é coroada e passa a andar e capturar em qualquer direção diagonal.',
          'Vence quem capturar todas as peças do rival ou deixá-lo sem movimentos legais.',
        ],
      },
      {
        title: 'Modos e níveis',
        text: 'Contra IA em três níveis, modo Local para dois jogadores e salas online, com progresso salvo offline.',
      },
    ],
    tips: [
      'Mantenha a última fileira protegida para atrasar a coroação do rival.',
      'Force trocas vantajosas pensando na sequência de saltos antes de mover.',
    ],
  },
  'ligar-4': {
    id: 'ligar-4',
    name: 'Ligar 4',
    objective: 'Alinhar quatro peças da sua cor antes do adversário.',
    players: '2 jogadores',
    duration: '5 a 10 min',
    sections: [
      {
        title: 'Preparação',
        bullets: [
          'Tabuleiro de 7 colunas por 6 linhas.',
          'Um jogador usa as peças douradas e o outro as peças azuis; o dourado começa.',
          'Cada jogada solta uma única peça em uma coluna que ainda tenha espaço.',
        ],
      },
      {
        title: 'Como jogar',
        bullets: [
          'Ao escolher uma coluna, a peça cai até a casa livre mais baixa daquela coluna.',
          'Vence quem formar primeiro uma linha de quatro peças na horizontal, vertical ou diagonal.',
          'Se as 42 casas forem preenchidas sem quatro em linha, a partida termina em empate.',
        ],
      },
      {
        title: 'Modos e níveis',
        text: 'Contra IA em três níveis (a Avançada antecipa lances e bloqueia ameaças), modo Local para dois jogadores e salas online. A partida pode ser salva e retomada offline.',
      },
    ],
    tips: [
      'Priorize as colunas centrais: elas participam de mais diagonais e linhas.',
      'Monte duas ameaças de vitória ao mesmo tempo para vencer mesmo com o rival bloqueando uma.',
    ],
  },
  reversi: {
    id: 'reversi',
    name: 'Reversi',
    objective: 'Terminar a partida com mais peças da sua cor no tabuleiro.',
    players: '2 jogadores',
    duration: '10 a 20 min',
    sections: [
      {
        title: 'Preparação',
        bullets: [
          'Tabuleiro 8×8 com quatro peças cruzadas no centro: duas escuras e duas claras.',
          'O jogador Escuro começa e os turnos se alternam.',
        ],
      },
      {
        title: 'Como jogar',
        bullets: [
          'Só é permitido jogar em uma casa vazia que cerque uma ou mais peças do rival em linha reta (horizontal, vertical ou diagonal) entre a nova peça e outra sua.',
          'Todas as peças cercadas naquela jogada viram para a sua cor.',
          'Se você não tiver nenhuma jogada válida, a vez passa automaticamente para o rival.',
        ],
      },
      {
        title: 'Fim da partida',
        bullets: [
          'A partida termina quando o tabuleiro fica cheio ou quando os dois jogadores não têm jogadas válidas.',
          'Contam-se as peças no tabuleiro: quem tiver mais vence. Quantidades iguais geram empate.',
        ],
      },
      {
        title: 'Modos e níveis',
        text: 'Contra IA em três níveis, modo Local para dois jogadores e salas online, com salvamento offline da partida.',
      },
    ],
    tips: [
      'Os cantos não podem ser virados e são as casas mais valiosas.',
      'No nível Avançado, a IA valoriza mobilidade e posições estáveis; nem sempre virar o máximo de peças por lance é ideal.',
    ],
  },
  'batalha-naval': {
    id: 'batalha-naval',
    name: 'Batalha Naval',
    objective: 'Afundar toda a frota adversária antes que a sua seja destruída.',
    players: '2 jogadores',
    duration: '10 a 15 min',
    sections: [
      {
        title: 'Preparação (regras planejadas)',
        bullets: [
          'Oceano de 8×8 (Rápido) ou 10×10 (Clássico), escolhido na preparação.',
          'Cada jogador posiciona seus navios na horizontal ou vertical, sem sobrepor nem sair da grade.',
          'A frota usa navios de tamanhos diferentes; cada um absorve tantos acertos quanto o seu comprimento.',
        ],
      },
      {
        title: 'Como jogar',
        text: 'Em turnos alternados, escolha uma coordenada para disparar. O resultado pode ser “água”, “atingido” ou “afundado” quando todas as casas do navio são acertadas. Vence quem afundar primeiro todos os navios do rival.',
      },
      {
        title: 'Modos previstos',
        text: 'Contra IA em três níveis, modo Local para dois jogadores e salas online. O status atual é “Em desenvolvimento”: as regras já ficam registradas para quando o modo for liberado.',
      },
    ],
    tips: ['Use o padrão xadrez no início para não perder tiros.', 'Depois do primeiro acerto, siga em linha reta para fechar o navio.'],
  },
  memoria: {
    id: 'memoria',
    name: 'Memória Tática',
    objective: 'Encontrar todos os pares de cartas no menor tempo ou somar mais pontos que o rival.',
    players: '1 a 2 jogadores',
    duration: '2 a 5 min',
    sections: [
      {
        title: 'Preparação (regras planejadas)',
        bullets: [
          'As cartas são embaralhadas e viradas para baixo em uma grade.',
          'O tempo por rodada pode ser de 60, 90 ou 120 segundos.',
          'No modo solo você tenta bater o próprio recorde; no duelo local os jogadores alternam as tentativas.',
        ],
      },
      {
        title: 'Como jogar',
        bullets: [
          'Vire duas cartas por vez.',
          'Se formarem um par igual, elas ficam abertas, valem ponto e você continua jogando.',
          'Se forem diferentes, viram novamente e a vez passa para o rival (ou o cronômetro segue no solo).',
          'Ao final, vence quem tiver mais pares ou quem concluir o tabuleiro mais rápido.',
        ],
      },
    ],
    tips: ['Comece memorizando posições pelos cantos e depois avance para o centro.'],
  },
  'quiz-starker': {
    id: 'quiz-starker',
    name: 'Quiz Arena',
    objective: 'Acertar mais perguntas que os outros jogadores nas rodadas de conhecimentos gerais.',
    players: '2 a 8 jogadores',
    duration: '5 a 15 min',
    sections: [
      {
        title: 'Preparação (regras planejadas)',
        bullets: [
          'A partida tem 5, 10 ou 15 perguntas, definidas na preparação.',
          'Cada pergunta traz quatro alternativas e um tempo curto para resposta.',
          'Em salas ou eventos, todos respondem pelo próprio aparelho ao mesmo tempo.',
        ],
      },
      {
        title: 'Pontuação',
        bullets: [
          'Resposta certa soma pontos; responder rápido pode render bônus.',
          'Resposta errada ou fora do tempo não desconta pontos.',
          'Ao final das perguntas, o maior placar vence; empate é decidido por pergunta extra.',
        ],
      },
    ],
    tips: ['Leia todas as alternativas antes de confirmar: pegadinhas de tempo são comuns.'],
  },
  'cartas-starker': {
    id: 'cartas-starker',
    name: 'Cartas Starker',
    objective: 'Montar e baixar três combinações de cartas antes dos rivais, usando o baralho autoral do clube.',
    players: '2 a 4 jogadores',
    duration: '10 a 20 min',
    sections: [
      {
        title: 'Preparação (regras autorais planejadas)',
        bullets: [
          'Baralho autoral de 40 cartas em quatro naipes do clube, sem elementos de cassino.',
          'Cada jogador recebe 5 cartas; o restante forma o monte.',
          'O primeiro descarte vira a carta aberta da mesa.',
        ],
      },
      {
        title: 'Como jogar',
        bullets: [
          'Na sua vez, compre uma carta do monte ou pegue o descarte do topo.',
          'Depois descarte uma carta da mão.',
          'Combinações válidas: par do mesmo naipe, sequência de três cartas do mesmo naipe e trinca de valores iguais.',
          'Anuncie a combinação assim que completá-la para baixá-la na mesa.',
        ],
      },
      {
        title: 'Vitória',
        text: 'Vence quem baixar três combinações válidas primeiro. No modo duplas, a soma das combinações da equipe conta junta. Não há apostas nem dinheiro real: as partidas valem apenas XP e moedas virtuais do clube.',
      },
    ],
    tips: ['Guarde combinações quase prontas e observe o descarte para escolher qual carta pegar.'],
  },
  'uno-starker': {
    id: 'uno-starker',
    name: 'UNO Starker',
    objective: 'Ser o primeiro jogador a esvaziar todas as cartas da mão.',
    players: '2 jogadores',
    duration: '5 a 10 min',
    sections: [
      {
        title: 'Preparação',
        bullets: [
          'Baralho de 108 cartas em quatro cores: Vermelho, Amarelo, Verde e Azul.',
          'Cada cor tem números de 0 a 9 e cartas de ação Pular, Inverter e +2.',
          'Existem também 4 Coringas e 4 Coringas +4.',
          'Cada jogador recebe 7 cartas; uma carta qualquer vira o descarte inicial e define a cor ativa.',
        ],
      },
      {
        title: 'Como jogar',
        bullets: [
          'Jogue uma carta da mesma cor ou do mesmo número da carta do topo do descarte.',
          'Os Coringas valem sempre; ao jogar um Coringa você escolhe a cor ativa.',
          'Se não puder (ou não quiser) jogar, compre uma carta do monte: nesta versão a compra encerra a sua vez.',
          'Quando o monte acaba, o descarte é embaralhado e vira novo monte, mantendo a carta do topo.',
        ],
      },
      {
        title: 'Cartas de ação',
        bullets: [
          'Pular: o adversário perde a vez e você joga novamente.',
          'Inverter: com dois jogadores o efeito é o mesmo de Pular; o adversário perde a vez e você continua.',
          '+2: o adversário compra duas cartas e você joga novamente.',
          'Coringa +4: escolha a cor ativa, o adversário compra quatro cartas e você joga novamente.',
        ],
      },
      {
        title: 'Modos e níveis',
        text: 'Contra IA em três níveis (Fácil joga cartas aleatórias; Médio e Avançado priorizam ações e escolhem melhor a cor dos coringas), modo Local para dois jogadores no mesmo aparelho e salas online.',
      },
    ],
    tips: [
      'Guardar uma carta +2 ou Coringa +4 para quando o rival estiver com poucas cartas costuma decidir a partida.',
      'No modo Local, cada jogador vê a própria mão apenas na sua vez.',
    ],
  },
  truco: {
    id: 'truco',
    name: 'Truco do Clube',
    objective: 'Somar 12 pontos vencendo mãos e aumentando o valor delas com pedidos de Truco.',
    players: '2 jogadores',
    duration: '5 a 15 min',
    sections: [
      {
        title: 'Preparação',
        bullets: [
          'Baralho de 40 cartas (sem os 8, 9 e 10).',
          'Cada jogador recebe 3 cartas e começa com 0 pontos.',
          'Cada mão começa valendo 1 ponto.',
        ],
      },
      {
        title: 'Força das cartas',
        text: 'Da menor para a maior: 4, 5, 6, 7, Q, J, K, A, 2, 3. Quem jogar a carta mais forte vence a rodada.',
      },
      {
        title: 'Rodadas e mão',
        bullets: [
          'O jogador da vez joga uma carta; o rival responde com uma carta da mão.',
          'Quem vencer a rodada abre a rodada seguinte.',
          'Vence a mão quem ganhar 2 rodadas, ou quem estiver à frente após a terceira rodada.',
          'Em empate de força, a rodada fica com quem já tiver mais vitórias na mão (ou com o primeiro jogador em caso de igualdade).',
        ],
      },
      {
        title: 'Truco',
        bullets: [
          'Antes de jogar a sua carta, você pode pedir Truco: a mão passa a valer 3, 6, 9 ou 12 pontos, nesta sequência.',
          'Se o rival pedir Truco, você escolhe Aceitar (a mão passa a valer o novo valor e o jogo continua) ou Correr (você entrega a mão ao adversário, que leva os pontos do valor que estava em jogo antes do pedido).',
          'Quem corre não soma pontos e a mão termina na hora.',
        ],
      },
      {
        title: 'Vitória e modos',
        text: 'Quem chega a 12 pontos vence. Jogue contra a IA em três níveis, no modo Local para dois jogadores no mesmo aparelho ou em salas online.',
      },
    ],
    tips: [
      'Peça Truco com cartas fortes como 3, 2 ou A para pressionar o rival.',
      'Se o rival pedir Truco, avalie a força da sua mão antes de aceitar.',
    ],
  },
  'vinte-e-um': {
    id: 'vinte-e-um',
    name: '21 Blackjack',
    objective: 'Chegar o mais perto possível de 21 pontos sem estourar e superar a pontuação da banca.',
    players: '1 jogador',
    duration: '2 a 5 min',
    sections: [
      {
        title: 'Valor das cartas',
        bullets: [
          'Cartas de 2 a 10 valem o próprio número.',
          'Valete, Dama e Rei valem 10 pontos.',
          'O Ás vale 1 ou 11: o jogo escolhe automaticamente o valor que mais convém sem estourar.',
        ],
      },
      {
        title: 'Como jogar',
        bullets: [
          'Você e a banca recebem duas cartas; uma carta da banca fica virada para baixo.',
          'Comprar: pede mais uma carta à banca. Parar: encerra a sua vez e revela a carta escondida.',
          'Se você passar de 21, estoura e perde na hora.',
        ],
      },
      {
        title: 'Banca e resultado',
        bullets: [
          'A banca compra cartas automaticamente até atingir o limite do nível escolhido.',
          'Se a banca estourar, você vence.',
          'Caso contrário, vence quem tiver mais pontos; pontuações iguais terminam em empate e devolvem a rodada.',
        ],
      },
      {
        title: 'Níveis e modos',
        bullets: [
          'Fácil: a banca para a partir de 16 pontos e erra mais.',
          'Médio: a banca compra até 17.',
          'Avançado: a banca compra até 17 e também arrisca com 17 “mole” (quando há Ás na mão).',
          'Modo solo contra a banca, sem apostas nem dinheiro real; a nova rodada reaproveita o baralho.',
        ],
      },
    ],
    tips: ['Com 17 ou mais, normalmente vale a pena parar; com 11 ou menos, comprar é seguro.'],
  },
  'pares-de-3': {
    id: 'pares-de-3',
    name: 'Pares de 3',
    objective: 'Ser o primeiro a ter 3 pares na mão ao final do seu descarte.',
    players: '2 jogadores',
    duration: '5 a 10 min',
    sections: [
      {
        title: 'Preparação',
        bullets: [
          'Baralho de 52 cartas, sem coringas.',
          'Cada jogador recebe 6 cartas.',
          'Uma carta do baralho é virada para cima no descarte; o restante forma o monte.',
        ],
      },
      {
        title: 'Como jogar',
        bullets: [
          'Na sua vez, você compra uma carta: do monte ou a carta do topo do descarte (botão Pegar).',
          'Depois, obrigatoriamente, descarta uma carta da mão.',
          'Um par é formado por duas cartas do mesmo valor, independentemente do naipe. Trincas contam 1 par e um 3 cheio; quatro iguais contam 2 pares.',
          'Se o monte acabar, as cartas do descarte são embaralhadas e viram um novo monte, mantendo a carta do topo.',
        ],
      },
      {
        title: 'Vitória',
        text: 'Ao terminar um descarte com 3 pares na mão, você vence imediatamente. Se preferir, use a carta do descarte que completa o par que está faltando.',
      },
      {
        title: 'Modos e níveis',
        text: 'Contra IA em três níveis (Fácil escolhe lances aleatórios; Avançado evita desmontar trincas e prefere descartar cartas órfãs), modo Local para dois jogadores no mesmo aparelho. No modo Local, cada jogador vê a própria mão na sua vez.',
      },
    ],
    tips: ['Fique de olho na carta do descarte: pegar a carta certa em vez de comprar do monte costuma ser decisivo.'],
  },
  'retro-32': {
    id: 'retro-32',
    name: 'Clássicos 32 Bits',
    objective: 'Superar fases de mini-jogos originais inspirados na era 32 bits, sozinho ou com um amigo.',
    players: '1 a 2 jogadores',
    duration: '5 a 20 min',
    sections: [
      {
        title: 'Como funciona a coletânea (regras planejadas)',
        bullets: [
          'Cada mini-jogo abre com sua própria tela de regras antes da fase começar.',
          'As fases são curtas e podem ser rejogadas para melhorar recordes e pontuações.',
          'O progresso fica salvo no aparelho para jogar offline.',
        ],
      },
      {
        title: 'Controles e modos',
        bullets: [
          'Controles virtuais na tela: direcional e botões de ação, adaptados para toque.',
          'Modo Solo para um jogador e modo Local para dois jogadores alternando ou em disputa direta, conforme o mini-jogo.',
          'Não há modo online nesta coletânea.',
        ],
      },
    ],
    tips: ['Segure o direcional para correr em mini-jogos de plataforma e use pausas curtas para timing.'],
  },
  'retro-3d': {
    id: 'retro-3d',
    name: 'Clássicos 3D',
    objective: 'Zerar desafios originais de ação e aventura para até quatro jogadores no mesmo aparelho.',
    players: '1 a 4 jogadores',
    duration: '5 a 25 min',
    sections: [
      {
        title: 'Como funciona a coletânea (regras planejadas)',
        bullets: [
          'Cada mini-jogo tem regras próprias exibidas antes de começar e objetivos por fase.',
          'Missões curtas, com pontuação por tempo, precisão e itens coletados.',
          'O salvamento é local e funciona offline.',
        ],
      },
      {
        title: 'Controles e modos',
        bullets: [
          'Controles virtuais com direcional e botões de ação.',
          'Modo Solo ou Local para até 4 jogadores em rodízio ou disputa simultânea, conforme o mini-jogo.',
          'Sem modo online.',
        ],
      },
    ],
    tips: ['Nos mini-jogos de rodízio, priorize terminar a fase com calma: errar por pressa costuma custar mais.'],
  },
  'retro-64': {
    id: 'retro-64',
    name: 'Clássicos 64 Bits',
    objective: 'Disputar mini-jogos originais em 3D com até quatro jogadores no mesmo aparelho.',
    players: '1 a 4 jogadores',
    duration: '5 a 20 min',
    sections: [
      {
        title: 'Como funciona a coletânea (regras planejadas)',
        bullets: [
          'Mini-jogos originais de exploração e desafios em arena, com regras mostradas antes de cada partida.',
          'Cada fase rende pontos e desbloqueia variações de dificuldade.',
          'Funciona offline com progresso salvo localmente.',
        ],
      },
      {
        title: 'Controles e modos',
        bullets: [
          'Controles virtuais com direcional analógico simulado e botões de ação.',
          'Modo Solo ou Local para até 4 jogadores em partidas simultâneas ou em rodadas.',
          'Sem modo online.',
        ],
      },
    ],
    tips: ['Em arenas com quatro jogadores, evite ficar no centro e guarde o botão de esquiva para os momentos finais.'],
  },
  'retro-16': {
    id: 'retro-16',
    name: 'Clássicos 16 Bits',
    objective: 'Completar mini-jogos originais de plataforma e corrida no estilo 16 bits, sozinho ou em dupla.',
    players: '1 a 2 jogadores',
    duration: '5 a 20 min',
    sections: [
      {
        title: 'Como funciona a coletânea (regras planejadas)',
        bullets: [
          'Cada mini-jogo tem regras e controles próprios apresentados antes da fase.',
          'Fases curtas com pontuação por tempo, moedas ou precisão de saltos.',
          'Progresso salvo localmente e jogável offline.',
        ],
      },
      {
        title: 'Controles e modos',
        bullets: [
          'Controles virtuais com direcional e botões de ação.',
          'Modo Solo e modo Local para dois jogadores em corrida ou cooperativo alternado.',
          'Sem modo online.',
        ],
      },
    ],
    tips: ['Em fases de precisão, saltos curtos são mais seguros que saltos longos.'],
  },
  'retro-arcade': {
    id: 'retro-arcade',
    name: 'Clássicos Arcade',
    objective: 'Encadear pontos em mini-jogos originais de ação acelerada para um ou dois jogadores.',
    players: '1 a 2 jogadores',
    duration: '5 a 20 min',
    sections: [
      {
        title: 'Como funciona a coletânea (regras planejadas)',
        bullets: [
          'Cada mini-jogo apresenta uma tela de regras antes de iniciar.',
          'O foco é velocidade: bônus por combo e por terminar fases rápido.',
          'Progresso fica salvo no aparelho para jogar offline.',
        ],
      },
      {
        title: 'Controles e modos',
        bullets: [
          'Controles virtuais com direcional e botões de ação.',
          'Modo Solo e modo Local para dois jogadores em disputa direta ou alternada.',
          'Sem modo online.',
        ],
      },
    ],
    tips: ['Priorize manter o combo em vez de arriscar manobras que podem encerrar a sequência.'],
  },
  'quem-esta-mentindo': {
    id: 'quem-esta-mentindo',
    name: 'Quem Está Mentindo?',
    objective: 'Descobrir quem entre o grupo está improvisando sem conhecer o assunto da rodada.',
    players: '3 a 8 jogadores',
    duration: '10 a 20 min',
    sections: [
      {
        title: 'Preparação (regras planejadas)',
        bullets: [
          'Um tema ou pergunta é sorteado para a rodada.',
          'Todos recebem o tema, exceto o Blefador, que recebe apenas o aviso de que precisa improvisar.',
          'Cada rodada sorteia um novo Blefador e define quem começa a falar.',
        ],
      },
      {
        title: 'Como jogar',
        bullets: [
          'Em sentido horário, cada jogador dá uma pista curta ou responde ao tema em uma frase.',
          'O Blefador deve dar uma resposta convincente sem conhecer o tema verdadeiro.',
          'Depois das pistas, todos votam em quem parecia estar mentindo.',
          'Se a maioria acertar o Blefador, os votantes ganham pontos; se errar, o Blefador leva os pontos.',
        ],
      },
      {
        title: 'Vitória e modos',
        text: 'Após 5 rodadas (ou outro número combinado), vence quem tiver mais pontos. Jogue no modo Local, passando o aparelho entre os jogadores, ou em salas online.',
      },
    ],
    tips: ['Pistas muito específicas podem entregar o Blefador; pistas curtas e neutras costumam funcionar melhor.'],
  },
  mimica: {
    id: 'mimica',
    name: 'Mímica Starker',
    objective: 'Ajudar sua equipe a adivinhar o maior número de palavras dentro do tempo.',
    players: '4 a 10 jogadores',
    duration: '10 a 20 min',
    sections: [
      {
        title: 'Preparação (regras planejadas)',
        bullets: [
          'Os jogadores formam duas equipes equilibradas.',
          'Cada rodada sorteia uma carta de palavra ou expressão para o ator da vez.',
          'O tempo por rodada é de 60 ou 90 segundos, escolhido na preparação.',
        ],
      },
      {
        title: 'Como jogar',
        bullets: [
          'O ator vê a palavra em segredo e tenta representá-la apenas com gestos e expressões.',
          'Não é permitido falar, escrever, apontar para objetos reais nem usar o som da palavra.',
          'A equipe tenta acertar; cada acerto vale 1 ponto e dá direito a passar para a próxima carta.',
          'Ao fim do tempo, a vez passa para a outra equipe, com novo ator.',
        ],
      },
      {
        title: 'Vitória e modos',
        text: 'Depois do número combinado de rodadas, vence a equipe com mais pontos. Pode ser jogado no modo Local ou em salas online.',
      },
    ],
    tips: ['Comece com gestos amplos e óbvios; detalhes só complicam quando a equipe está travada.'],
  },
  impostor: {
    id: 'impostor',
    name: 'Impostor',
    objective: 'Descobrir quem recebeu uma palavra parecida e diferente da palavra do grupo.',
    players: '4 a 12 jogadores',
    duration: '10 a 20 min',
    sections: [
      {
        title: 'Preparação (regras planejadas)',
        bullets: [
          'Um par de palavras relacionadas é sorteado para a rodada (por exemplo, duas profissões ou dois objetos parecidos).',
          'Todos recebem a mesma palavra, exceto o Impostor, que recebe a outra palavra do par.',
          'O Impostor não sabe oficialmente que é o Impostor; ele precisa perceber pela fala dos outros.',
        ],
      },
      {
        title: 'Como jogar',
        bullets: [
          'Cada jogador fala uma palavra ou pista curta relacionada à sua palavra, em sentido horário.',
          'Depois de todos falarem, os jogadores votam em quem parece estar com uma palavra diferente.',
          'Se o grupo acertar o Impostor, os jogadores comuns ganham pontos.',
          'Se o Impostor escapar, ele ganha os pontos e ainda tem uma chance de tentar adivinhar a palavra do grupo.',
        ],
      },
      {
        title: 'Vitória e modos',
        text: 'Vence quem somar mais pontos após as rodadas combinadas. Jogue no modo Local ou em salas online.',
      },
    ],
    tips: ['Dê pistas que façam sentido para a sua palavra sem ser óbvio demais — o Impostor observa tudo.'],
  },
  'eu-nunca': {
    id: 'eu-nunca',
    name: 'Eu Nunca Starker',
    objective: 'Ser quem menos perde fichas ao reconhecer as situações do dia a dia sorteadas pelo jogo.',
    players: '3 a 10 jogadores',
    duration: '10 a 15 min',
    sections: [
      {
        title: 'Preparação (regras planejadas)',
        bullets: [
          'Cada jogador começa com 5 fichas virtuais.',
          'O jogo sorteia frases iniciadas por “Eu nunca...”, sempre leves e adequadas a qualquer grupo.',
          'As fichas não têm valor real nem representam consumo de bebida.',
        ],
      },
      {
        title: 'Como jogar',
        bullets: [
          'Uma frase é sorteada e lida em voz alta para todos.',
          'Quem já viveu aquela situação admite e perde 1 ficha; quem nunca viveu mantém as suas.',
          'A frase seguinte é sorteada na sequência, sem repetir a mesma situação na mesma partida.',
        ],
      },
      {
        title: 'Vitória e modos',
        text: 'Vence quem preservar mais fichas após todas as rodadas combinadas. Modo Local apenas, com o aparelho compartilhado entre os participantes.',
      },
    ],
    tips: ['O jogo funciona melhor com frases curtas e situações universais; aproveite as rodadas para rir das histórias.'],
  },
  forca: {
    id: 'forca',
    name: 'Forca Starker',
    objective: 'Descobrir a palavra secreta antes de completar as 6 partes do boneco.',
    players: '1 a 4 jogadores',
    duration: '3 a 10 min',
    sections: [
      {
        title: 'Preparação (regras planejadas)',
        bullets: [
          'Uma palavra é sorteada da categoria escolhida (Conhecimentos gerais, Clube Starker ou Natureza).',
          'O tabuleiro mostra uma lacuna para cada letra da palavra.',
          'A partida permite até 6 erros antes de o boneco ficar completo.',
        ],
      },
      {
        title: 'Como jogar',
        bullets: [
          'Escolha uma letra por vez para tentar revelá-la na palavra.',
          'Letras certas aparecem em todas as posições em que ocorrem e não gastam tentativas.',
          'Letras erradas preenchem uma parte da forca. Na sexta letra errada, a partida termina em derrota.',
          'Ao revelar a palavra inteira, você vence.',
        ],
      },
      {
        title: 'Modos e níveis',
        text: 'Contra IA em três níveis (o nível define a raridade das palavras sorteadas e a dica opcional) ou no modo Local para até 4 jogadores alternarem palpites no mesmo aparelho.',
      },
    ],
    tips: ['Comece pelas vogais e pelas letras mais frequentes do português: A, E, O, S, R e I.'],
  },
  stop: {
    id: 'stop',
    name: 'Stop / Adedonha',
    objective: 'Preencher as categorias com palavras que comecem pela letra sorteada e marcar mais pontos.',
    players: '2 a 6 jogadores',
    duration: '10 a 20 min',
    sections: [
      {
        title: 'Preparação (regras planejadas)',
        bullets: [
          'O jogo sorteia uma letra do alfabeto e abre uma grade de categorias (nome, cidade, animal, objeto, cor, música...).',
          'O tempo por rodada pode ser de 60, 90 ou 120 segundos.',
          'Todos preenchem ao mesmo tempo o próprio campo.',
        ],
      },
      {
        title: 'Como jogar',
        bullets: [
          'Cada resposta precisa começar com a letra sorteada.',
          'A rodada termina quando o tempo acabar ou quando alguém aciona o botão Stop.',
          'Resposta válida e única na rodada: 10 pontos.',
          'Resposta repetida por dois ou mais jogadores: 5 pontos para cada um.',
          'Resposta inválida, vazia ou que não começa com a letra: 0 ponto.',
        ],
      },
      {
        title: 'Vitória e modos',
        text: 'Após o número de rodadas combinado, vence quem tiver mais pontos. Jogue no modo Local ou em salas online.',
      },
    ],
    tips: ['Prefira respostas específicas: palavras muito comuns costumam repetir entre os jogadores e valem menos.'],
  },
  'caca-palavras': {
    id: 'caca-palavras',
    name: 'Caça-palavras',
    objective: 'Encontrar todas as palavras escondidas na grade dentro do menor tempo possível.',
    players: '1 jogador',
    duration: '3 a 8 min',
    sections: [
      {
        title: 'Preparação (regras planejadas)',
        bullets: [
          'A grade pode ser 10×10, 12×12 ou 14×14, escolhida na preparação.',
          'As palavras podem estar na horizontal, vertical e diagonal.',
          'A lista de palavras a encontrar aparece ao lado da grade.',
        ],
      },
      {
        title: 'Como jogar',
        bullets: [
          'Toque na primeira e na última letra de uma palavra em linha reta.',
          'Se a palavra estiver correta, ela é destacada na grade e marcada na lista.',
          'Palavras já encontradas não podem ser usadas de novo.',
        ],
      },
      {
        title: 'Resultado',
        text: 'A partida termina quando todas as palavras forem encontradas. O jogo registra tempo, tentativas erradas e precisão para comparar com seus próprios recordes.',
      },
    ],
    tips: ['Procure primeiro as palavras mais longas e as letras iniciais menos comuns.'],
  },
  'palavras-cruzadas': {
    id: 'palavras-cruzadas',
    name: 'Palavras Cruzadas',
    objective: 'Preencher toda a grade de palavras cruzadas a partir das dicas numeradas.',
    players: '1 jogador',
    duration: '10 a 30 min',
    sections: [
      {
        title: 'Preparação (regras planejadas)',
        bullets: [
          'A grade é formada por palavras horizontais e verticais que se cruzam em letras compartilhadas.',
          'As dicas são numeradas e separadas entre “Horizontais” e “Verticais”.',
          'A dificuldade escolhida define o tamanho da grade e a complexidade das dicas.',
        ],
      },
      {
        title: 'Como jogar',
        bullets: [
          'Toque em uma casa ou dica para selecionar a palavra correspondente.',
          'Digite as letras nos espaços em branco; a palavra só é válida se encaixar nas letras já preenchidas no cruzamento.',
          'Letras erradas podem ser apagadas; o jogo pode mostrar quais casas ainda estão incompletas.',
          'Existe uma quantidade limitada de dicas de revelação, contada como penalidade no tempo.',
        ],
      },
      {
        title: 'Resultado',
        text: 'A grade é concluída quando todas as palavras estiverem corretas. O tempo e o uso de dicas formam sua pontuação final.',
      },
    ],
    tips: ['Comece pelas dicas mais diretas e use as letras em comum para destravar as palavras vizinhas.'],
  },
  '2048': {
    id: '2048',
    name: '2048 Starker',
    objective: 'Juntar blocos iguais até chegar ao bloco de valor 2048 (ou continuar somando depois disso).',
    players: '1 jogador',
    duration: '5 a 15 min',
    sections: [
      {
        title: 'Preparação (regras planejadas)',
        bullets: [
          'Tabuleiro 4×4 clássico ou 5×5 desafiador, escolhido na preparação.',
          'A partida começa com dois blocos sorteados, cada um valendo 2 ou 4.',
        ],
      },
      {
        title: 'Como jogar',
        bullets: [
          'Use os comandos ou arraste para cima, baixo, esquerda ou direita.',
          'Todos os blocos deslizam até o limite do tabuleiro na direção escolhida.',
          'Dois blocos iguais que se encontram se fundem em um único bloco com o dobro do valor.',
          'Depois de cada jogada válida, um novo bloco 2 ou 4 aparece em uma casa vazia.',
        ],
      },
      {
        title: 'Fim da partida',
        text: 'Você vence ao criar o bloco 2048. A partida termina quando o tabuleiro fica cheio e não existe nenhuma fusão possível, mas você pode continuar jogando depois de atingir a meta para melhorar a pontuação.',
      },
    ],
    tips: ['Mantenha o maior bloco em um canto e evite movimentos que desfaçam a ordem dos blocos.'],
  },
  'quebra-cabeca': {
    id: 'quebra-cabeca',
    name: 'Quebra-cabeça Deslizante',
    objective: 'Colocar as peças numeradas em ordem deslizando-as para o espaço vazio.',
    players: '1 jogador',
    duration: '3 a 15 min',
    sections: [
      {
        title: 'Preparação (regras planejadas)',
        bullets: [
          'A grade pode ser 3×3, 4×4 ou 5×5.',
          'As peças são numeradas de 1 até n−1 e existe um espaço vazio.',
          'A posição inicial é embaralhada de forma que sempre tenha solução.',
        ],
      },
      {
        title: 'Como jogar',
        bullets: [
          'Toque em uma peça vizinha do espaço vazio para movê-la para o espaço.',
          'Peças que não estão na mesma linha ou coluna do espaço vazio não se movem.',
          'O objetivo é deixar as peças em ordem crescente, com o espaço vazio no canto inferior direito.',
        ],
      },
      {
        title: 'Resultado',
        text: 'A partida termina quando todas as peças estão na posição correta. O jogo registra total de movimentos e tempo para os seus recordes.',
      },
    ],
    tips: ['Monte primeiro a fileira de cima e a coluna da esquerda, e evite mexer nelas depois.'],
  },
  snake: {
    id: 'snake',
    name: 'Snake Starker',
    objective: 'Fazer a cobra crescer o máximo possível coletando alimentos sem colidir.',
    players: '1 a 4 jogadores',
    duration: '2 a 10 min',
    sections: [
      {
        title: 'Preparação (regras planejadas)',
        bullets: [
          'A cobra começa pequena em uma grade, movendo-se continuamente na direção atual.',
          'A velocidade pode ser Lenta, Normal ou Rápida.',
          'No modo Local para até 4 jogadores, cada participante joga a própria tentativa e a maior pontuação vence.',
        ],
      },
      {
        title: 'Como jogar',
        bullets: [
          'Use os comandos ou arraste para girar a cobra 90° para cima, baixo, esquerda ou direita.',
          'Cada alimento coletado aumenta a pontuação e o comprimento da cobra.',
          'A partida termina ao colidir com a parede, com o próprio corpo ou com o corpo de outra cobra, se houver.',
        ],
      },
      {
        title: 'Resultado',
        text: 'A pontuação é o número de alimentos coletados (com bônus por velocidade). O recorde fica salvo por velocidade no aparelho.',
      },
    ],
    tips: ['Evite manter a cobra perto das paredes quando ela estiver longa: deixe espaço para manobras.'],
  },
  pong: {
    id: 'pong',
    name: 'Pong Estilizado',
    objective: 'Marcar pontos fazendo a bola passar pela raquete adversária antes que ela passe pela sua.',
    players: '1 a 2 jogadores',
    duration: '3 a 8 min',
    sections: [
      {
        title: 'Preparação (regras planejadas)',
        bullets: [
          'A quadra é dividida ao meio, com uma raquete em cada lado e uma bola que quica nas bordas superior e inferior.',
          'Vence quem atingir primeiro a pontuação escolhida: 5, 7 ou 11 pontos.',
          'No modo Solo, você controla a raquete esquerda contra a IA; no modo Local, cada jogador controla uma raquete.',
        ],
      },
      {
        title: 'Como jogar',
        bullets: [
          'Mova sua raquete para cima e para baixo com os controles ou arrastando.',
          'A bola é rebatida ao tocar a raquete; o ângulo varia conforme o ponto em que ela bate.',
          'Quando a bola sai pela lateral adversária, você marca ponto e o próximo saque é dela.',
        ],
      },
      {
        title: 'Níveis da IA',
        text: 'No modo Solo, o nível Fácil reage mais devagar, o Médio acompanha o ritmo da bola e o Avançado prevê a trajetória com mais precisão.',
      },
    ],
    tips: ['Use as bordas da raquete para mudar o ângulo e dificultar a defesa do rival.'],
  },
  sudoku: {
    id: 'sudoku',
    name: 'Sudoku Starker',
    objective: 'Preencher a grade 9×9 com os números de 1 a 9 sem repetir em linhas, colunas e blocos.',
    players: '1 jogador',
    duration: '5 a 30 min',
    sections: [
      {
        title: 'Preparação (regras planejadas)',
        bullets: [
          'Grade 9×9 dividida em nove blocos 3×3.',
          'Alguns números já vêm preenchidos e não podem ser alterados.',
          'A dificuldade define a quantidade de números iniciais: Fácil, Médio ou Avançado.',
        ],
      },
      {
        title: 'Como jogar',
        bullets: [
          'Toque em uma casa vazia e escolha um número de 1 a 9 para preenchê-la.',
          'Cada linha, cada coluna e cada bloco 3×3 deve conter todos os números de 1 a 9 exatamente uma vez.',
          'Você pode usar marcas de rascunho para anotar possibilidades antes de confirmar.',
          'O jogo destaca conflitos e pode apontar casas com erro para facilitar a correção.',
        ],
      },
      {
        title: 'Resultado',
        text: 'A partida termina quando a grade estiver completa e sem conflitos. O tempo e o uso de dicas auxiliam na pontuação.',
      },
    ],
    tips: ['Procure casas em que só falta um número e depois use as marcas de rascunho para eliminar possibilidades.'],
  },
  'mercado-imobiliario': {
    id: 'mercado-imobiliario',
    name: 'Mercado Imobiliário',
    objective: 'Ser o último jogador com saldo positivo em moedas virtuais, comprando e administrando propriedades.',
    players: '2 a 6 jogadores',
    duration: '30 a 90 min',
    sections: [
      {
        title: 'Preparação (regras planejadas)',
        bullets: [
          'Tabuleiro em circuito com casas de propriedades, eventos, impostos e descanso.',
          'Cada jogador começa com saldo de 1.500, 2.000 ou 3.000 moedas virtuais, escolhido na preparação.',
          'As propriedades são divididas em grupos de cor; o primeiro turno é sorteado.',
        ],
      },
      {
        title: 'Como jogar',
        bullets: [
          'Role os dados e avance o número de casas correspondente.',
          'Ao parar em uma propriedade sem dono, você pode comprá-la pelo preço da carta ou deixá-la disponível.',
          'Ao parar em uma propriedade de outro jogador, pague o aluguel; com o grupo de cor completo, o aluguel dobra.',
          'Casas bônus e impostos alteram o saldo; casas de descanso e eventos têm efeitos próprios.',
          'Você pode construir melhorias para aumentar o aluguel, desde que tenha o grupo completo da cor.',
        ],
      },
      {
        title: 'Negociação e vitória',
        text: 'Jogadores podem propor trocas e vendas entre si na sua vez. Quem não conseguir pagar uma dívida vai à falência e sai do jogo. Vence o último jogador que continuar com saldo. As moedas são virtuais e não têm valor em dinheiro real.',
      },
      {
        title: 'Modos e níveis',
        text: 'Contra IA em três níveis, modo Local para 2 a 6 jogadores e salas online. A IA Avançada prioriza grupos de cor e administra melhor o saldo.',
      },
    ],
    tips: ['Formar um grupo de cor cedo costuma valer mais que comprar muitas propriedades isoladas.'],
  },
  'jornada-da-vida': {
    id: 'jornada-da-vida',
    name: 'Jornada da Vida',
    objective: 'Fazer boas escolhas ao longo do caminho e terminar a partida com mais riqueza em moedas virtuais.',
    players: '2 a 6 jogadores',
    duration: '20 a 60 min',
    sections: [
      {
        title: 'Preparação (regras planejadas)',
        bullets: [
          'Cada jogador começa em uma moeda virtual e percorre um caminho com casas numeradas.',
          'O jogo pode ser mais curto ou clássico, conforme a duração escolhida.',
          'As moedas são virtuais e não representam dinheiro real.',
        ],
      },
      {
        title: 'Como jogar',
        bullets: [
          'Gire a roleta para descobrir quantas casas avançar.',
          'Ao parar em casas de decisão, escolha entre caminhos como estudo ou trabalho, diferentes carreiras e opções de investimento.',
          'Casas de evento podem render ganhos, bônus de família ou despesas inesperadas.',
          'Casamentos, filhos e imóveis adicionam pontos e também alteram a renda mensal.',
        ],
      },
      {
        title: 'Vitória e modos',
        text: 'Ao final do caminho, compare o patrimônio acumulado: vence quem tiver o maior total. Empates são decididos por quem tiver mais pontos de família. Jogue contra a IA em três níveis, no modo Local ou em salas online.',
      },
    ],
    tips: ['Escolher uma carreira compatível com seus pontos fortes costuma render mais que mudar de área no meio do caminho.'],
  },
  'misterio-starker': {
    id: 'misterio-starker',
    name: 'Mistério Starker',
    objective: 'Descobrir as três cartas do envelope: o cômodo, a arma e o suspeito do crime.',
    players: '2 a 6 jogadores',
    duration: '20 a 45 min',
    sections: [
      {
        title: 'Preparação (regras planejadas)',
        bullets: [
          'O jogo tem cartas de suspeitos, armas e cômodos.',
          'Uma carta de cada tipo é separada em segredo no envelope do crime.',
          'As cartas restantes são distribuídas entre os jogadores; todos começam em um cômodo fixo.',
        ],
      },
      {
        title: 'Como jogar',
        bullets: [
          'Na sua vez, mova seu peão pelas casas do tabuleiro até um cômodo ou use um atalho secreto quando houver um.',
          'Ao entrar em um cômodo, faça uma sugestão com cômodo, arma e suspeito.',
          'Os outros jogadores, em sentido horário, devem mostrar uma carta que corresponda à sugestão, se tiverem alguma; você risca as cartas vistas no seu bloco de anotações.',
          'Quando achar que já sabe a resposta, vá até o cômodo certo e faça a acusação final.',
        ],
      },
      {
        title: 'Vitória e modos',
        text: 'Quem acusar corretamente as três cartas do envelope vence na hora. Quem errar fica impedido de acusar novamente e continua apenas sugerindo. Jogue contra a IA em três níveis, no modo Local ou em salas online.',
      },
    ],
    tips: ['Anote todas as cartas que você já viu e as que cada jogador deixou de mostrar: isso reduz as possibilidades rapidamente.'],
  },
  paciencia: {
    id: 'paciencia',
    name: 'Paciência Clássica',
    objective: 'Mover todas as cartas para as quatro fundações, em ordem de Ás a Rei e por naipe.',
    players: '1 jogador',
    duration: '5 a 15 min',
    sections: [
      {
        title: 'Preparação (regras planejadas)',
        bullets: [
          'Baralho padrão de 52 cartas.',
          'O tableau tem 7 colunas: a primeira recebe 1 carta, a segunda 2, e assim por diante até 7. Apenas a carta do topo de cada coluna fica virada para cima.',
          'As quatro fundações no topo começam vazias; o monte e o descarte ficam ao lado.',
          'O modo de compra pode ser de 1 carta ou 3 cartas por vez.',
        ],
      },
      {
        title: 'Como jogar',
        bullets: [
          'Mova cartas do tableau para montar sequências de cores alternadas em ordem decrescente (por exemplo, 7 vermelho sobre 8 preto).',
          'Pilhas em sequência já montadas podem ser movidas juntas.',
          'Leve Ases para as fundações e continue em ordem crescente e do mesmo naipe até o Rei.',
          'Toque no monte para virar cartas ao descarte; quando o monte acaba, o descarte é reaproveitado.',
          'Colunas vazias no tableau só podem receber um Rei.',
        ],
      },
      {
        title: 'Vitória',
        text: 'Você vence quando todas as 52 cartas estiverem nas quatro fundações, de Ás a Rei em cada naipe.',
      },
    ],
    tips: ['Evite esvaziar uma coluna cedo demais se ainda não tiver um Rei para colocá-la lá.'],
  },
  'paciencia-spider': {
    id: 'paciencia-spider',
    name: 'Paciência Spider',
    objective: 'Montar e remover oito sequências completas de Rei a Ás do mesmo naipe.',
    players: '1 jogador',
    duration: '10 a 30 min',
    sections: [
      {
        title: 'Preparação (regras planejadas)',
        bullets: [
          'São usados dois baralhos de 52 cartas (104 cartas).',
          'O tableau tem 10 colunas: as quatro primeiras recebem 6 cartas e as outras seis recebem 5. Apenas a carta do topo de cada coluna fica virada para cima.',
          'O jogo pode usar 1, 2 ou 4 naipes, conforme a dificuldade escolhida na preparação.',
          'As cartas restantes formam o monte de distribuição.',
        ],
      },
      {
        title: 'Como jogar',
        bullets: [
          'Mova cartas do mesmo naipe em ordem decrescente; grupos em sequência podem ser movidos juntos.',
          'Uma coluna vazia pode receber qualquer carta ou sequência.',
          'Toque no monte para distribuir uma nova carta virada para cima em cada coluna, quando houver coluna vazia o movimento é permitido.',
          'Quando uma coluna forma a sequência completa do Rei até o Ás do mesmo naipe, ela é removida automaticamente para a fundação.',
        ],
      },
      {
        title: 'Vitória',
        text: 'Você vence ao completar e remover as oito sequências. Se o monte acabar e não houver mais movimentos possíveis, a partida termina sem vitória.',
      },
    ],
    tips: ['Prefira mover sequências já formadas para liberar cartas viradas para baixo o quanto antes.'],
  },
  'desafio-diario': {
    id: 'desafio-diario',
    name: 'Desafio Diário',
    objective: 'Resolver o desafio do dia no menor tempo e com a maior pontuação para subir no ranking do clube.',
    players: '1 jogador',
    duration: '3 a 10 min',
    sections: [
      {
        title: 'Preparação (regras planejadas)',
        bullets: [
          'Todos os dias é gerado um desafio com regras e tabuleiro fixos, iguais para todos os jogadores.',
          'O formato pode ser Clássico ou Relâmpago, conforme a preparação.',
          'A pontuação é calculada por tempo, precisão e quantidade de dicas usadas.',
        ],
      },
      {
        title: 'Como jogar',
        bullets: [
          'O desafio combina uma sequência curta de tarefas de lógica, palavras ou raciocínio, explicadas antes de cada etapa.',
          'Você pode tentar novamente no mesmo dia, mas apenas a melhor pontuação entra no ranking.',
          'O ranking diário compara apenas as pontuações do desafio daquele dia.',
        ],
      },
      {
        title: 'Resultado',
        text: 'Cada desafio tem validade até a meia-noite do horário oficial do clube, quando um novo desafio é liberado. O resultado fica salvo no histórico do seu perfil.',
      },
    ],
    tips: ['Leia todas as regras do dia antes de começar: o desafio costuma ter uma regra especial que muda a estratégia.'],
  },
};

export function getGameRules(id: string): GameRules | null {
  return GAME_RULES[id] ?? null;
}

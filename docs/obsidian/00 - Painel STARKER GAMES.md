---
title: Painel STARKER GAMES
tags: [starker-games, moc, dashboard, segunda-memoria]
status: ativo
updated: 2026-12-21
---

# Painel Central — STARKER GAMES

> **Slogan:** JOGUE. CONECTE-SE. COMPITA.  
> **Posicionamento:** Clube digital premium de jogos, entretenimento, comunidade, desafios e competições (Web + Android em base única).

## Estado Atual e Próximo Passo

- **Ligar 4 e Reversi jogáveis (2026-12-21)** — dois clássicos de regras públicas adicionados ao clube, com código próprio em `src/games/` (sem copiar implementações de terceiros):
  - **Ligar 4:** tabuleiro 7×6, peças soltas por coluna, vitória em linha de quatro (horizontal, vertical ou diagonal), IA Fácil/Médio/Avançado, modos Contra IA e Local, salvar/retomar offline.
  - **Reversi:** tabuleiro 8×8 com quatro peças centrais, virada de peças cercadas, passe automático quando o rival não tem jogada, fim por tabuleiro cheio ou sem jogadas, IA Fácil/Médio/Avançado, modos Contra IA e Local, salvar/retomar offline.
  - Ambos com favicon/arte próprios (`GameArtThumb` e `GameCoverArt`), entradas no catálogo como **Disponível** e presença nas coleções (Reversi em Tabuleiro Clássico; Ligar 4 promovido em Puzzle & Arcade).
  - Validação visual em 360×800, 390×844 e 1280×800 sem cortes; 46 testes passando (`npm test`) e build de produção OK.

- **Navegação (2026-12-21)** — Notificações acessíveis pelo sino superior, com indicador de não lidas. Removido o atalho duplicado do menu lateral.

- **Ambiente do Ermeson (2026-12-21)** — master validada com Node 24, 29 testes aprovados e build concluído. Espelhamento configurado na subpasta STARKER GAMES do Vault local. Falta conferir a navegação no celular.

- **Etapas concluídas:** **Etapas 0 a 9** implementadas com testes unitários (29 testes passando), modo imersivo em tela cheia para jogos (estilo Clash Royale), arquitetura de cards modulares compactos em Home, Catálogo, Salas e Torneios, Super Jogo da Velha (Ultimate Tic-Tac-Toe) com tabuleiro ampliado para aproveitar toda a tela e Pontos e Quadrados com grades 3×3 a 6×6.
- **Tela cheia do Jogo da Velha (2026-12-20):** macro tabuleiro do Super Jogo da Velha agora ocupa a largura total e se estica verticalmente para preencher o espaço livre; cabeçalho e faixa de jogadores mais compactos; tabuleiro sem cortes em mobile, desktop e paisagem.
- **Tela cheia do Xadrez (2026-12-20):** tabuleiro ampliado para quase toda a largura e altura útil, peças de xadrez muito maiores, faixa de jogadores em dois cards com relógio e destaque do jogador da vez, e botões do HUD com alvos de toque de 40px e ícones maiores.
- **Dominó em tela cheia e correção Android (2026-12-20):** jogadores agora ficam sentados ao redor da mesa (humano embaixo; oponentes no topo, esquerda e direita conforme 2, 3 ou 4 jogadores); a corrente de pedras quebra linha e reduz os pips automaticamente conforme cresce, sem rolagem horizontal que escondia pedras no Android; mão, pips, assentos e botão do Monte foram ampliados e reposicionados para aproveitar toda a tela.
- **Damas e jogos de cartas (2026-12-20):** **Damas** jogável (capturas obrigatórias, IA em níveis) e o card **Cartas & Baralho** com 4 jogos jogáveis: **UNO Starker**, **Truco do Clube**, **21 Blackjack** e **Pares de 3**. **Ludo** e **Gamão** foram removidos do projeto a pedido do usuário (motores, tabuleiros, testes e integração).
- **Mesa 3D padrão + temas compráveis (2026-12-20):** todo jogo já abre em uma mesa 3D padrão (madeira nobre, perspectiva, brilho e profundidade). A Starker Store vende 4 temas alternativos (Imperial Ouro & Ébano, Mármore Nobre, Esmeralda e Neon Arena) comprados com moedas e equipados em Meu Inventário. A posse fica no aparelho (persistida em `localStorage`) e o tema aparece **somente na visão do jogador que comprou**; os demais continuam com o tema deles. Xadrez/Velha/Pontos ganham acabamento em madeira.
- **Cobrinha no Dominó (2026-12-20):** a corrente de pedras serpenteia em fileiras conectadas por pedras de curva, sem pontas soltas, como no modelo clássico; nas fileiras invertidas as pedras são espelhadas para manter o encaixe correto. A quantidade de pedras por fileira se adapta à largura da tela e os pips encolhem conforme a mesa enche.
- **Pontos e Quadrados em tela cheia (2026-12-20):** tabuleiro ampliado para quase toda a largura/altura útil (até 820px no desktop), com placar compacto em dois cards lado a lado (Você × Rival, placar em destaque e indicação de vez), linhas com área de toque ampliada, caixas com textura alternada e preenchimento em gradiente ao serem conquistadas.
- **Menu Jogos (2026-12-20):** catálogo reorganizado em **10 cards de coleções** — Tabuleiro Clássico, Cartas & Baralho, Retrô & Videogames Antigos, Lógica & Raciocínio, Diversos & Arena, Festa & Blefe, Palavras, Puzzle & Arcade, Imobiliário & Negócios e Duelos Solo — com **39 títulos no roadmap** (11 jogáveis: Dominó, Xadrez, Jogo da Velha, Pontos e Quadrados, Damas, Reversi, Ligar 4, UNO Starker, Truco, 21 Blackjack e Pares de 3), contagem de jogadores, modalidades Solo/Local/Online/Ranking, busca por jogo ou coleção e filtro Online/Offline. Cada card exibe **2 jogos em prévia** com o botão **Ver todos os jogos** para expandir a coleção completa.
- **Regras antes da partida (2026-12-20):** modo, jogadores, nível da IA (Fácil / Médio / Avançado), grade, relógio, meta e variante são escolhidos no modal antes do jogo começar; dentro da partida não existem mais controles que trocam a regra e reiniciam o jogo. Tabuleiros responsivos ocupam a tela cheia sem corte.
- **Partidas configuráveis (2026-12-20):** o modal de cada jogo permite escolher o modo (Contra IA / Local / Sala Online) e a **quantidade de jogadores**; o Dominó já roda com **2, 3 ou 4 jogadores** (você contra 1 a 3 IAs) com placar por assento. Os jogos abrem em tela cheia imersiva. Futuros jogos podem declarar outras contagens (5, 6...) apenas nos dados.
- **Navegação Jogos (2026-12-20):** cada card de coleção abre uma tela própria em `/jogos/:collectionId` com todos os jogos daquela coleção; o botão voltar não empilha histórico e, no Android, volta pelas telas até a Home, avisa na primeira pressão e sai do app na segunda (plugin `@capacitor/app`), sem retornar ao login.
- **Entrega anterior (2026-12-20):** Home enxuta com 3 blocos principais — **Continue Jogando** (modal com todas as partidas salvas para retomar de onde parou), **Amigos Online** (card que leva à comunidade) e **Jogos Populares** (caixa que abre todos os jogos populares). Removidos da Home os cards da Copa Clube Starker (Dominó & Xadrez, inclusive o slide do banner de destaque) e da Loja do App & Cosméticos (a loja continua acessível pelo menu e rota `/loja`). Ordem da Home definida pelo usuário: **Continue Jogando → Jogos Populares → Amigos Online**.
- **Build e Testes verificados:**
  - `npm test` passou com código `0` (46 testes unitários em `tests/games/` e `tests/offline/`, `46 pass`, `0 fail`).
  - `npm run build` (`tsc -b && vite build`) passou com código `0` (`dist/` gerado com sucesso).
- **Publicação no GitHub (2026-12-17):**
  - Repositório público criado em `https://github.com/todossaodigitais/starker-games` (branch `master`, remoto `origin`).
  - `scripts/sync-obsidian.mjs` passou a resolver o caminho do Vault com `os.homedir()`, mantendo compatibilidade com `STARKER_OBSIDIAN_DIR`.
- **Próximo passo imediato para a próxima IA / Usuário:**
  1. Compartilhar o repositório `https://github.com/todossaodigitais/starker-games` com a pessoa desejada (ou adicionar como colaboradora, se preferir mantê-lo privado).
  2. Testar visualmente a interface em cards e o modo imersivo de tela cheia no servidor local (`npm run dev`).
  3. Quando o usuário solicitar, instalar `@capacitor/android`, executar `npx cap add android` e `npx cap sync android` para empacotar o APK/AAB no Android Studio.
- **Política de GitHub:** **NÃO** fazer push para o GitHub automaticamente; aguardar pedido explícito do usuário. O push de 2026-12-17 foi autorizado explicitamente pelo usuário.

---

## Mapa de Conhecimento (Segunda Memória)

1. [[01 - Prompt Master e Visao]] — Missão, experiências Online/Offline, regras legais e restrições absolutas.
2. [[02 - Identidade Visual e Marca]] — Logotipo oficial, 4 versões da marca, paleta `#0A183D` / `#D4A94F`, tipografia `Montserrat` + `Poppins` e direção de arte.
3. [[03 - Arquitetura e Stack]] — React, TypeScript, Vite, Tailwind CSS, React Router, Capacitor Android e organização modular em `src/`.
4. [[04 - Plano de Etapas e Checklist]] — Progresso detalhado das Etapas 1 a 9.
5. [[05 - Registro de Alteracoes (Changelog)]] — Log cronológico de cada entrega, arquivos alterados e validações.
6. [[06 - Protocolo de Continuidade entre IAs]] — Como Gemini, Claude, Codex e outras IAs devem ler e atualizar esta memória.

---

## Arquivos de Entrada para IAs na Raiz do Repositório

- `CLAUDE.md` + `.claude/rules/` — Instruções otimizadas para Claude / Claude Code.
- `GEMINI.md` — Instruções para Gemini / Antigravity.
- `AGENTS.md` — Padrão universal para agentes de código.
- `scripts/sync-obsidian.mjs` — Sincroniza `docs/obsidian/` para o Obsidian Vault do usuário (`npm run sync:obsidian`).

---
title: Registro de Alterações (Changelog)
tags: [starker-games, changelog, historico, handoff]
updated: 2026-12-17
---

# Registro de Alterações — STARKER GAMES

Voltar ao [[00 - Painel STARKER GAMES]] | Ver [[04 - Plano de Etapas e Checklist]].

> **Instrução para todas as IAs:** Toda alteração concluída deve ganhar uma nova entrada com data, resumo, arquivos tocados, testes executados e próximo passo.

---

## [2026-12-17] Sessão 4 — Publicação do Repositório no GitHub

### O que foi feito
- **Primeiro commit real do projeto:** os 79 arquivos do projeto (código, testes, documentação, assets e scripts) foram versionados no commit `cd73f89` na branch `master`.
- **Repositório público criado:** `https://github.com/todossaodigitais/starker-games` (remoto `origin` configurado).
- **Higiene do repositório:** `.gitignore` atualizado para ignorar `.obsidian/`, `*.tsbuildinfo` e `.claude/settings.local.json`; revisão confirmou que nenhum token, `.env` ou `node_modules` foi versionado.
- **Portabilidade do script de sync:** `scripts/sync-obsidian.mjs` agora usa `os.homedir()` em vez de caminho fixo `C:\Users\franj\...`, respeitando `STARKER_OBSIDIAN_DIR` quando definido.

### Arquivos alterados
- `.gitignore`
- `scripts/sync-obsidian.mjs`
- `docs/obsidian/00 - Painel STARKER GAMES.md`
- `docs/obsidian/05 - Registro de Alteracoes (Changelog).md`

### Validações executadas
- `npm test` — 24 testes passando, 0 falhas.
- `npm run build` — build de produção concluído com sucesso.
- `npm run sync:obsidian` — 7 notas sincronizadas.
- Push para `origin/master` concluído via GitHub CLI (`gh`).

### Próximo passo recomendado
- Compartilhar `https://github.com/todossaodigitais/starker-games` com a pessoa desejada.
- Quando autorizado, empacotar a versão Android com Capacitor.

---

## [2026-12-03] Sessão 3 — Reformulação Mobile-First dos Jogos e Cards Modulares

### O que foi feito
- **Tela de Jogo Imersiva em Tela Cheia (`AppLayout.tsx` e `src/pages/GamePlayPage.tsx`):**
  - Implementado modo imersivo nativo para as partidas (`/jogar/:slug`): barra lateral e barra de navegação inferior ocultadas durante o jogo ativo, liberando 100% da tela real para o tabuleiro (estilo jogos mobile modernos tipo Clash Royale).
  - Desenvolvido HUD superior minimalista de jogo com botão de saída segura, título do jogo, turno, cronômetro e botão de opções.
  - Adicionado Modal de Menu e Opções (com estatísticas offline, histórico de lances e botões de reinício e denúncia) e Modal de Confirmação de Saída com salvamento local.
- **Componente de Arte Visual dos Jogos (`src/components/games/GameArtThumb.tsx`):**
  - Ilustrações SVG vetoriais exclusivas e elegantes na paleta oficial para Xadrez (Cavalo em degradê dourado), Dominó (pedras 6-6 e 5-4 em perspectiva chanfrada), Jogo da Velha, Pontos e Quadrados, Damas e Truco.
- **Modal de Ação Rápida dos Jogos (`src/components/games/GameActionModal.tsx`):**
  - Modal interativo ao clicar em qualquer jogo permitindo selecionar: "Contra a IA (Offline)", "2 Jogadores Local (no mesmo aparelho)" ou "Criar Sala Online".
- **Home com Cards Essenciais (`src/pages/HomePage.tsx`):**
  - Reformulada com cards objetivos: Destaque Topo compacto, Card "Continue Jogando", Card "Explore Torneios (Starker Arena)", Seção "Jogos Populares" em grid de cards quadrados com ilustrações marcantes, Card "Amigos Online" horizontal e Card "Loja do App".
  - Removidas da Home as salas duplicadas (já presentes no menu dedicado) e evolução (centralizada no Perfil).
- **Catálogo de Jogos em Cards Quadrados (`src/pages/GamesCatalogPage.tsx`):**
  - Substituição dos blocos compridos de texto por grid de cards quadrados compactos com artes visuais de cada jogo e acionamento do Modal de Ação Rápida.
- **Salas e Torneios Padronizados (`src/online/RoomsLobbyPage.tsx` e `src/tournaments/StarkerArenaPage.tsx`):**
  - Removido formulário gigante fixo do topo em Salas, substituído por cards limpos de ação ("Criar Nova Sala" via Modal e "Entrar por Código/Link Privado"), com filtros rápidos e lista compacta.
  - Adicionada entrada rápida por código em Torneios Privados na Starker Arena.
- **Mesa de Dominó de 4 Lugares & Sem Rolagem (`src/components/games/DominoBoard.tsx`):**
  - Eliminada a rolagem vertical da partida; a mesa de feltro verde esmeralda com borda de madeira nobre ocupa 100% da viewport real.
  - Implementada disposição de 4 posições de clube: Oponente Norte (IA Starker) com pedras de costas e pontos; vagas de duplas nas laterais (Oeste/Leste) e monte de compras gráfico interativo.
  - Pedras do jogador reduzidas a proporções elegantes com elevação fluida ao passar o mouse ou tocar (`hover:-translate-y-4 hover:shadow-2xl`).
  - Jogadas com 1 clique quando só há uma ponta válida e botões flutuantes compactos `[◀ Esq] [Dir ▶]` quando a pedra pode ser jogada em ambas as pontas.
  - Centro da mesa com esteira ampla das pedras jogadas e marcadores iluminados nas pontas livres.
- **Super Jogo da Velha / Ultimate Tic-Tac-Toe (`src/games/ultimateTicTacToeEngine.ts` e `TicTacToeBoard.tsx`):**
  - Implementado o modo avançado com 9 mini tabuleiros dentro de um tabuleiro macro 3×3 (81 células).
  - Regra oficial: o lance em uma célula do mini tabuleiro restringe o próximo jogador ao quadrante correspondente.
  - IA adaptativa para o Super Jogo e 4 testes unitários automatizados em `tests/games/ultimateTicTacToe.test.ts`.
- **Pontos e Quadrados com Tamanho Expansível (`DotsAndBoxesBoard.tsx`):**
  - Adicionado seletor de grade permitindo partidas em 3×3 Rápido, 4×4 Clássico, 5×5 Estratégico e 6×6 Mestre.

### Validações executadas
- `npm run typecheck`: 0 erros de TypeScript.
- `npm test`: 24 testes unitários passando (`0 fail`, `24 pass`).
- `npm run build`: `dist/` gerado com sucesso em 7.49s.

---

## [2026-12-02] Sessão 2 — Suíte de Testes Automatizados dos Motores e Etapa 9

### O que foi feito
- **Etapa 9 — Suíte de Testes Unitários dos Motores (`npm test`):**
  - Criados testes unitários automatizados em `tests/games/` e `tests/offline/` utilizando o test runner nativo do Node 22 com suporte a TypeScript:
    - `tests/games/ticTacToe.test.ts`: 4 testes (vitória em linha/coluna/diagonal, empate, IA lances de vitória e bloqueio imediato).
    - `tests/games/dotsAndBoxes.test.ts`: 4 testes (estado inicial, alternância de turno, captura de caixa com turno extra, IA priorizando captura imediata).
    - `tests/games/domino.test.ts`: 5 testes (distribuição das 28 pedras, soma de pips da mão, jogadas nas pontas da mesa, compra no monte e jogo trancado por passes duplos).
    - `tests/games/chess.test.ts`: 3 testes (tabuleiro inicial e 20 lances legais brancos, lance e4 com en passant target, proteção do rei contra auto-xeque).
    - `tests/games/checkers.test.ts`: 2 testes (12 peças de cada lado, lances válidos de abertura).
    - `tests/offline/offlineStorage.test.ts`: 2 testes (gravação e recuperação de estatísticas offline, salvar e restaurar partida em andamento).
  - Adicionado script `"test"` no `package.json` executando os 20 testes unitários.
- **Auditoria de Responsividade:**
  - Verificada a estrutura de `AppLayout.tsx`, suportando Desktop (`1440px` com Sidebar fixa), Tablet (`768px`) e Mobile/Android (`375px` com Bottom Navigation de 5 itens e safe-area-insets).

### Validações executadas
- `npm test`: 20 testes executados e aprovados com sucesso (`0 fail`, `20 pass`, duração ~470ms).
- `npm run build`: passou com código de saída `0` (`dist/` gerado com sucesso em 4.86s).

### Próximo passo para a próxima sessão / IA
- Inicialização e sincronização do projeto nativo Android (`@capacitor/android` + `npx cap add android` + `npx cap sync android`) assim que o usuário desejar gerar o APK/AAB ou testar no Android Studio.

---

## [2026-12-02] Sessão 1 (Parte 2) — Implementação Completa das Etapas 3 a 8

### O que foi feito
- **Etapa 3 — Jogos Offline e Motores Reais:**
  - `src/offline/offlineStorage.ts`: persistência em `localStorage` para salvar/retomar partidas em andamento e gravar estatísticas reais por jogo.
  - `src/games/dotsAndBoxesEngine.ts` + `src/components/games/DotsAndBoxesBoard.tsx`: Pontos e Quadrados (3×3 e 4×4, captura múltipla, turno extra, 2P local e IA).
  - `src/games/dominoEngine.ts` + `src/components/games/DominoBoard.tsx`: Dominó completo (28 pedras, monte, passe, jogo fechado e IA local, metas 50/100).
  - `src/games/chessEngine.ts` + `src/components/games/ChessBoard.tsx`: Xadrez com validação legal (incluindo roque, en passant, promoção, xeque, xeque-mate, afogamento), relógios 5+0 / 10+0 e IA local.
  - `src/components/games/TicTacToeBoard.tsx` e `src/pages/GamePlayPage.tsx` refatorada com placar, histórico, salvamento local e estatísticas offline.
- **Etapa 4 — Salas, Lobby, Comunidade e Perfil:**
  - `src/online/RoomsLobbyPage.tsx`: criação completa de salas + Lobby modal com participantes, vagas, botão Pronto e Chat demonstrativo.
  - `src/community/CommunityFriendsPage.tsx`: solicitações pendentes, adição por `#tag`, chat direto demonstrativo, perfil público, bloqueio e denúncia.
  - `src/profile/ProfileProgressionPage.tsx`: XP, títulos equipáveis, medalhas e leitura real das estatísticas offline.
- **Etapa 5 — Loja, Inventário, Anúncios e Premium:**
  - `src/store/StarkerStorePage.tsx`: 10 categorias da Starker Store, pré-visualização, compra com moedas virtuais, aba Inventário e fluxo voluntário de anúncio recompensado (5s).
  - `src/premium/StarkerPremiumPage.tsx`: apresentação e tabela comparativa Plano Gratuito vs Premium.
- **Etapas 6, 7 e 8 — Arena, Carteira/P2P, Security, Admin, Configurações e Institucional:**
  - `src/tournaments/StarkerArenaPage.tsx`: criação de torneios, chaveamento visual (Quartas, Semifinal, Final, Campeão) e rankings.
  - `src/wallet/StarkerWalletPage.tsx`: 3 pilares separados (moedas virtuais vs saldo financeiro desativado vs conformidade), protótipos visuais Pix e prévia P2P bloqueada para dinheiro real.
  - `src/security/StarkerSecurityPage.tsx`: registro demonstrativo de denúncias, trilha auditável e revisão justa.
  - `src/admin/SuperAdminPage.tsx`: Dashboard + 10 módulos administrativos + controle por nível de acesso (`Admin Master` vs `Moderação`).
  - `src/settings/SettingsFullPage.tsx`, `src/notifications/NotificationsPage.tsx`, `src/pages/InstitutionalPortalPage.tsx` e `src/components/brand/SplashScreen.tsx` (onboarding de primeiro acesso + login/cadastro/recuperação demo).
  - Removido arquivo temporário `src/pages/SectionHubPages.tsx` e atualizadas rotas em `src/routes/AppRoutes.tsx`.

### Validações executadas
- `npm run build` (`tsc -b && vite build`): passou com exit code `0` (`1679 modules transformed`, `dist/` gerado em `14.68s`).

### Próximo passo para a próxima sessão / IA (Etapa 9)
- Revisão final visual em navegador (375px / 768px / 1024px / 1440px), testes unitários dos motores em `src/games/` e, quando autorizado pelo usuário, inicialização Android nativa com `@capacitor/android`.

---

## [2026-12-01] Sessão 1 (Parte 1) — Base do Projeto, Segunda Memória Multi-IA, Design System, Home e Catálogo (Etapas 0, 1 e 2)

### O que foi feito
- Criada Segunda Memória em `docs/obsidian/` (`00` a `06`) + `CLAUDE.md`, `.claude/rules/`, `GEMINI.md`, `AGENTS.md` e `scripts/sync-obsidian.mjs`.
- Configurada base React + TypeScript + Vite + Tailwind + React Router + Capacitor, identidade oficial (`starker-logo-oficial.png`, `StarkerLogo.tsx`, `tokens.css`), `AppLayout.tsx`, `HomePage.tsx` e `GamesCatalogPage.tsx`.
- `npm run build` passou com código `0` (`1660 modules transformed`).

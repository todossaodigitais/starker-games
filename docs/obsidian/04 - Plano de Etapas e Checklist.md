---
title: Plano de Etapas e Checklist
tags: [starker-games, roadmap, checklist, etapas]
updated: 2026-12-21
---

# Plano de Etapas (Prompt Master Seção 30)

Voltar ao [[00 - Painel STARKER GAMES]] | Ver [[05 - Registro de Alteracoes (Changelog)]].

## Etapa 0 — Preparação e Segunda Memória Multi-IA
- [x] Estrutura de segunda memória em `docs/obsidian/`
- [x] Arquivos de continuidade para IAs (`CLAUDE.md`, `.claude/rules/`, `AGENTS.md`, `GEMINI.md`)
- [x] Script de sincronização para o Obsidian Vault do usuário (`scripts/sync-obsidian.mjs`)
- [x] Inicialização React + TypeScript + Vite + Tailwind + React Router + Capacitor config

## Etapa 1 — Identidade e Design System
- [x] Logotipo oficial integrado (`src/assets/brand/starker-logo-oficial.png` e `public/brand/starker-logo-oficial.png`) + 4 versões no componente `StarkerLogo`
- [x] Ícone SVG e favicon configurados com tema `#0A183D` (`public/brand/starker-icon.svg`)
- [x] Paleta oficial e tipografia (`Montserrat` + `Poppins`) aplicadas em `src/styles/tokens.css` e `src/styles/index.css`
- [x] Biblioteca base de componentes UI (`Button`, `Card`, `Badge`, `Avatar`, `Modal`, `EmptyState`, `LoadingState`, `ErrorState`, `OfflineBanner`)
- [x] Layout principal responsivo (`AppLayout`: Sidebar Desktop + Topbar + Bottom Nav Android com 5 itens + Drawer Mobile)
- [x] Splash Screen e Primeiro Acesso interativo (`SplashScreen.tsx`: Splash, Onboarding de perfil/favoritos, Login/Cadastro/Recuperação demonstrativos)

## Etapa 2 — Home e Navegação
- [x] Home completa (`HomePage`: Banner carrossel, Continue jogando, Jogos populares, Salas abertas, Amigos online, Starker Arena, Minha evolução, Loja em destaque, Novidades + Modal de criação de sala)
- [x] Home enxuta (2026-12-20): Continue Jogando com lista de partidas salvas, Amigos Online como card principal e Jogos Populares em caixa clicável; removidos os cards da Copa Clube Starker e da Loja de Cosméticos da Home
- [x] Tela dedicada por coleção de jogos (2026-12-20): rota `/jogos/:collectionId`, prévia de 2 jogos no catálogo, botão voltar sem histórico infinito e fluxo de saída do Android com aviso na Home
- [x] Menu Jogos em cards de coleções (2026-12-20): 10 coleções (Tabuleiro Clássico, Cartas & Baralho, Retrô & Videogames Antigos, Lógica & Raciocínio, Diversos & Arena, Festa & Blefe, Palavras, Puzzle & Arcade, Imobiliário & Negócios e Duelos Solo), com 39 títulos, contagem de jogadores, modalidades e filtros de busca Online/Offline; cada card mostra 2 jogos em prévia com "Ver todos os jogos" para expandir
- [x] Catálogo de Jogos completo (`GamesCatalogPage`: busca, categorias, filtros Online/Offline, status Disponível / Em breve / Em desenvolvimento, ações Jogar e Criar Sala)
- [x] Todas as rotas das 10 áreas principais + Premium + Security + Institucional + Super Admin conectadas em `src/routes/AppRoutes.tsx`

## Etapa 3 — Jogos (Motores e Interfaces)
- [x] Interface padrão de partida (`GamePlayPage`: placar, turnos, cronômetro, histórico, denúncia e modal de resultado)
- [x] Jogo da Velha funcional (`ticTacToeEngine.ts` + `TicTacToeBoard.tsx`: Offline vs IA e 2 jogadores local)
- [x] Pontos e Quadrados funcional (`dotsAndBoxesEngine.ts` + `DotsAndBoxesBoard.tsx`: Offline vs IA e 2 jogadores local, tabuleiros 3×3 e 4×4)
- [x] Dominó jogável (`dominoEngine.ts` + `DominoBoard.tsx`: 28 pedras, compra do monte, passe, IA local e metas 50/100)
- [x] Xadrez jogável (`chessEngine.ts` + `ChessBoard.tsx`: lances legais, roque, en passant, xeque/xeque-mate, relógios 5+0 / 10+0 e IA local)
- [x] Persistência local de partidas e estatísticas offline (`src/offline/offlineStorage.ts`)
- [x] Damas jogável (2026-12-20): tabuleiro 8×8 limpo, captura obrigatória, IA Fácil/Médio/Avançado e modos IA/Local
- [x] Cartas & Baralho jogáveis (2026-12-20): UNO Starker, Truco do Clube, 21 Blackjack e Pares de 3 com motores próprios em `src/games/` e IA
- [x] Mesa de Dominó para 2 a 4 jogadores contra IA (2026-12-20): assentos com mão e placar próprios, turnos sequenciais das IAs, regra de jogo fechado por número de assentos e seleção de quantidade no modal do jogo
- [x] Modal de jogo configurável (2026-12-20): escolha de modo (IA / Local / Online) e quantidade de jogadores por modo, enviada à partida por `?modo=` e `?jogadores=`
- [x] Regras definidas antes da partida (2026-12-20): nível da IA, grade de Pontos e Quadrados, relógio de Xadrez, meta de Dominó e variante do Jogo da Velha no modal; controles de regra removidos de dentro da partida
- [x] Níveis de IA Fácil / Médio / Avançado (2026-12-20) no Jogo da Velha (incluindo Super Velha), Pontos e Quadrados, Xadrez e Dominó
- [x] Tabuleiros responsivos em tela cheia (2026-12-20): Xadrez, Jogo da Velha, Super Velha e Pontos e Quadrados escalam ao espaço disponível sem corte
- [x] Ligar 4 jogável (2026-12-21): `connectFourEngine.ts` + `ConnectFourBoard.tsx` com tabuleiro 7×6, detecção de quatro em linha, IA Fácil/Médio/Avançado, modos IA/Local, salvar/retomar e resultado
- [x] Reversi jogável (2026-12-21): `reversiEngine.ts` + `ReversiBoard.tsx` com tabuleiro 8×8, virada de peças, passe automático, fim de partida, IA Fácil/Médio/Avançado, modos IA/Local, salvar/retomar e resultado
- [x] Regras para todos os 39 jogos (2026-12-21): `src/data/gameRules.ts` + `GameRulesModal.tsx`, com acesso no modal de preparação, no cabeçalho da partida, no menu e no painel de jogos em desenvolvimento
- [x] Modal de preparação padronizado em todos os jogos (2026-12-21): modos, jogadores, níveis de IA por jogo, regras extras e salas; jogos indisponíveis exibem controles desabilitados com aviso do roadmap
- [x] Jogos de cartas com níveis de IA e modo Local (2026-12-21): UNO, Truco e Pares de 3 com Fácil/Médio/Avançado e hot-seat
- [x] Correção dos bugs de clique (2026-12-21): remoção de transforms de hover/active em clicáveis de tabuleiros e cartas
- [x] Catálogo com nomes neutros e 39 itens (2026-12-21): Reversi, Ligar 4, Clássicos 32 Bits/3D/64 Bits/16 Bits/Arcade, Mercado Imobiliário, Jornada da Vida e Mistério Starker

## Etapa 4 — Comunidade e Salas
- [x] Sistema completo de Salas e Lobby (`src/online/RoomsLobbyPage.tsx`: criação completa com senha opcional/regras/tempo e Lobby com chat demonstrativo, convite e botão Pronto)
- [x] Comunidade e Amigos (`src/community/CommunityFriendsPage.tsx`: solicitações pendentes, adição por tag, mensagens demonstrativas, perfil público, bloqueio e denúncia)
- [x] Perfil, Níveis, XP, Medalhas, Títulos equipáveis e Estatísticas Offline (`src/profile/ProfileProgressionPage.tsx`)

## Etapa 5 — Monetização Virtual
- [x] Mesa 3D padrão + temas cosméticos (2026-12-20): mesa 3D Clássica por padrão (`Game3DTable`), 4 temas alternativos na loja comprados com moedas, posse por jogador persistida e aplicação apenas na visão de quem comprou
- [x] Starker Store (`src/store/StarkerStorePage.tsx`: 10 categorias, raridade, pré-visualização e compra com moedas virtuais)
- [x] Inventário funcional (equipar moldura/tema refletindo no estado do usuário)
- [x] Anúncios recompensados voluntários (simulação com barra de progresso 5s e histórico)
- [x] Starker Premium (`src/premium/StarkerPremiumPage.tsx`: tabela comparativa Gratuito vs Premium)

## Etapa 6 — Starker Arena
- [x] Página principal e criação de Torneios (`src/tournaments/StarkerArenaPage.tsx`)
- [x] Chaveamento visual (Quartas, Semifinal, Final, Campeão) e Rankings do clube

## Etapa 7 — Financeiro Demonstrativo e Segurança
- [x] Starker Wallet e Competição P2P demonstrativa (`src/wallet/StarkerWalletPage.tsx`: 3 pilares separados, protótipo Pix depósito/saque, comprovante modelo e regulamento P2P bloqueado para dinheiro real)
- [x] Starker Security completo (`src/security/StarkerSecurityPage.tsx`: denúncia por categorias, trilha auditável e garantia de revisão/contestação)

## Etapa 8 — Super Admin, Notificações, Configurações e Institucionais
- [x] Painel Super Admin separado (`src/admin/SuperAdminPage.tsx`: Dashboard + 10 módulos + controle por perfil Master vs Moderação)
- [x] Central de Notificações (`src/notifications/NotificationsPage.tsx`)
- [x] Configurações completas (`src/settings/SettingsFullPage.tsx`: offline, som, push, idioma, 2FA visual, proteção infantil e exclusão LGPD demo)
- [x] Portal Institucional (`src/pages/InstitutionalPortalPage.tsx`: Apresentação, Sobre, Como funciona, FAQ, Termos & Privacidade, Contato)

## Etapa 9 — Revisão Final e Qualidade
- [x] Testes automatizados unitários dos motores de jogo (`src/games/`) e persistência offline (20 testes passando via Node nativo)
- [x] Auditoria de responsividade e layout (Desktop 1440px, Tablet 768px e Mobile/Android 375px com Bottom Nav 5 itens)
- [ ] Empacotamento Android nativo Capacitor (`@capacitor/android`, `npx cap add android` e `npx cap sync`) quando solicitado pelo usuário

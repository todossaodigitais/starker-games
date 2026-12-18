---
title: Arquitetura e Stack Tecnológica
tags: [starker-games, arquitetura, react, capacitor, android]
updated: 2026-12-01
---

# Arquitetura e Stack — STARKER GAMES

Voltar ao [[00 - Painel STARKER GAMES]] | Ver [[02 - Identidade Visual e Marca]].

## Stack Principal (Base Única Web + Android)
- **Frontend:** React + TypeScript + Vite
- **Estilização:** Tailwind CSS v4 + CSS Design Tokens (`src/styles/tokens.css`)
- **Roteamento:** React Router (`react-router-dom`)
- **Ícones:** Lucide React (`lucide-react`) — sempre ícones SVG limpos, nunca emojis como ícones de UI
- **Android Nativo:** Capacitor (`@capacitor/core`, `@capacitor/cli`), configurado em `capacitor.config.ts` (`com.starkergames.app`, `webDir: 'dist'`) para geração futura de APK/AAB.

## Organização Modular (`src/`)
Conforme Seção 27 do Prompt Master:
- `assets/` — Logotipo oficial e mídias da marca
- `styles/` — Tokens oficiais, tema, utilitários e tipografia
- `components/` — Biblioteca UI reutilizável (`ui/`, `brand/`, `feedback/`)
- `layouts/` — `AppLayout` (Sidebar Desktop + Topbar + Bottom Nav Android + Menu complementar)
- `routes/` — Definição centralizada de rotas e navegação
- `pages/` — Páginas orquestradoras (Home, Catálogo, Primeiro Acesso, Institucionais, etc.)
- `hooks/` — Hooks reutilizáveis (`useOnlineStatus`, `useLocalStorageState`, etc.)
- `services/` — Camada de dados demonstrativos, persistência local e contratos futuros de API
- `games/` — Motores de regras puros separados da UI (Dominó, Xadrez, Jogo da Velha, Pontos e Quadrados, catálogo)
- `offline/` — Persistência local, estatísticas offline e partidas salvas
- `online/` — Salas, lobby, matchmaking demonstrativo
- `community/` — Amigos, chat demonstrativo, perfis públicos
- `profile/` — Níveis, XP, medalhas, títulos e conquistas
- `store/` — Loja virtual, inventário, moedas virtuais, anúncios recompensados
- `premium/` — Planos Starker Premium
- `tournaments/` — Starker Arena (torneios, chaveamento, rankings)
- `wallet/` — Carteira demonstrativa + preparação P2P (desativado para dinheiro real)
- `security/` — Starker Security e central de denúncias
- `admin/` — Painel Super Admin separado
- `notifications/` — Central de notificações Web/Android
- `settings/` — Configurações de conta, som, tema, LGPD e segurança

## Regras Arquiteturais
1. Motores de jogo (`src/games/`) nunca importam componentes React nem lógica financeira.
2. Camada financeira demonstrativa (`src/wallet/`) totalmente isolada de moedas virtuais (`src/store/`).
3. Navegação adaptativa real:
   - **Desktop:** Menu lateral + barra superior completa.
   - **Mobile / Android:** Navegação inferior fixa com 5 abas (`Início`, `Jogos`, `Salas`, `Torneios`, `Perfil`) + acesso rápido às demais áreas.

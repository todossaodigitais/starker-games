---
title: Painel STARKER GAMES
tags: [starker-games, moc, dashboard, segunda-memoria]
status: ativo
updated: 2026-12-17
---

# Painel Central — STARKER GAMES

> **Slogan:** JOGUE. CONECTE-SE. COMPITA.  
> **Posicionamento:** Clube digital premium de jogos, entretenimento, comunidade, desafios e competições (Web + Android em base única).

## Estado Atual e Próximo Passo

- **Etapas concluídas:** **Etapas 0 a 9** implementadas com testes unitários (24 testes passando), modo imersivo em tela cheia para jogos (estilo Clash Royale), arquitetura de cards modulares compactos em Home, Catálogo, Salas e Torneios, Super Jogo da Velha (Ultimate Tic-Tac-Toe) e Pontos e Quadrados com grades 3×3 a 6×6.
- **Build e Testes verificados:**
  - `npm test` passou com código `0` (24 testes unitários em `tests/games/` e `tests/offline/`, `24 pass`, `0 fail`).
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

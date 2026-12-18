# CLAUDE.md — Guia de Continuidade para Claude / Claude Code

Este repositório pertence ao projeto **STARKER GAMES** (*"JOGUE. CONECTE-SE. COMPITA."*).
Este arquivo foi criado especificamente para que o **Claude** (e outras IAs compatíveis com `CLAUDE.md` / `.claude/rules/`) consiga retomar o desenvolvimento exatamente de onde a sessão anterior parou, com contexto completo e sem retrabalho.

## 1. Primeira Leitura Obrigatória ao Iniciar uma Sessão

Antes de propor ou alterar código, leia nesta ordem:
1. `docs/obsidian/00 - Painel STARKER GAMES.md` — Estado atual do projeto, etapa ativa e próximo passo imediato.
2. `docs/obsidian/04 - Plano de Etapas e Checklist.md` — Checklist detalhado das 9 Etapas do Prompt Master.
3. `docs/obsidian/05 - Registro de Alteracoes (Changelog).md` — Histórico cronológico do que já foi implementado, testado e verificado.
4. `docs/obsidian/01 - Prompt Master e Visao.md` — Regras de negócio, restrições legais e escopo oficial.

## 2. Regras Inegociáveis do Projeto

- **Identidade oficial:** Nome `STARKER` / `STARKER GAMES`, slogan `JOGUE. CONECTE-SE. COMPITA.`.
- **Paleta oficial:** Azul-marinho profundo `#0A183D` (predominante), Azul-escuro `#0F2A5A`, Dourado `#D4A94F`, Dourado claro `#F5D37A`, Branco `#FFFFFF`, Cinza azulado `#A9B4C7`, Verde `#22C55E`, Vermelho `#EF4444`.
- **Tipografia:** `Montserrat` (títulos e marca) + `Poppins` (textos, botões, interface).
- **Estilo:** Clube premium de jogos — **NUNCA** criar visual de cassino, roletas, caça-níqueis ou estética infantil exagerada.
- **Financeiro / Moedas:** Moedas virtuais ≠ dinheiro real. Não ativar pagamentos reais, custódia, apostas ou saques reais nesta fase. Todas as telas financeiras e P2P são demonstrativas/estruturais.
- **Base única Web + Android:** Nunca separar Web e Android em projetos independentes. Tudo vive na mesma base React + TypeScript + Vite + Capacitor.
- **Offline-first nos jogos locais:** Motores de regras dos jogos separados da interface (`src/games/`), permitindo jogar contra IA ou local sem servidor.
- **Dados de demonstração:** Sempre rotular dados fictícios claramente como demonstração. Nenhum botão pode ficar sem ação.

## 3. Regra da Segunda Memória (Obsidian)

**Ao concluir qualquer alteração significativa no projeto, você DEVE:**
1. Atualizar `docs/obsidian/04 - Plano de Etapas e Checklist.md` marcando itens concluídos (`[x]`).
2. Registrar uma nova entrada datada em `docs/obsidian/05 - Registro de Alteracoes (Changelog).md` contendo: o que foi feito, arquivos criados/alterados, validações executadas e qual é o próximo passo exato.
3. Atualizar o resumo de estado atual em `docs/obsidian/00 - Painel STARKER GAMES.md`.
4. Executar o sincronizador para o Vault do Obsidian do usuário:
   ```bash
   npm run sync:obsidian
   ```
   (Espelha `docs/obsidian/` para `C:\Users\franj\OneDrive\Documentos\Obsidian Vault\STARKER GAMES`).

## 4. Política de Git / GitHub

- **NÃO fazer `git push` nem atualizar o GitHub automaticamente.**
- Só fazer commit/push para o GitHub quando o usuário pedir explicitamente.

## 5. Comandos Principais

- `npm run dev` — Inicia servidor local Vite.
- `npm run build` — Verifica TypeScript (`tsc -b` ou `tsc --noEmit`) + build de produção Vite.
- `npm run lint` — Verificação de código (se configurado).
- `npm run sync:obsidian` — Sincroniza a segunda memória (`docs/obsidian/`) para o Obsidian Vault do usuário.

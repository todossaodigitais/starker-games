---
title: Protocolo de Continuidade entre IAs
tags: [starker-games, protocolo, ia, claude, gemini, obsidian]
updated: 2026-12-01
---

# Protocolo de Continuidade entre IAs

Voltar ao [[00 - Painel STARKER GAMES]].

Este projeto foi desenhado para permitir que múltiplas IAs (Gemini, Claude, Codex, etc.) continuem o trabalho com zero perda de contexto quando o limite de sessão ou créditos de uma IA terminar.

## Ao Iniciar uma Nova Sessão (Para Qualquer IA)
1. Leia `CLAUDE.md` (se for Claude) ou `GEMINI.md` / `AGENTS.md`.
2. Abra [[00 - Painel STARKER GAMES]], [[04 - Plano de Etapas e Checklist]] e [[05 - Registro de Alteracoes (Changelog)]].
3. Confira `git status` para ver alterações locais ainda não commitadas.
4. Continue exatamente do item pendente no checklist, sem refazer o que já está marcado e testado.

## Ao Concluir uma Alteração
1. Rode `npm run build` (e qualquer teste aplicável) para garantir zero erros de TypeScript ou build.
2. Marque os itens concluídos em [[04 - Plano de Etapas e Checklist]].
3. Adicione uma nova entrada em [[05 - Registro de Alteracoes (Changelog)]] descrevendo:
   - O que mudou
   - Arquivos criados/editados
   - Resultado do `npm run build` / testes
   - Qual deve ser o próximo passo
4. Atualize o resumo no topo de [[00 - Painel STARKER GAMES]].
5. Execute `npm run sync:obsidian` para espelhar tudo no Obsidian Vault do usuário.

## Sobre o GitHub
- **Regra do fundador:** O código fica local até o usuário pedir explicitamente para subir/atualizar o GitHub. Nunca execute `git push` por conta própria.

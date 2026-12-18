# AGENTS.md — Instruções Universais para Agentes de IA

Projeto: **STARKER GAMES** — *"JOGUE. CONECTE-SE. COMPITA."*

## Leitura Inicial Obrigatória
Para continuar o trabalho de sessões anteriores (independemente de qual IA iniciou):
1. Leia `docs/obsidian/00 - Painel STARKER GAMES.md`
2. Leia `docs/obsidian/04 - Plano de Etapas e Checklist.md`
3. Leia `docs/obsidian/05 - Registro de Alteracoes (Changelog).md`
4. Consulte `docs/obsidian/02 - Identidade Visual e Marca.md` e `docs/obsidian/03 - Arquitetura e Stack.md`

## Regras de Execução
- Mantenha código modular em `src/` (interface separada dos motores de regras em `src/games/`).
- Preserve a paleta oficial (`#0A183D`, `#0F2A5A`, `#D4A94F`, `#F5D37A`, `#FFFFFF`, `#A9B4C7`, `#22C55E`, `#EF4444`) e fontes (`Montserrat` + `Poppins`).
- Sem aparência de cassino; sem dinheiro real nesta etapa; base compartilhada Web + Android (Capacitor).
- Após concluir cada alteração ou etapa: atualize os arquivos em `docs/obsidian/` e execute `npm run sync:obsidian`.
- **Nunca faça push no GitHub sem pedido explícito do usuário.**

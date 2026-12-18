---
title: Identidade Visual e Marca
tags: [starker-games, design-system, branding, cores, logo]
updated: 2026-12-01
---

# Identidade Visual Oficial — STARKER GAMES

Voltar ao [[00 - Painel STARKER GAMES]] | Ver [[03 - Arquitetura e Stack]].

## Logotipo Oficial
- Imagem de referência enviada pelo fundador salva em:
  - `src/assets/brand/starker-logo-oficial.png`
  - `public/brand/starker-logo-oficial.png`
- Elementos principais: Símbolo **S** metálico dourado, escudo estilizado em azul-marinho profundo, coroa dourada com gema azul acima do escudo, ramos de louro dourados, banner **STARKER — GAMES —** e ícone de controle.
- Componente `src/components/brand/StarkerLogo.tsx` com 4 versões vetoriais/oficiais:
  1. `horizontal` — Logotipo horizontal completo.
  2. `vertical` — Logotipo vertical.
  3. `icon` — Símbolo S coroado isolado (ícone Android / favicon / header compacto).
  4. `mono-light` e `mono-dark` — Versões monocromáticas para fundos claros e escuros.
  - Extra: `emblem` — Renderiza o emblema PNG oficial de alta definição.

## Paleta Oficial
| Token | Cor | Hex | Uso principal |
|---|---|---|---|
| `--color-navy-deep` | Azul-marinho profundo | `#0A183D` | Fundo predominante da plataforma |
| `--color-navy-dark` | Azul-escuro | `#0F2A5A` | Cartões, painéis, barra lateral e superfícies |
| `--color-gold` | Dourado | `#D4A94F` | Logotipo, medalhas, títulos especiais, botões premium, nível |
| `--color-gold-light` | Dourado claro | `#F5D37A` | Realces, gradientes metálicos, hover premium |
| `--color-white` | Branco | `#FFFFFF` | Textos principais e alto contraste |
| `--color-slate-blue` | Cinza azulado | `#A9B4C7` | Textos secundários, subtítulos e metadados |
| `--color-success` | Verde | `#22C55E` | Status online, disponível, vitória, pronto |
| `--color-danger` | Vermelho | `#EF4444` | Erros, alertas, denúncias, encerrar/sair |

> **Regra:** Azul-marinho predomina. Dourado é usado com parcimônia para manter elegância e evitar poluição visual.

## Tipografia
- **Títulos e marca:** `Montserrat` (pesos 600, 700, 800)
- **Interface, textos e botões:** `Poppins` (pesos 400, 500, 600, 700)

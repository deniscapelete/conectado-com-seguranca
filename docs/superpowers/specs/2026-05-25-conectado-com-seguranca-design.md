# Design Spec: Conectado com Segurança

**Data:** 2026-05-25
**Projeto:** Extensão universitária — segurança digital em comunidade periférica
**Stack:** React 18 + Vite + Tailwind CSS + shadcn/ui (Button, Card, Badge) + lucide-react

---

## Objetivo

Adaptar o projeto React/Vite existente (tema ambiental) para um site de educação em segurança digital voltado a pessoas com baixo letramento digital: idosos, donas de casa, desempregados. A linguagem deve ser simples, direta e sem termos técnicos. O site é totalmente responsivo com prioridade mobile-first.

---

## Arquitetura de Componentes

Estrutura de arquivos mantida. Renomear e reescrever os 6 arquivos de seção existentes:

| Arquivo atual | Novo arquivo | Seção |
|---|---|---|
| `src/components/sections/Hero.jsx` | `Hero.jsx` | Início / Boas-vindas |
| `src/components/sections/Problema.jsx` | `GolpesWhatsApp.jsx` | Golpes pelo WhatsApp |
| `src/components/sections/RiscosSaude.jsx` | `FakeNews.jsx` | Fake News |
| `src/components/sections/ComoDescartar.jsx` | `ConteudoIA.jsx` | Conteúdo gerado por IA |
| `src/components/sections/Legislacao.jsx` | `SegurancaCelular.jsx` | Segurança no celular |
| `src/components/sections/SobreProjeto.jsx` | `OndeAjuda.jsx` | Onde buscar ajuda |

Arquivos mantidos sem alteração estrutural: `src/components/ui/button.jsx`, `src/components/ui/card.jsx`, `src/components/ui/badge.jsx`, `src/lib/utils.js`.

Arquivos adaptados: `src/App.jsx`, `src/components/Navbar.jsx`, `src/index.css`, `index.html`.

---

## Identidade Visual

### Paleta de Cores

| Papel | Classe Tailwind | Uso |
|---|---|---|
| Fundo escuro | `blue-900` | Navbar, Hero, rodapé |
| Fundo claro | `white` | Seções de conteúdo ímpares |
| Fundo suave | `blue-50` | Seções de conteúdo pares |
| Destaque/ação | `blue-500` / `blue-600` | Botões, ícones ativos, bordas de destaque |
| Alerta/perigo | `amber-500` / `amber-600` | Alertas de golpes, sinais de risco |
| Texto escuro | `gray-800` | Corpo de texto em fundos claros |
| Texto claro | `white` | Texto em fundos escuros |

### Tipografia

| Elemento | Classe Tailwind |
|---|---|
| Título Hero | `text-4xl md:text-6xl font-bold` |
| Título de seção | `text-3xl md:text-4xl font-bold` |
| Subtítulo de card | `text-xl font-semibold` |
| Corpo de texto padrão | `text-lg leading-relaxed` |
| Texto de apoio | `text-base` |

Nunca usar `text-sm` para conteúdo informativo — mínimo `text-base`.

### Ícone do Site

`Shield` (lucide-react) substitui `Leaf` em toda navegação e hero. Transmite proteção sem linguagem técnica.

### Botões

Padding mínimo `py-4 px-8`, fonte `text-lg`, área de toque ≥ 48px. No mobile, botões CTA do hero ocupam largura total (`w-full sm:w-auto`).

---

## Seções — Conteúdo e Interatividade

### 1. Início (`id="inicio"`)

- Fundo: gradiente `blue-900` → `blue-800`
- Ícone `Shield` grande centralizado
- Título: "Conectado com Segurança"
- Subtítulo: "Aprenda a se proteger na internet com dicas simples e práticas"
- Parágrafo curto de boas-vindas explicando o propósito do site
- Botão CTA grande: "Ver as dicas" — scroll suave para próxima seção
- **Sem interatividade adicional**

### 2. Golpes pelo WhatsApp (`id="golpes"`)

- Fundo: `white`
- Introdução: "Cuidado com mensagens que pedem urgência, dinheiro ou dados pessoais"
- 4 cards com golpes comuns: falso prêmio, clonagem de número, PIX urgente, falso funcionário de banco
- **Elemento interativo:** simulação de mensagem de WhatsApp — bolha verde com texto de golpe real, botão "Isso é golpe? Descubra" que expande explicação e dicas de proteção. Implementado com `useState` local.

### 3. Como Identificar Fake News (`id="fakenews"`)

- Fundo: `blue-50`
- Introdução: "Nem tudo que aparece no celular é verdade"
- **Elemento interativo:** quiz com 3 manchetes (2 falsas, 1 verdadeira). Usuário clica em cada manchete para revelar verdadeiro/falso + explicação de 1-2 linhas. Sem pontuação — foco em reflexão. Implementado com `useState` (array de respostas reveladas).
- Lista de 4 dicas para checar antes de compartilhar (checar a fonte, pesquisar no Google, olhar a data, desconfiar de urgência)

### 4. Conteúdo Gerado por IA (`id="ia"`)

- Fundo: `white`
- Introdução: "Computadores já conseguem criar fotos, vídeos e vozes falsas muito convincentes"
- Cards com 3 contextos: fotos falsas, vídeos falsos (deepfake), áudios falsos
- **Elemento visual:** checklist de "sinais de alerta" por tipo — ex: dedos com quantidade errada, olhos que não piscam, voz com som metálico. Ícone de alerta `AlertTriangle` em amber. Não há estado interativo — é informativo visual estático com ícones coloridos.

### 5. Segurança no Celular (`id="celular"`)

- Fundo: `blue-50`
- Introdução: "Pequenos hábitos protegem seus dados e seu dinheiro"
- **Elemento interativo:** checklist com 8 itens clicáveis (ex: "Uso senha diferente para cada app", "Tenho bloqueio de tela ativado", "Não clico em links de mensagens desconhecidas"). Cada item usa checkbox visual com `useState`. Quando todos marcados: mensagem de parabéns em verde.
- Abaixo do checklist: 2 cards com dicas extras (aplicativos para gestão de senhas, como reconhecer apps falsos)

### 6. Onde Buscar Ajuda (`id="ajuda"`)

- Fundo: `blue-900` (escuro, como rodapé)
- Introdução: "Se você caiu em um golpe ou tem dúvidas, procure ajuda"
- Cards com recursos reais:
  - **SaferNet Brasil** — safernet.org.br / 0800 061 8031 (denúncia de crimes online)
  - **Polícia Civil — Delegacia de Crimes Cibernéticos** — disponível nos estados; orientação: ir à delegacia mais próxima ou acessar o site da PC do estado
  - **Procon** — 151 (problemas com cobranças e fraudes de consumo)
  - **Banco Central** — 145 (golpes financeiros, PIX fraudulento)
  - **Central de Atendimento ao Cidadão** — 156 (prefeituras municipais)
- Rodapé com nome do site e ano

---

## Responsividade Mobile-First

- Navbar: menu hamburguer mantido; links com `py-3` para toque fácil; `text-lg` no menu mobile
- Hero: botão CTA `w-full sm:w-auto`; padding `px-4`
- Cards de seção: sempre `grid-cols-1` no mobile; `md:grid-cols-2` em seções com 2-4 cards; nunca 3 colunas no mobile
- Simulação de WhatsApp: `max-w-sm mx-auto` — parece mensagem real no celular
- Quiz e checklist: altura mínima de item 48px (`min-h-12`), espaçamento `gap-3` entre itens
- Padding de seções: `py-16 px-4 sm:px-6`

---

## Testes

Os testes existentes (`Navbar.test.jsx`, `sections.test.jsx`) testam conteúdo do projeto ambiental anterior e serão reescritos. Novos testes cobrem:

- `Navbar.test.jsx`: renderiza logo "Conectado com Segurança", menu mobile abre/fecha, links corretos presentes
- `sections.test.jsx`: cada seção renderiza com seu `id` de âncora correto; simulação WhatsApp revela texto ao clicar; quiz marca itens como revelados; checklist marca itens e exibe mensagem de parabéns ao completar

Sem novos frameworks de teste — mantém Vitest + Testing Library.

---

## O que NÃO está no escopo

- Roteamento multi-página (React Router) — site permanece single-page scroll
- Backend, banco de dados ou formulários com envio real
- Autenticação ou login
- Animações de scroll (Framer Motion, AOS) — apenas `transition` CSS nativo
- Suporte a idiomas além do português

# Roadmap Técnico — Nerdzone Site

Documento vivo de evolução técnica do site institucional da Nerdzone Solutions.
Objetivo: melhorar estrutura, manutenção, documentação, SEO, organização de assets,
consistência de componentes e responsividade — preservando a identidade visual dark premium.

> Atualizar o status de cada item conforme as entregas.
> Validação obrigatória antes de cada merge: `npm run lint` + `npm run build`.

## Stack

- Next.js 16 (App Router) · React 19 · TypeScript
- Tailwind CSS v4 · Framer Motion
- React Hook Form · Zod · Resend
- Deploy: Vercel (integração Git)

## Legenda

✅ Concluído · 🟡 Parcial · ⬜ Pendente

---

## Concluído ✅

- Paleta oficial centralizada em tokens (`app/globals.css`)
- Tipografia: Space Grotesk em todos os títulos (regra base `h1..h6` + token `--font-display`)
- Cor de destaque: token `brand-accent` = `#ccff00` (lime) — substituiu o amber `#ffb300`; contraste ajustado (ícone escuro sobre o lime nos tiles do MVV)
- Mascote oficial na seção Quem Somos (`next/image`, responsivo, moldura premium)
- Badges no estilo `</>` do kit nas tags de produto
- Favicon e apple-icon gerados a partir do monograma (convenção de arquivo do Next 16)
- Endpoint de contato (`/api/contact`): validação Zod, tratamento de erro do Resend, env vars, sem vazar detalhe sensível
- Formulário de contato: Zod, estados de loading/sucesso/erro, anti-duplo-envio
- `lib/constants.ts` com `siteConfig`, `navLinks`, `produtos`, `mvv`
- Hero: `h1` único e acessível, CTAs acima da dobra
- ERPSystem: screenshot real do painel incorporado na página (substituiu o placeholder), `next/image` responsivo com `sizes` e moldura

## Parcial 🟡

- **SEO / metadata** — base pronta (title/template, keywords, OpenGraph, Twitter, metadataBase); falta copy mais forte e imagem OG 1200×630 real (hoje usa o logo 256×256)
- **Tokens de marca** — cores e tokens de gradiente (`--brand-gradient` 90°, `--brand-gradient-bg` 135°) centralizados; `.gradient-text` e `.gradient-bg` criadas e aplicadas (hero, IA, botões do hero/footer); faltam `.glass-card` / `.brand-glow` / `.section-padding` / `.container-default`; gradientes próprios dos botões das páginas de produto ainda inline
- **Assets** — favicon = monograma ok; falta convenção de nomes (logo horizontal, og-image) e remover os SVGs órfãos do create-next-app
- **Acessibilidade do formulário** ✅ — `<label>` reais (sr-only), `aria-invalid`/`aria-describedby` ligando erros aos campos, `role="alert/status"`, `autocomplete`

---

## Backlog por fase

### Fase 1 — Fundação técnica

Reduz duplicação e destrava a consistência das demais frentes.

- 🟡 Token de gradiente (`--brand-gradient`) e `.gradient-text` ✅ (aplicada em hero e IA); faltam `.gradient-bg`, `.glass-card`, `.brand-glow`, `.section-padding`, `.container-default`
- ✅ `lib/validations.ts` — schema Zod de contato centralizado (mensagens PT + limites `max`); `route.ts` e `footer.tsx` agora importam (duplicação eliminada)
- ✅ `lib/utils.ts` — `cn` minimalista (sem dependências)
- ✅ `components/ui/`: `GradientText`, `SectionTitle`, `Badge` (purple/teal/yellow, sm/md, `code`), `Button` polimórfico (`<button>`/`<a>`/`Link`; variants primary/secondary/ghost; `gradient` brand/purple/teal/teal-purple; `accent` purple/teal/neutral; `size` xs/sm/md). `Card`/`IconTile` **adiados para a Fase 4** — cards são animados (`motion`)/`Link` e bespoke; harmonizar junto com a responsividade
- 🟡 Refatorar seções → cabeçalhos produtos/mvv/IA usam `SectionTitle`; hero/IA usam `GradientText`; CTAs do hero, submit do footer e **todos os CTAs das páginas de produto** usam `Button` (gradientes temáticos preservados); tags/pills usam `Badge`. **Navbar mantido bespoke** de propósito (CTA compacto; `hover:scale` causaria layout shift na barra fixa). quem-somos mantém layout assimétrico intencional (não usa SectionTitle), auditado e responsivo OK

### Fase 2 — Documentação

- ✅ `README.md` reescrito: descrição, objetivo, stack, como rodar / env / scripts / deploy, estrutura de pastas, identidade visual (paleta com lime), convenções de componentes, roadmap. URL canônica `nerdzone-site.vercel.app` aplicada no `siteConfig.url`
- ✅ `docs/brand-system.md`: paleta (com lime), tipografia, gradiente, logo/monograma, mascote e os primitivos UI com exemplos

### Fase 3 — SEO & social

- ✅ Imagem Open Graph 1200×630 gerada por código (`app/opengraph-image.tsx` com `ImageResponse`, build-time); alimenta og:image e twitter:image. Removidos os `images` manuais do metadata
- ✅ `keywords` reforçados; `description` reescrita no tom meio-termo
- ✅ URL canônica `nerdzone-site.vercel.app` aplicada (Fase 2)

### Fase 4 — Responsividade total (adaptação completa por dispositivo) ⭐

Objetivo: o layout deve **se adaptar completamente** a cada contexto — mobile, tablet, desktop e ultrawide — não apenas "não quebrar", mas otimizar uso de espaço, escala e densidade.
Ponto observado em uso: em monitor grande / desktop há espaço ocioso e a composição pode evoluir.

Abordagem com a stack mais moderna disponível, **sem novas dependências** (Tailwind v4 + CSS moderno):

- ⬜ **Container queries** (`@container` nativo do Tailwind v4) — responsividade por componente, não apenas por viewport
- ✅ **Tipografia fluida** com `clamp()` nos títulos de display (hero h1, h2 de seção, h1 das páginas) — mínimo no mobile igual ao anterior, cresce no ultrawide (até 84/56px); utilitárias `.text-fluid-display/-h1/-h2`
- ⬜ **Espaçamento fluido** com `clamp()` — padding de seção e gaps adaptáveis
- ✅ **Unidades de viewport modernas** — Hero migrado de `min-h-screen` para `min-h-dvh`
- ✅ **`text-wrap: balance`** em todos os títulos (regra base `h1–h6`); `pretty` em parágrafos longos pendente
- ✅ **Grids** avaliados — mantidas colunas controladas (itens fixos 3/6); `auto-fit` criaria layouts desbalanceados (ex.: 5+1) no ultrawide, sem ganho
- ✅ **Ultrawide** — utilitário `.container-brand` substituiu os 16 `max-w-7xl`; alarga de 80rem para 90rem (1440px) em telas ≥1536px
- 🟡 `next/image` com `sizes` — mascote já com `sizes` ✅; logo/monograma são pequenos/decorativos
- ✅ Auditoria mobile/tablet: **sem overflow horizontal**; produtos/quem-somos empilham corretamente; corrigido o **colapso/CLS do mascote** (wrapper sem largura definida → `w-full max-w-[540px]`)
- ✅ Botão de WhatsApp: espaço inferior reservado no mobile (créditos saem de baixo do botão); confirmado que não cobre elementos interativos

### Fase 5 — Acessibilidade & performance

- ✅ Acessibilidade: `<label>` reais (sr-only) + `aria-invalid`/`aria-describedby` nos erros + `role="alert/status"` + `autocomplete` no form; foco visível (`focus-visible`) em links/botões; `aria-label` em ícones já existente
- ✅ Performance: `MatrixRain` migrado para `requestAnimationFrame` throttled (~25fps) + `IntersectionObserver` (pausa fora da viewport) + `prefers-reduced-motion`; mascote **1.74MB PNG → 84KB WebP** (otimizador serve ~50KB). Monograma 1.3MB permanece como source só de build (gera favicon/apple-icon, não é servido)
- ✅ Limpeza: removidos os SVGs órfãos do create-next-app em `public/` (`file`, `globe`, `next`, `vercel`, `window`)

### Fase 5 — itens adicionais (solicitados em 2026-06-26)

- ✅ Footer: adicionar "Solutions" ao wordmark (estava só "Nerdzone")
- ✅ "AI" (Artificial Intelligence) adicionado ao logo (navbar + footer), pequeno e flutuando ao final de "Nerdzone Solutions". Usa `logo-ai.webp` (recorte transparente otimizado do `Ai-degrade.png` ajustado pelo usuário; trim + downscale para suavizar, 5.7KB)
- ⬜ Links corretos de YouTube, LinkedIn e Instagram (depende das URLs reais do usuário)
- ✅ **Decoração temática Copa do Mundo** (sutil) — ⚽ no logo (navbar + footer) e nos créditos, tudo atrás do flag `worldCupTheme` em `lib/constants.ts`. **Remoção agendada para 2026-07-20** (tarefa "remover-tema-copa-mundo" define `worldCupTheme = false`)
- ✅ Imagem da equipe na página de Outsourcing — placeholder substituído pela foto da equipe (`equipe-nerdzone.webp`, otimizada de 2MB → 103KB), `next/image` responsivo com `sizes` e moldura

### Fase 5 — itens adicionais (solicitados em 2026-07-23)

- ✅ **Rebrand ERPSystem → ZoneManager** — produto renomeado em todo o site (`lib/constants.ts`, rota `app/produtos/zonemanager/`, footer, keywords), logo oficial incorporado (`public/brand/logo-zonemanager.png`), screenshot renomeado (`zonemanager-preview.png`)
- ✅ **Novo produto ZoneGo** — app mobile complementar ao ZoneManager para o cliente final; nova rota `app/produtos/zonego/`, card na grid de produtos (accent `lime`), logo oficial incorporado (`public/brand/logo-zonego.png`)
- ✅ Grid de produtos da home migrada de 2 para 3 colunas (`sm:grid-cols-2 lg:grid-cols-3`) para acomodar o ZoneGo

### Fase 5 — itens adicionais (solicitados em 2026-12-28)

- ✅ **Decoração temporária de Natal e Ano Novo** — peça no canto do menu, no logo, selo no canto inferior e cena no rodapé, em `components/festas` e `public/images/{natal,ano-novo}`. Entra e sai sozinha pelas datas de `decoracoes` em `lib/constants.ts`: Natal de 28 a 30/12/2026 e Ano Novo de 31/12/2026 a 04/01/2027, no horário de Brasília. A iniciativa Compartilhando Recursos fica sem decoração. **Depois de 04/01/2027**, remover o componente, as imagens e as datas
- ⬜ Ano do rodapé: a página é estática e guarda o ano da última publicação. A partir de 01/01/2027, até a próxima publicação, o navegador corrige o ano e registra o erro de hidratação do React (#418) no console. Fica em `components/layout/footer.tsx`
- ✅ **Título do início atrás do menu em tela baixa** — celular pequeno, celular deitado e notebook com zoom. A seção reserva a altura do menu em cima e embaixo (`py-20` em `components/sections/hero.tsx`), o que também tira a seta de rolagem de cima do botão "Fale conosco", e o fundo animado acompanha a altura da seção
- ⬜ Contraste dos textos de exemplo do formulário de contato: 2,7, abaixo dos 4,5 recomendados
- ⬜ Botões "Acessar o ZoneManager" e "Acessar o sistema": em produção o endereço está como `#` (`NEXT_PUBLIC_ERP_LOGIN_URL`), então o clique só abre a mesma página em outra aba. Depende do endereço definitivo do sistema
- ⬜ Menu do topo em duas linhas no tablet em pé e no celular deitado (768 a 844 px): "Quem Somos", "Nossa Missão" e "Fale Conosco" quebram
- ⬜ Botão flutuante do WhatsApp cobre a palavra "código" no fim do rodapé em 1280×720, 1024×768 e 768×1024
- ⬜ Página inicial só aparece depois que o JavaScript carrega (até 7 s a mais em 3G) e fica vazia se ele falhar
- ⬜ "Menos movimento" do sistema: o efeito do título e o pulso do botão do WhatsApp continuam ativos, e o fundo do início não se ajusta ao girar a tela
- ⬜ Alto contraste claro do Windows: o nome no logo e o ícone do WhatsApp somem
- ⬜ Leitor de tela: a primeira palavra do título do início chega três vezes, por causa do `content` do efeito em `app/globals.css`

---

## Decisões (resolvidas)

- **Tom textual** → meio-termo **aplicado** ✅ (descrição/meta, título e parágrafos do Quem Somos, descrição do footer)
- **Cor de destaque** → trocada de `#ffb300` para `#ccff00` (lime), token `brand-accent` ✅
- **URL canônica** → `nerdzone-site.vercel.app` — aplicar em `siteConfig.url` + README/SEO na Fase 2 (e-mail segue `@nerdzone.com.br`)

## Processo

- `npm run lint` + `npm run build` verdes antes de cada merge
- Mudanças pequenas e revisáveis, uma frente por vez
- Branch de trabalho: `feat/site-evolution`

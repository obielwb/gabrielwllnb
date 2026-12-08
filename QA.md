GATE: FAIL — 37 apontamentos na rodada do kit; não foi declarado GATE: PASS.

# Validação do portfólio

Publicado na Vercel em https://gabrielwllnb.dev. O apex responde 200 e www redireciona com 308 para o apex. HTTPS e certificados dos dois nomes foram verificados; currículo, retrato e imagem de compartilhamento responderam 200.

## Verificações executadas

- Build Next.js e TypeScript: passaram.
- Playwright: 7 testes passaram, cobrindo projetos, teclado, menu móvel, seis larguras de 320 a 1440 px, cópia com erro, reduced motion e disclosures de experiência.
- Copy lint: 0 FAIL, 0 WARN.
- Performance headless em 1440 e 390: 0 FAIL, 2 WARN, ambos pelo JS de Next/React analisado (461,8 KiB; 139,5 KiB comprimidos). Transferência total medida próxima de 183 KiB; CLS 0. Não são medições de campo nem simulação de 4G.
- Retrato real convertido para WebP, cerca de 24 KiB. Nenhum asset de banco, cliente fictício ou resultado inventado.

## Limites do gate visual

O kit exige imagens em todas as seções, conteúdo alinhado à esquerda, container de 1280px, seções em múltiplos exatos do viewport e seus próprios módulos de movimento. O usuário posteriormente pediu referências Bevel/Things, hero tipográfico, alinhamento central, menor densidade, container estreito, tipografia do sistema e respiro maior. Essas decisões explícitas prevaleceram. Nenhum arquivo do kit foi alterado e não foram criadas waivers para ocultar as diferenças.

O gate abaixo foi executado antes dos últimos ajustes de foco e movimento. O teste específico de teclado passou depois; a rodada do gate não foi reapresentada como aprovada. Os apontamentos de contraste do kit usam 7:1 para corpo; os dois trechos sinalizados mediram 5,33:1 e 5,77:1, acima de 4,5:1.

### Apontamentos registrados

#### 1440 px

- **no-visual** — `main#top > section.hero`: no picture, effect or mock in this section; a feature section needs a visual
- **card-visual** — `section#experiencia > div.wrap > div.experience-list`: 4 cards hold only text: no picture, icon, UI fragment or effect in any of them
- **copy-headline** — `h1#hero-title`: "Gabriel Bartmanovicz." does not name what is sold (engenharia de software, engenharia, software, from flags); only the line under it does
- **copy-fact** — `h1#hero-title`: the first screen holds no number, price, date, place, platform or genre
- **copy-headings** — `h2#projects-title`: "Projetos para explorar." names no product, part, place or section (4 headings like it; at most one brand line per page) (and 3 more like it: "Credit Portfolio Optimiz", "Experiência em produção.", "Um pouco sobre mim.")
- **text-contrast** — `div#project-stage > article.project-panel > div.project-copy > p`: body text in #62666d on #f5f6f8 reads 5.33:1 (needs 7:1)
- **text-contrast** — `section#sobre > div.wrap.about-layout > div.about-copy > p:nth-of-type(2)`: body text in #62666d on #ffffff reads 5.77:1 (needs 7:1)
- **motion-layer** — `html[data-motion]`: the page marks <html data-motion> but motion.css is not loaded: buttons, links, cards and photos answer nothing on hover
- **empty-area** — `main#top > section.hero`: 54% of the section is empty: 144px above its first content, 112px under its last (a.btn), 17% beside content that covers under half the container, in its 688px of rows (WARN over 35%, FAIL over 50%)
- **focus-visible** — `button#tab-credit`: Tab stop 8, button "Credit Portfolio Optimizer": the focus lands on something you cannot see
- **focus-visible** — `div#project-stage`: Tab stop 9, div "Credit Portfolio OptimizerOtimização de crédito": the focus lands on something you cannot see
- **section-height** — `section#projetos`: the section is 1106px tall (1.2 screens), 206px over one screen (900px): every section after the hero is one screen or two, 2px either way (SR-2)
- **section-height** — `footer#contato`: the section is 705px tall (0.8 screens), 195px short of one screen (900px): every section after the hero is one screen or two, 2px either way (SR-2)
- **section-height** — `section#experiencia`: the section is 1050px tall (1.2 screens), 150px over one screen (900px): every section after the hero is one screen or two, 2px either way (SR-2)
- **section-height** — `section#sobre`: the section starts at 3056px, 356px below the screen grid (3 x 900px): sections start on whole screens (SR-2)
- **section-height** — `footer#contato`: the section starts at 3956px, 356px below the screen grid (4 x 900px): sections start on whole screens (SR-2)
- **section-height** — `section#experiencia`: the section starts at 2006px, 206px below the screen grid (2 x 900px): sections start on whole screens (SR-2)
- **section-height** — `footer#contato`: the section's content does not fit it: its lowest content ends 665px below its top, past 633px (the section less 72px of bottom padding) (SR-2)
- **one-section** — `section#experiencia`: the screen at scroll 2700px (stride 3) shows 356px of section 3 and the content of 2 sections, over 24px each beside section 4: a screen shows one section (another may peek 8px, 24px WARN) (SR-4)
- **one-section** — `section#sobre`: the screen at scroll 3600px (stride 4) shows 356px of section 4 and the content of 2 sections, over 24px each beside section 5: a screen shows one section (another may peek 8px, 24px WARN) (SR-4)
- **one-section** — `section#projetos`: the screen at scroll 1800px (stride 2) shows 206px of section 2 and the content of 2 sections, over 24px each beside section 3: a screen shows one section (another may peek 8px, 24px WARN) (and 1 more like it: scroll 3761px) (SR-4)
- **container-edges** — `section#experiencia`: the content of section 3 runs 295px from the left and 295px from the right: the page's container starts at 200px; the margin is 64-120px at 1440px (one container, equal margins, 2px either way) (SR-6)
- **container-edges** — `header.nav`: the nav's content runs 224px from the left and 224px from the right: the page's container starts at 200px; the margin is 64-120px at 1440px (one container, equal margins, 2px either way) (SR-6)
- **container-edges** — `main#top > section.hero`: the content of section 1 runs 200px from the left and 200px from the right: the margin is 64-120px at 1440px (one container, equal margins, 2px either way) (and 3 more like it: "Projetos para explorar.U", "Um pouco sobre mim.Gosto", "Um bom problemacomeça um") (SR-6)
- **container-edges** — `main#top > section.hero > div.wrap.hero-wrap`: the hero's .wrap holds 1 children, 0 of them .hero-text: one .hero-text and at most one strip (SR-6)
- **container-edges** — `div.about-copy > details.about-more > summary > span`: 1 text block starts on a left line at x 702, 502px from the container's left: text starts on the container's left, or on one split line (x 643, 732, 821) (SR-6)
- **container-edges** — `section#projetos > div.wrap > div.section-head > p`: 1 text block starts on a left line at x 544, 344px from the container's left: text starts on the container's left, or on one split line (x 643, 732, 821) (and 10 more like it: x 530, x 473, "Um bom problemacomeça um") (SR-6)
- **container-edges** — `h2#projects-title`: "Projetos para explorar." is set centred across 1040px, over half the 1040px container: text that wide is set left (SR-6)
- **container-edges** — `h2#experience-title`: "Experiência em produção." is set centred across 850px, over half the 850px container: text that wide is set left (and 3 more like it: "Vamos falar sobre o que ", "Um bom problemacomeça um", "Sistemas que fazem parte") (SR-6)
- **split-pair** — `div#project-stage > article.project-panel`: the two columns of the split start 108px apart at the top: a split's columns are top-aligned, 8px either way (SR-8)
- **split-pair** — `section#sobre > div.wrap.about-layout`: the two columns of the split start 8px apart at the top (centred on each other): a split's columns are top-aligned, 8px either way (SR-8)
- **split-pair** — `div#project-stage > article.project-panel`: the split's columns are off the page's one pair of lines: its right column starts at x 720, on none of the split lines 643 (k=5), 732 (k=6), 821 (k=7) (SR-8)
- **split-pair** — `section#sobre > div.wrap.about-layout`: the split's columns are off the page's one pair of lines: its right column starts at x 811, the first split's at 720; its right column starts at x 811, on none of the split lines 643 (k=5), 732 (k=6), 821 (k=7) (SR-8)
- **split-pair** — `div#project-stage > article.project-panel`: the split does not run edge to edge on the container: its right column ends at 1200px, the container's right at 1240px (SR-8)

#### 390 px

- **no-visual** — `main#top > section.hero`: no picture, effect or mock in this section; a feature section needs a visual
- **card-visual** — `section#experiencia > div.wrap > div.experience-list`: 4 cards hold only text: no picture, icon, UI fragment or effect in any of them
- **heading-scale** — `div#project-stage > article.project-panel > div.project-copy > h3`: h3 headings in 2 sizes, 23px ("Ionix Tech") to 32px (x1.39)
- **text-contrast** — `div#project-stage > article.project-panel > div.project-copy > p`: body text in #62666d on #f5f6f8 reads 5.33:1 (needs 7:1)
- **text-contrast** — `section#sobre > div.wrap.about-layout > div.about-copy > p:nth-of-type(2)`: body text in #62666d on #ffffff reads 5.77:1 (needs 7:1)
- **section-gaps** — `main#top > section.hero / section#projetos`: 382px between these sections, +89% against the median 202px
- **empty-area** — `main#top > section.hero`: 51% of the section is empty: 176px above its first content, 160px under its last (a.btn), in its 647px of rows (WARN over 35%, FAIL over 50%)

## Movimento e evidências

O comando motion-capture e o papel de agente impeccable_motion_reviewer não estavam disponíveis na instalação. Foram usados scripts Playwright e um revisor independente sem histórico, conforme informado na conversa. Os relatórios distinguem snapshots de timeline WAAPI de amostras naturais de rAF.

A revisão independente terminou em fix após duas rodadas: o ícone de fechar foi resolvido; a comprovação visual da ausência de sobreposição na alternativa reduzida ficou parcial no segundo pacote. Depois, a implementação passou a controlar a ocultação pelo estado React, testes confirmaram visibility hidden inclusive nos descendentes do diagrama e a restauração após o fechamento, e as capturas passaram a incluir um quadro após conclusão real. Isso não constitui um novo veredicto independente ship. Há uma pendência de validação visual final dessa alternativa; não foi afirmado que o movimento estava integralmente aprovado ou medido em hardware móvel.

Capturas locais: .impeccable/review/motion/{normal,reduced}/{entrance,exit}/. Capturas responsivas: .impeccable/review/responsive/.

## Deploy e DNS

- Vercel: workspace gabriel-s-projects-0b47263c, projeto gabrielwllnb.
- A @: 216.198.79.1 e 64.29.17.1, TTL 300.
- CNAME www: c6b2ab8996fed9b5.vercel-dns-017.com, TTL 300.
- Nameservers da Name e os três registros anteriores de MailerLite/SPF foram preservados.
- gabrielwllnb.dev serve produção; www tem redirect 308 para ele. Canonical e Open Graph usam o apex.
- Administração da Name feita no Dia autenticado, reaberto com autorização. Envio de arquivos e checagens da Vercel usaram a CLI autenticada na mesma conta obielwb.
- A publicação inicial privada em Sites foi substituída pelo destino Vercel solicitado antes de qualquer publicação em Sites.

# Gabriel Bartmanovicz — sistema visual

Direção atual: leve, clara e espaçosa. Em 3 de dezembro de 2026 o usuário refinou o conceito editorial vermelho com referências Bevel e Things e pediu menos elementos simultâneos e mais espaço para os componentes respirarem. Esta orientação prevalece sobre o uso anterior de grandes fundos vermelhos e sobre densidade, alinhamento e dimensões prescritas pelo kit.

## Produto e implementação

Portfólio pessoal em português para conhecer a atuação, os projetos e a experiência de Gabriel. Next.js, TypeScript e Tailwind são requisitos explícitos. O Next exporta páginas estáticas em `out/`.

## Tokens e composição

- Canvas branco `#ffffff`; superfície suave `#f5f6f8`; texto `#222326`; apoio `#62666d`.
- Vermelho original `#e10600` como assinatura. Links usam `#b22017` para contraste; seleção usa fundo vermelho muito claro. Contato em `#fff0ed`.
- Tipografia nativa: `-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`. Títulos 600, apoio 400. Tracking de títulos entre -0.025em e -0.035em.
- Corpo de leitura 18px, introduções 20–24px. Metadados 13–16px.
- Container principal de 1040px; experiências até 850px. Gutter de 48px, 24px no celular e 20px nas telas estreitas.
- Seções com 160px de respiro superior no desktop e 112px no celular. Conteúdo pode exceder um viewport para preservar espaço e leitura.
- Raio de 20–32px para superfícies. Botões cápsula. Sem sombras decorativas pesadas.

## Hierarquia e revelação progressiva

- Hero: nome, atuação e uma ação, centralizados. Sem ilustração abstrata, métricas ou faixas adicionais.
- Navegação: cápsula branca translúcida, funcional sobre o conteúdo, com blur limitado à própria região. Variante sólida com preferência de transparência reduzida.
- Projetos: seleção explícita, um projeto visível por vez. Resumo e diagrama antes; arquitetura, limites e repositório na expansão.
- Experiência: empresas e papéis visíveis; resultados e descrições em disclosures nativos, uma experiência aberta por vez.
- Sobre: apresentação curta; formação e liderança sob demanda; retrato real.
- Contato: ação de e-mail e cópia com feedback real.

## Movimento

- Momento focal: o resumo do projeto abre espaço, no mesmo painel, para arquitetura e decisões. O recorte cresce no eixo vertical; o fechamento usa o caminho inverso.
- WAAPI começa nos valores em apresentação. Alternar rapidamente não bloqueia input nem pula para um valor lógico distante.
- Entrada de 420ms, saída de 260ms, easing `cubic-bezier(.16,1,.3,1)`.
- Reduced motion: crossfade de 120ms sem recorte espacial. Entrada do hero removida; estados continuam visíveis.
- Hero tem uma entrada única de 600ms e 8px. Nenhuma revelação de scroll, loop, autoplay, WebGL ou biblioteca de animação.
- Foco visível, Escape para recolher e retornar ao controle; conteúdo coberto fica inert. Abas suportam setas, Home e End. Menu usa dialog nativo.

## Evidência e limites

Fontes: currículo fornecido, perfil https://github.com/obielwb e repositórios Credit Portfolio Optimizer, Horizon e Pandemica. Retrato obtido do perfil público. Diagramas são representações conceituais; não são screenshots nem benchmarks. Trabalhos acadêmicos mantêm seu contexto e autoria de equipe.

A versão instalada do binário Impeccable não oferece `motion-capture`. `scripts/capture-motion.mjs` registra capturas equivalentes por timeline WAAPI e amostras de rAF natural, com limitações explícitas nos relatórios. Não inferir desempenho em hardware móvel ou rede 4G a partir de headless desktop.

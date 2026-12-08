# Portfolio Implementation Plan

**Goal:** Entregar o portfólio editorial vermelho aprovado, com projetos reais, experiência e contato.

**Architecture:** Next.js com exportação estática. Server Components compõem a página; componentes cliente em TypeScript controlam navegação, projetos e contato. Tailwind CSS e tokens globais definem o sistema responsivo.

**Tech Stack:** Next.js 16, React 19, TypeScript, Tailwind CSS 4, Playwright e Node.

- [x] Criar `app/page.tsx` com conteúdo verificável do currículo e repositórios, links de projeto e currículo local.
- [x] Criar `app/globals.css`: vermelho #e10600, Geist, retrato real, grid consistente, layouts de 320 a 1440px e estados acessíveis.
- [x] Criar `components/projects.tsx`, `components/header.tsx` e `components/footer.tsx`: abas com teclado, painel de arquitetura/detalhes com animação interrompível e menu nativo.
- [x] Verificar links locais, sintaxe e comportamento no navegador; capturar desktop, tablet, celular e movimento normal/reduzido.
- [x] Executar verificadores das skills, corrigir problemas materiais e registrar limites com evidência.
- [x] Publicar na Vercel solicitada, configurar DNS na Name e validar HTTPS e o apex como endereço principal.

Next.js, TypeScript e Tailwind são requisitos explícitos do usuário. A exportação estática preserva o desempenho. Execução inline autorizada pelo pedido “implemente o site agora”. Testes de navegador serão usados para as interações com teclado e estado; não serão escritos testes que apenas espelham marcação ou CSS.

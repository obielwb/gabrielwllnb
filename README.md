# Gabriel Bartmanovicz — Newsletter (gabrielwllnb.dev)

Página de inscrição da newsletter. O portfólio antigo foi movido para `~/gabrielwllnb-resume` (projeto Vercel `gabrielwllnb-resume`, em https://resume.gabrielwllnb.dev).

O formulário (`components/subscribe-form.tsx`) envia o e-mail direto para o endpoint do formulário embutido "Site gabrielwllnb.dev" do MailerLite (conta 2712100), que adiciona ao grupo "Newsletter". A automação "Simple welcome email" dispara ao entrar no grupo.

## Histórico

Portfólio em Next.js 16, React 19, TypeScript e Tailwind CSS 4. Design claro com referências Bevel e Things, vermelho como assinatura e conteúdo revelado sob demanda.

## Executar

```sh
pnpm install
pnpm dev
```

O Next exibe a URL local. Para testar a versão exportada:

```sh
pnpm build
pnpm preview
```

A prévia estática abre em `http://127.0.0.1:5173` e serve a pasta `out/`.

## Verificar

```sh
pnpm typecheck
pnpm test
```

Os testes usam a prévia estática em 5173. Em máquinas sem o Brave instalado, execute `pnpm exec playwright install chromium` ou defina `CHROME_PATH` com o executável Chromium. Nenhum navegador precisa ser instalado para compilar o site.

## Estrutura

- `app/page.tsx`: apresentação, experiência e sobre, renderizados no servidor.
- `app/globals.css`: Tailwind e sistema visual responsivo.
- `components/projects.tsx`: exploração dos projetos e transição interrompível.
- `components/header.tsx`: navegação e menu móvel.
- `components/footer.tsx`: contato e cópia de e-mail.
- `lib/projects.ts`: conteúdo tipado dos projetos.
- `public/assets`: retrato, currículo e imagem de compartilhamento.
- `.openai/hosting.json`: identidade e exportação do Site privado.

## Conteúdo e assets

Texto baseado no currículo fornecido e em https://github.com/obielwb. Retrato real do avatar GitHub. Diagramas conceituais construídos em HTML/CSS, sem resultados inventados. Os repositórios acadêmicos preservam contexto e atribuição de equipe. Não há fotos de banco, depoimentos ou interfaces de produto fictícias.

## Movimento

Sem vídeo automático, WebGL ou animações contínuas. A expansão de projetos mantém o mesmo painel e suporta interrupção. Reduced motion usa crossfade curto. `scripts/capture-motion.mjs` é o fallback de QA para a ausência do comando `motion-capture` no Impeccable instalado; os relatórios distinguem snapshots de timeline de observações naturais de rAF.

## Publicação

Publicado na Vercel, no projeto `gabrielwllnb` do workspace `gabriel-s-projects-0b47263c`.

Endereço principal: https://gabrielwllnb.dev. A variante `www` redireciona para ele com status 308. Ambos usam HTTPS gerenciado pela Vercel. O DNS permanece na Name; os registros de e-mail e MailerLite existentes foram preservados.

Para publicar alterações usando a conta autenticada:

```sh
pnpm build
pnpm dlx vercel deploy --prod --yes --scope gabriel-s-projects-0b47263c
```

`vercel.json` fixa Next.js e o build com pnpm. `.vercelignore` exclui arquivos locais de ambiente e artefatos de QA. A ligação local com a Vercel e `.env.local` ficam fora do versionamento.

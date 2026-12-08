# Site jeronimo.caxias.br

Site pessoal **acadêmico e político** de **Jerônimo de Rossi Molina**, construído em Hugo com o design system `derossimolina/design-system` (tema escuro por padrão, tema claro opcional, fontes locais Manrope, Inter e JetBrains Mono, sem WebGL/Three.js, sem iframes e sem scripts de terceiros).

## Estrutura do site

| Rota | O que reúne |
| --- | --- |
| `/` | Apresentação acadêmico-política, últimos posts, produção acadêmica e convite para o debate em Caxias do Sul |
| `/posts/` | Blog Hugo nativo em Markdown, com categorias (`Política Caxiense`, `Academia`, `Gestão Pública`, etc.), tags e feed RSS |
| `/academico/` | Doutorado em Administração (UCS), linhas de pesquisa e artigos publicados (`data/publicacoes.yaml`) com citação ABNT e DOI |
| `/caxias/` | Hub de engajamento na política caxiense e textos filtrados sobre Caxias do Sul |
| `/sobre/` | Biografia, método documental, premissas de análise e declaração de filiação partidária |

Os links das redes sociais (YouTube, Instagram, Facebook, X, TikTok e LinkedIn) e do feed RSS ficam no rodapé de todas as páginas, configurados em `data/redes.yaml`.

## Como publicar um post novo

1. Crie o arquivo do post:
   ```bash
   hugo new content posts/2026-12-10-titulo-do-post.md
   ```
2. Abra o arquivo em `content/posts/`, escreva o texto em Markdown, ajuste `title`, `description`, `categorias` e `tags`, e mude `draft: true` para `draft: false`.
3. Teste localmente (opcional):
   ```bash
   hugo server -D
   ```
4. Envie para o GitHub:
   ```bash
   git add content/posts/
   git commit -m "Novo post: título do post"
   git push
   ```
   O GitHub Actions gera e publica o site automaticamente em cerca de 1 minuto.

## Segurança

- **Markdown seguro:** `markup.goldmark.renderer.unsafe = false` (HTML cru desativado no Markdown).
- **CSP estrita + SRI:** sem `'unsafe-inline'`, `frame-src 'none'`, `connect-src 'none'`; CSS e JS com fingerprint e Subresource Integrity (`integrity`).
- **Deploy mínimo:** o workflow do GitHub Actions não tem permissão de escrita no repositório (`contents: read`) nem segredos externos — apenas gera o HTML estático e publica no GitHub Pages.
- **Cabeçalhos HTTP recomendados:** como o GitHub Pages não permite headers customizados, recomenda-se manter o domínio atrás do Cloudflare com HSTS, `X-Content-Type-Options: nosniff`, `frame-ancestors 'none'` e `Permissions-Policy`.

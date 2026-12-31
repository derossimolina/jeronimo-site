# Site jeronimo.caxias.br

Página única **acadêmica** de **Jerônimo de Rossi Molina**: risco político, comércio internacional e administração pública. Feita em Hugo com o design system `derossimolina/design-system` (v4.9.0): tema claro por padrão, escuro por botão, fontes locais, animações em WebGL puro, sem biblioteca, iframe ou script de terceiros.

## Onde editar

| Arquivo | O que controla |
| --- | --- |
| `data/academico.yaml` | Áreas de pesquisa, experiência, formação, docência, pareceres, idiomas e links do Lattes e do ORCID |
| `data/publicacoes.yaml` | Artigos em periódicos, com citação ABNT gerada na página |
| `data/redes.yaml` | Redes sociais do contato |
| `layouts/index.html` | Título, apresentação e ordem das seções |
| `layouts/partials/icones/` | Ícones Lucide (menu e contato) e Simple Icons (redes e ORCID) |
| `assets/js/cenas.js` | Animações: globo, cenários, rotas e município |
| `content/_index.md` | Endereços antigos que levam para a página |

Para testar: `hugo server`. O envio para `main` publica o site pelo GitHub Actions.

`ferramentas/importar_analises.py` é de uma fase anterior: a página única não exibe as análises que ele importa.

## Segurança

- **Markdown seguro:** `markup.goldmark.renderer.unsafe = false` (HTML cru desativado no Markdown).
- **CSP estrita + SRI:** sem `'unsafe-inline'`, `frame-src 'none'`, `connect-src 'none'`; CSS e JS com fingerprint e Subresource Integrity (`integrity`).
- **Deploy mínimo:** o workflow do GitHub Actions não tem permissão de escrita no repositório (`contents: read`) nem segredos externos — apenas gera o HTML estático e publica no GitHub Pages.
- **Cabeçalhos HTTP recomendados:** como o GitHub Pages não permite headers customizados, recomenda-se manter o domínio atrás do Cloudflare com HSTS, `X-Content-Type-Options: nosniff`, `frame-ancestors 'none'` e `Permissions-Policy`.

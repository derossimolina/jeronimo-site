# Site jeronimo.caxias.br

Página única **acadêmica**, em cinco idiomas, de **Jerônimo de Rossi Molina**: risco político, comércio internacional e administração pública. Feita em Hugo com o design system `derossimolina/design-system` (v4.9.0): tema claro por padrão, escuro por botão, fontes locais, animações em WebGL puro, sem biblioteca, iframe ou script de terceiros.

## Onde editar

| Arquivo | O que controla |
| --- | --- |
| `data/textos/<idioma>.yaml` | Todos os textos da página: `en` (padrão), `pt`, `es`, `fr` e `zh`. Ao mudar um, mude os outros |
| `data/academico.yaml` | Links do Lattes, do ORCID e do LinkedIn e ícones do menu |
| `data/publicacoes.yaml` | Artigos em periódicos, tradução dos títulos e citação ABNT gerada na página |
| `data/redes.yaml` | Redes sociais do contato |
| `layouts/index.html` | Ordem das seções |
| `layouts/partials/icones/` | Ícones Lucide (menu e contato) e Simple Icons (redes e ORCID) |
| `assets/js/cenas.js` | Animações: globo, cenários, rotas e município |
| `content/_index.en.md` | Endereços antigos que levam para `/pt/` |
| `assets/js/idioma.js` | Escolha do idioma na primeira visita |

## Idiomas

O inglês fica em `/`; os outros, em `/pt/`, `/es/`, `/fr/` e `/zh/`. Na primeira visita a `/`, o site abre no idioma do navegador; sem correspondência, em inglês. O seletor guarda a escolha, e um link direto para um idioma é sempre respeitado. O GitHub Pages já entrega o site por CDN, mas não permite regra por país; para isso seria preciso pôr o domínio atrás de um serviço como o Cloudflare.

Para testar: `hugo server` e `python3 tests/testa_idiomas.py`, que confere se os cinco arquivos têm os mesmos campos. O envio para `main` publica o site pelo GitHub Actions.

`ferramentas/importar_analises.py` é de uma fase anterior: a página única não exibe as análises que ele importa.

## Segurança

- **Markdown seguro:** `markup.goldmark.renderer.unsafe = false` (HTML cru desativado no Markdown).
- **CSP estrita + SRI:** sem `'unsafe-inline'`, `frame-src 'none'`, `connect-src 'none'`; CSS e JS com fingerprint e Subresource Integrity (`integrity`).
- **Deploy mínimo:** o workflow do GitHub Actions não tem permissão de escrita no repositório (`contents: read`) nem segredos externos — apenas gera o HTML estático e publica no GitHub Pages.
- **Cabeçalhos HTTP recomendados:** como o GitHub Pages não permite headers customizados, recomenda-se manter o domínio atrás do Cloudflare com HSTS, `X-Content-Type-Options: nosniff`, `frame-ancestors 'none'` e `Permissions-Policy`.

# DESIGN.md — site jeronimo.caxias.br

Brief de design deste site. A fonte de verdade visual é o design system da marca (`derossimolina/design-system`, **DESIGN.md v4.9.0**): tokens, tipografia, componentes, voz e acessibilidade vêm de lá. Este arquivo registra só o que é próprio do site.

## Produto

- **O que é:** o site acadêmico da marca jeronimo molina, sobre risco político, comércio internacional e administração pública. A gestão municipal entra como objeto de estudo.
- **O que não é:** página de candidatura. Sem convite à participação, sugestão de pauta, promessa ou lista de princípios em forma de plataforma.
- **Para quem:** quem chega pela primeira vez e precisa entender em segundos quem assina e o que é publicado; quem volta para ver o que saiu de novo.
- **Próxima ação:** ver os artigos.

## Sistema

- **Página única**, com coluna de navegação fixa (19rem), sempre na base escura da marca, e coluna de conteúdo; abaixo de 1000 px, a navegação vira cabeçalho com menu. Ordem: Sobre e áreas de pesquisa, Experiência, Formação, Artigos, Docência e pareceres, Contato.
- Tokens em `assets/css/site.css`, copiados do anexo 7.6. **Tema claro por padrão** (seção 2.1); o escuro vem do botão (`data-tema="escuro"`), salvo no navegador.
- Sem botão primário na página: o menu e as etiquetas dos artigos levam às ações.
- **Animações (`assets/js/cenas.js`):** uma cena por ideia, nas cores do tema. O globo e o mapa mostram rotas ilustrativas a partir de Caxias do Sul; o leque, cenários que se abrem do mesmo ponto; os prédios, o município. São decorativas (`aria-hidden`) e só desenham quando visíveis. Há botão de pausa; com movimento reduzido, ficam paradas; sem WebGL, não aparecem.
- Logo: `layouts/partials/lockup.html` e `static/favicon.svg` vêm de `Marcas/` do design system; só o preenchimento herda o acento do tema.
- Idiomas: inglês (padrão, em `/`), português, espanhol, francês e chinês simplificado. Títulos de artigos e citações ficam no original, com tradução do título entre colchetes. O chinês usa as fontes do aparelho.

## Decisões

| Data | Decisão | Por quê |
| --- | --- | --- |
| 24/11/2026 | Rodapé só com ícones das redes (Simple Icons, CC0) e do RSS (Lucide), com nome acessível e alvo de 44 px; saem Linha editorial e Sobre, que estão no cabeçalho | Pedido da pessoa responsável; o RSS ficaria sem link visível |
| 24/11/2026 | Home: hero sem botões; seções "O que faço", Newsletter, Vídeos e Podcast, nessa ordem de rolagem | Pedido da pessoa responsável |
| 24/11/2026 | Cena WebGL com Three.js 0.187 servido do próprio site (`assets/js/vendor/three`, licença MIT): pontos que formam o símbolo na hero e mudam de forma por seção (folhas, onda, quadro 16:9, sinal de áudio) | Escolha da pessoa responsável (Three.js local em vez de WebGL puro) |
| 24/11/2026 | **Exceção controlada à seção 2.5** do design system: a cena só desenha quando a rolagem muda (sem laço), o terminal digita uma vez e o cursor pisca 3 vezes; com movimento reduzido, nada se move e a cena fica só na hero; sem WebGL, fica o símbolo hachurado em SVG | O 2.5 pede movimento curto e sem decoração; a pessoa aprovou esta exceção em 24/11/2026 |
| 24/11/2026 | Modelo de capa de relatório (`layouts/partials/capa-relatorio.html`), proporção A4, preenchido com título e data reais das análises; também substitui a imagem de post sem imagem (versão 16:9) | Nada inventado nas capas |
| 24/11/2026 | Terminal no estilo Ghostty com prompt do oh-my-bash, só com textos reais (slugs e título da última análise) e o método publicado (fato, fonte, posição) | Ilustra o processo sem dado fabricado |
| 24/11/2026 | Podcast sem episódios no site: player do Spotify (show) carregado só após clique; CSP passa a aceitar `open.spotify.com` em `frame-src` | Não há feed RSS do podcast ainda |
| 24/11/2026 | Canal do YouTube corrigido para `@jderossimolina` | Informado pela pessoa responsável |
| 24/11/2026 | "Sobre" e "Nossa linha editorial" viram uma página só, "Sobre" (`/sobre/`); `/nossa-linha-editorial/` redireciona para ela; sai do menu | Pedido da pessoa responsável |
| 24/11/2026 | Ordem da página Sobre: quem assina, análise, pesquisa e doutorado (com os artigos), método e linha; filiação partidária no fim, com o texto aprovado sem mudança | Mais ênfase em análise e doutorado; a filiação continua declarada (design system 5.2) |
| 24/11/2026 | Sai a linha de versão ("Versão 1, de 23/11/2026...") e a frase de vigência da página | Não faz sentido para quem lê |
| 24/11/2026 | Texto da página Sobre justificado (com hifenização), na mesma coluna, e cada bloco aparece ao chegar à tela (opacidade e 16 px, 400 ms, uma vez); sem JS ou com movimento reduzido, tudo visível | Pedido da pessoa responsável |
| 24/11/2026 | Artigos publicados em cards empilhados (`data/publicacoes.yaml`, shortcode `publicacoes`): o card clicado sobe e mostra autoria, periódico, DOI, citação ABNT e link; botão com `aria-expanded`; sem JS, lista aberta | Só os 3 artigos em periódico confirmados (Hoplos 2024, Gestão.org 2024, RBGI 2022); o Google Scholar bloqueou a consulta automática, os dados vêm do Crossref, do OpenAlex e das revistas |
| 24/11/2026 | Artigos passam a ser capas em leque, no mesmo modelo das capas de relatório; a capa escolhida sobe para a frente e os detalhes aparecem abaixo (o primeiro já vem aberto) | Referência enviada pela pessoa responsável |
| 24/11/2026 | Saem da página Sobre "Entidades de classe", "Inteligência artificial e imagens" e "Quem publica"; saem os rótulos acima do título da Sobre e da hero | Pedido da pessoa responsável |
| 24/11/2026 | Índice "Nesta página" sem caixa: lista numerada (mono, no acento) em duas colunas, entre linhas finas | Pedido para deixar o menu mais interessante |
| 24/11/2026 | Tema claro por botão no cabeçalho, escuro como padrão | Escolha da pessoa responsável |
| 24/11/2026 | Versão em inglês de interface, home e Sobre (tradução em rascunho); análises, vídeos e episódios continuam em português | Escolha da pessoa responsável |
| 26/11/2026 | Nova seção Análises (`/analises/`), escrita no Obsidian e importada por script, com ficha técnica acima do texto (fato com fonte e data, leitura, probabilidade e horizonte em faixa do Guia de Marca, o que observar, quem é afetado, correções); filtro por seção e tema; a Newsletter fica como coluna | Separar método (Análises) de posição semanal (Newsletter), a pedido da pessoa responsável |
| 26/11/2026 | Menu: Análises, Newsletter, Podcast, Vídeos, Sobre. As capas de relatório da home mostram as análises (enquanto não houver, a newsletter) | Análises como porta principal |
| 26/11/2026 | Sobre reescrita em terceira pessoa: acadêmico, consultor e lado declarado (pró-mercado, lente liberal-progressista); duas citações com autoria e fonte (McCloskey, 2016; Merquior, 2014, p. 80), sem retratos; contato `contato@jeronimo.caxias.br`; a filiação mantém o texto aprovado | Pedido da pessoa responsável; citações conferidas na fonte, sem imagem de licença incerta |
| 30/11/2026 | Retirada a extração automática da newsletter do Substack para o site (`substack: []` em `data/fontes.yaml` e remoção dos posts replicados); a página `/newsletter/` e o bloco da home direcionam para o Substack | Manter o site mais limpo, funcionalista e organizado para atuação em Relações Governamentais, deixando a coluna na própria newsletter |
| 30/11/2026 | Home institucionalizada (referências: Metapolítica, Casa Política, Poliarco, Dharma Politics): incluída seção "Atuação" com 4 pilares (risco político, relações governamentais, monitoramento regulatório e formação executiva) e bloco final "Contato institucional", usando apenas os tokens e componentes existentes do design system | Posicionar o site como casa institucional de análise de risco político e relações governamentais sem alterar o design system nem a página Sobre |
| 30/12/2026 | Identidade atualizada da v4.1.0 para a v4.8.0: paleta Night Fog, Magnolia Petal e Jazz Blue, monograma "J", wordmark em Inter e novo favicon; saem a textura com o símbolo antigo e a grade quadriculada do fundo | O site ainda usava cores e símbolo que hoje são legado |
| 30/12/2026 | Tema claro como padrão, em vez do escuro de 24/11/2026 | Escolha da pessoa responsável: site mais leve para leitura |
| 30/12/2026 | Margem de notas e índice em linhas no lugar dos cartões; os artigos vêm antes dos textos na home | Pedido de um site mais profissional, acadêmico e leve |
| 30/12/2026 | Textos de interface revistos ("Textos" no lugar de "Posts", chamadas com verbo); o post, a biografia e a filiação não mudaram, nem os endereços | Escopo aprovado pela pessoa responsável |
| 30/12/2026 | Texto de abertura (`.lede`) em Inter 400 a 20 px | Usa o tamanho do Título 3 da escala; o design system não define um nível de abertura |
| 30/12/2026 | Rodapé com os perfis pessoais LinkedIn, YouTube, Instagram, X e TikTok, mais o RSS; sai o Facebook. Vale só para o site: o design system (5.4) não lista LinkedIn e YouTube como canais da marca | Pedido da pessoa responsável |
| 30/12/2026 | "Posts" vira "Textos" também na página Sobre e no post de 08/12/2026; a lista de redes citada no post e em Caxias do Sul acompanha o rodapé | Pedido da pessoa responsável |
| 30/12/2026 | O tema claro como padrão do site deixa de ser exceção e entra no design system (v4.9.0) | Pedido da pessoa responsável |
| 31/12/2026 | Site reposicionado de "acadêmico e político" para acadêmico: risco político, comércio internacional e administração pública; menu Pesquisa, Textos e Sobre; `/caxias/` vira `/gestao-municipal/`, fora do menu | A pessoa responsável avaliou que o site parecia o de um candidato |
| 31/12/2026 | Sobre com formação e experiência; filiação partidária em nota curta de transparência no fim; consultoria não aparece | Escolhas da pessoa responsável; o Guia de Marca pede que a filiação seja declarada nesta página |
| 31/12/2026 | Página única, sem subpáginas, textos nem RSS; sai o texto de 08/12/2026; os endereços antigos redirecionam | Pedido da pessoa responsável, com andre.panisson.com como referência de organização |
| 31/12/2026 | Experiência, formação, docência e pareceres vindos dos currículos do Google Drive; entram Lattes e ORCID; saem premissas e método | Pedido da pessoa responsável; foco em credenciais acadêmicas e profissionais |
| 31/12/2026 | **Exceção à seção 2.5** do design system: animações WebGL contínuas, com pausa e respeito ao movimento reduzido | Pedido da pessoa responsável |
| 31/12/2026 | Sai do rodapé a nota de transparência sobre filiação partidária; o site deixa de mencioná-la | Pedido da pessoa responsável. O Guia de Marca foi ajustado na v4.9.1 |
| 31/12/2026 | Sai a abertura (título grande, texto e botões); a página começa em Sobre. A coluna passa a trazer cargo, instituição, temas, menu com ícones, Lattes e perfis em botões redondos, com o globo ao fundo. Rótulos de seção pequenos seguidos de um fio, artigos por ano e contato com ícones | Pedido da pessoa responsável: ficar mais parecido com andre.panisson.com. Cores, fontes e contraste continuam os do design system |
| 31/12/2026 | Coluna escura também no tema claro; etiquetas de 32 px com área de toque de 44 px | A coluna escura é a marca da referência; a etiqueta pequena não compete com o título do artigo |
| 31/12/2026 | Site em cinco idiomas, com inglês como padrão; a primeira visita segue o idioma do navegador, não o país; seletor ao lado do logo | Pedido da pessoa responsável. O GitHub Pages não informa o país, e o idioma do navegador acerta mais (viajantes, países com mais de um idioma) |
| 31/12/2026 | A coluna acompanha a rolagem no computador; abaixo de 1000 px, a barra com logo, idioma e menu fica fixa no topo | Pedido da pessoa responsável: o menu precisa estar sempre à mão |

## Perguntas em aberto

- Outras produções (Libertarianismo no Poder, 2019; Virtual Sensemaking, 2020; preprint no Zenodo, 2026) ficaram fora dos cards; entram se você quiser.

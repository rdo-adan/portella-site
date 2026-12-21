# Site — Portella Neves Advocacia

Site institucional de https://portellanevesadvocacia.com.br (HTML, CSS e JavaScript puros, sem build).
Hospedagem: **Cloudflare Pages**. Todo o site publicado fica na pasta `site/`.

## Estrutura

```
site/
├── index.html                 página inicial
├── inadimplencia/ recuperacao-de-credito/ assessoria-preventiva/
│   formatos-de-atuacao/ escritorio/   páginas de seção (mesmo conteúdo da home,
│                                      com título/descrição próprios; abrem já na seção certa)
├── 404.html                   página "não encontrada"
├── css/style.css              estilos (inclui as fontes auto-hospedadas no topo)
├── js/main.js                 menu, formulário → WhatsApp, rastreamento (GA4, Google Ads, Meta Pixel)
├── fonts/                     Albert Sans e Newsreader (woff2)
├── assets/                    imagens, logo, favicon
├── _headers                   cabeçalhos HTTP (cache e segurança) lidos pelo Cloudflare Pages
├── robots.txt  sitemap.xml
```

## Editar e ver localmente

```bash
cd site
python3 -m http.server 8000
# abra http://localhost:8000
```

Os rastreadores (GA4, Ads, Pixel) **não disparam** em localhost, para não sujar os dados.
Para testá-los localmente, abra com `?rastreio=on`.

**Ao publicar uma mudança de CSS ou JS**, troque a versão `?v=AAAAMMDD-N` em todos os `index.html`
(ex.: `style.css?v=20261221-1` → `style.css?v=20261222-1`), senão visitantes podem ver a versão antiga em cache.

## Publicar (deploy)

Com o repositório ligado ao Cloudflare Pages, **cada `git push` na branch `main` publica o site automaticamente**.

Configuração do projeto no Cloudflare Pages (uma vez só):

1. Cloudflare → *Workers & Pages* → *Create* → *Pages* → *Connect to Git* → escolha este repositório.
2. Build settings: **Framework preset:** None · **Build command:** (vazio) · **Build output directory:** `site`
3. Depois do primeiro deploy: *Custom domains* → *Set up a custom domain* → `portellanevesadvocacia.com.br`
   (e `www.portellanevesadvocacia.com.br`, se usado).
   Como o domínio já está na Cloudflare, o DNS é ajustado automaticamente. Se o domínio já estiver
   ligado a outro projeto Pages, remova-o de lá primeiro (é isso que faz a troca sem mudar o endereço).

## Prévias

O repositório é privado. Para ver mudanças antes de publicar, use o servidor local acima.
Depois de ligado ao Cloudflare Pages, cada branch diferente de `main` ganha um endereço de prévia
próprio (`<branch>.<projeto>.pages.dev`), que não dispara GA4/Ads/Pixel (o rastreamento só liga no domínio oficial).

## Regras de conteúdo

Site de advocacia: todo texto deve respeitar o Código de Ética da OAB e o **Provimento nº 205/2021**
(publicidade informativa, sem promessa de resultado, sem captação de clientela, sem preços).

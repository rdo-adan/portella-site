# Projeto: site da Portella Neves Advocacia

- Site estático em `site/` (HTML/CSS/JS puros, sem build), publicado no Cloudflare Pages (output dir `site`).
- Idioma: português do Brasil. Público: síndicos, administradoras e conselheiros de condomínios em Belém/PA.
- Conteúdo jurídico deve seguir o Provimento OAB nº 205/2021: informativo, sóbrio, sem promessa de resultado.
- Ao mudar CSS/JS, atualize `?v=` em todas as páginas `index.html` e `404.html`.
- As 5 páginas de seção repetem o corpo da home: edite só `site/index.html` e rode `python3 ferramentas/sincronizar-paginas.py`
  (copia o corpo e a versão `?v=` para as outras páginas e para a 404).
- As respostas das Dúvidas frequentes e o passo a passo da cobrança precisam de revisão do Dr. Felipe.
- Não remova os IDs de rastreamento (GA4 G-BR859MDMML, Google Ads AW-18438890219, Meta Pixel 1767541441037541).
- Skills úteis em `.claude/skills/`: frontend-design, web-design-guidelines, web-quality-audit, performance,
  core-web-vitals, accessibility, seo, best-practices, webapp-testing.

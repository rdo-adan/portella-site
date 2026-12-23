# Projeto: site da Portella Neves Advocacia

- Site estático em `site/` (HTML/CSS/JS puros, sem build), publicado no Cloudflare Pages (output dir `site`).
- Idioma: português do Brasil. Público: síndicos, administradoras e conselheiros de condomínios em Belém/PA.
- Conteúdo jurídico deve seguir o Provimento OAB nº 205/2021: informativo, sóbrio, sem promessa de resultado.
- Ao mudar CSS/JS, atualize `?v=` em todas as páginas `index.html` e `404.html`.
- As 5 páginas de serviço são GERADAS: o conteúdo próprio fica em `paginas/<nome>.html` (veja `paginas/README.md`);
  cabeçalho, seções reaproveitadas, dúvidas, contato e rodapé vêm de `site/index.html`.
  Depois de editar qualquer um dos dois, rode `python3 ferramentas/gerar-paginas.py`. Não edite `site/<nome>/index.html` à mão
  (só o `<head>` de cada uma, que o gerador preserva).
- Todo texto jurídico novo precisa de revisão do Dr. Felipe: veja `REVISAO.md`.
- Não remova os IDs de rastreamento (GA4 G-BR859MDMML, Google Ads AW-18438890219, Meta Pixel 1767541441037541).
- Skills úteis em `.claude/skills/`: frontend-design, web-design-guidelines, web-quality-audit, performance,
  core-web-vitals, accessibility, seo, best-practices, webapp-testing.

# Diagnóstico e plano de melhorias — portellanevesadvocacia.com.br

Auditoria em 21/12/2026 (Lighthouse 13, celular e desktop, no site publicado).

| Categoria | Celular | Desktop |
|---|---|---|
| Desempenho | 97 | 96 |
| Acessibilidade | 100 | 100 |
| Boas práticas | 96* | 96* |
| SEO | 100 | 100 |

\* Os erros de console apontados vieram do bloqueio de rede do ambiente de teste (GA, Pixel), não do site.

**Resumo:** o site é bem construído (HTML/CSS/JS puros, já no Cloudflare Pages, com JSON-LD, Open Graph,
sitemap, rastreamento GA4/Ads/Pixel e formulário que abre o WhatsApp). Não precisa ser refeito.
O ganho está em conteúdo, conversão e alguns ajustes técnicos.

## Já feito nesta versão

1. **Fontes auto-hospedadas** — o CSS do Google Fonts bloqueava a renderização (~0,8 s no celular).
2. **Fotos em WebP** — foto da caneta 442 KB → 165 KB; foto do Felipe 120 KB → 31 KB (JPG mantido como reserva).
3. **Menu levava ao lugar errado** — "Recuperação de crédito", "Preventivo" etc. abriam páginas idênticas à home,
   no topo. Agora cada página abre direto na seção correspondente.
4. Página 404 própria, ícone para iPhone, `og:site_name`, sitemap com data nova.
5. Arquivo `_headers`: cache longo para fontes/imagens e cabeçalhos de segurança.

## Próximas melhorias recomendadas (por impacto)

### Alta
- **Conteúdo próprio em cada página de serviço.** Hoje as 5 páginas repetem o corpo da home; para o Google
  são cópias. Uma página real de "Recuperação de crédito condominial em Belém" (como funciona a cobrança
  extrajudicial e judicial, documentos necessários, prazos de prescrição, perguntas frequentes) tende a
  aparecer em buscas como "cobrança condomínio Belém". Precisa de texto validado pelo Dr. Felipe.
- **Perguntas frequentes (FAQ)** com marcação `FAQPage` — ex.: "O condomínio pode cobrar juros e multa?",
  "Quando a dívida de condomínio prescreve?", "Dá para penhorar o imóvel por dívida de condomínio?".
- **Google Business Profile** — conferir se existe e se aponta para o site, com mesmo endereço/telefone.

### Média
- Confirmar o 2º WhatsApp, (91) 8111-2848: tem 8 dígitos, formato de fixo.
- E-mail `contato@portellaneves.com` usa outro domínio que não o do site; avaliar `contato@portellanevesadvocacia.com.br`.
- Banner de consentimento de cookies (LGPD): GA, Ads e Pixel carregam sem pedir consentimento.
- Perfis sociais (Instagram/LinkedIn) no rodapé e no JSON-LD (`sameAs`).
- Seção curta de conteúdo/artigos ("Blog do síndico") para atrair buscas recorrentes.

### Baixa
- Minificar CSS e JS (ganho ~6 KB).
- Imagem `og.jpg` com 1200×630 e texto legível para compartilhamento no WhatsApp.

Todo texto novo deve respeitar o Provimento OAB nº 205/2021 (caráter informativo, sem promessa de resultado).

#!/usr/bin/env python3
"""Gera as páginas de serviço (site/<nome>/index.html) a partir de:
  - site/index.html  → cabeçalho, menu, seções reaproveitadas, dúvidas, contato e rodapé
  - paginas/<nome>.html → conteúdo próprio de cada página
  - o <head> já existente em cada site/<nome>/index.html (título, descrição, canonical)

Uso (na raiz do repositório):  python3 ferramentas/gerar-paginas.py
Rode sempre que editar a home ou um arquivo de paginas/.
"""
import json, pathlib, re

RAIZ = pathlib.Path(__file__).resolve().parent.parent
SITE, PAGS = RAIZ / "site", RAIZ / "paginas"
URL = "https://portellanevesadvocacia.com.br"
ARROW = '<svg class="ico" aria-hidden="true"><use href="#i-arrow"/></svg>'

PAGINAS = {  # ordem = ordem do menu
    "inadimplencia": "Quando agir, quais encargos a lei permite e o que a gestão pode organizar.",
    "recuperacao-de-credito": "Etapas da cobrança, documentos necessários e prazo de cinco anos.",
    "assessoria-preventiva": "O que o acompanhamento contínuo pode incluir na rotina do condomínio.",
    "formatos-de-atuacao": "Demanda pontual ou assessoria recorrente, lado a lado.",
    "escritorio": "Trajetória, responsável e endereço do escritório em Belém.",
}

home = (SITE / "index.html").read_text(encoding="utf-8")
versao = re.search(r"style\.css\?v=([\w-]+)", home).group(1)
corpo = home[home.index("<body"):]
i_main = corpo.index('<main id="conteudo">') + len('<main id="conteudo">\n')
pre, post = corpo[:i_main], corpo[corpo.index("</main>"):]

secoes = {m.group(2): m.group(1) for m in re.finditer(
    r'(<section class="[^"]*" id="([\w-]+)".*?</section>)', corpo[i_main:corpo.index("</main>")], re.S)}

def sem_numero(html):
    """Nas páginas internas, o rótulo '02 Recuperação de crédito' perde a numeração da home."""
    html = re.sub(r'\n[^\n]*data-so-home[^\n]*', "", html)   # links "página completa" só na home
    return re.sub(r'(<p class="sobre[^"]*">)<b>\d+</b>\s*', r"\1", html)

def duvidas(nums):
    sec = secoes["duvidas"]
    itens = re.findall(r'(        <details class="duvida".*?</details>\n)', sec, re.S)
    escolhidos = "".join(itens[n - 1] for n in nums)
    ini = sec.index(itens[0]); fim = sec.index(itens[-1]) + len(itens[-1])
    return sem_numero(sec[:ini] + escolhidos + sec[fim:])

def titulo_de(nome):
    return re.search(r"<!-- titulo: (.*?) -->", (PAGS / f"{nome}.html").read_text(encoding="utf-8")).group(1)

for nome, resumo in PAGINAS.items():
    frag = (PAGS / f"{nome}.html").read_text(encoding="utf-8")
    titulo = titulo_de(nome)
    frag = re.sub(r"<!-- titulo: .*? -->\n", "", frag)
    frag = re.sub(r"<!-- secao:([\w-]+) -->", lambda m: sem_numero(secoes[m.group(1)]), frag)
    frag = re.sub(r"<!-- duvidas:([\d,]+) -->", lambda m: duvidas([int(x) for x in m.group(1).split(",")]), frag)
    frag = frag.replace("<!-- migalhas -->", f'<nav class="migalhas h-a1" aria-label="Você está em"><a href="/">Início</a><span aria-hidden="true">/</span><span aria-current="page">{titulo}</span></nav>')

    # outras áreas
    outras = "\n".join(
        f'      <li><a class="outra" href="/{n}/"><b>{titulo_de(n)}</b><span>{r}</span>{ARROW}</a></li>'
        for n, r in PAGINAS.items() if n != nome)
    frag += f'''
<!-- ============ OUTRAS ÁREAS ============ -->
<nav class="sec sec--escuro outras" aria-labelledby="h-outras">
  <div class="wrap">
    <p class="sobre rv">Continue navegando</p>
    <h2 id="h-outras" class="rv">Outras áreas de <em>atuação.</em></h2>
    <ul class="outras__lista rv">
{outras}
    </ul>
  </div>
</nav>

{sem_numero(secoes["contato"])}
'''
    # índice "Nesta página": seções com rótulo, depois do topo
    alvos = re.findall(r'<section class="sec[^"]*" id="([\w-]+)"[^>]*>\s*<div class="wrap[^"]*">.*?<p class="sobre[^"]*">([^<]+)</p>', frag, re.S)
    indice = "\n".join(f'        <li><a href="#{i}">{t.strip()}</a></li>' for i, t in alvos)
    frag = frag.replace("<!-- indice -->", f'''<nav class="indice h-a5" aria-label="Nesta página">
      <p>Nesta página</p>
      <ol>
{indice}
      </ol>
    </nav>''')

    # menu: marca a página atual
    topo = pre.replace(f'<a href="/{nome}/">', f'<a href="/{nome}/" class="is-ativo" aria-current="page">')

    p = SITE / nome / "index.html"
    atual = p.read_text(encoding="utf-8")
    head = atual[: atual.index("<body")]
    head = re.sub(r"(style\.css|main\.js)\?v=[\w-]+", lambda m: f"{m.group(1)}?v={versao}", head)
    ld = {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": "Início", "item": URL + "/"},
        {"@type": "ListItem", "position": 2, "name": titulo, "item": f"{URL}/{nome}/"}]}
    bloco_ld = f'<!-- migalhas-ld -->\n<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>\n<!-- /migalhas-ld -->\n'
    head = re.sub(r"<!-- migalhas-ld -->.*?<!-- /migalhas-ld -->\n", "", head, flags=re.S)
    head = head.replace("</head>", bloco_ld + "</head>")
    # âncoras do menu e do rodapé que não existem nesta página levam à home
    ids = set(re.findall(r'\bid="([\w-]+)"', topo + frag + post))
    def ancora(html):
        return re.sub(r'href="#([\w-]+)"', lambda m: m.group(0) if m.group(1) in ids else f'href="/#{m.group(1)}"', html)
    novo = head + ancora(topo) + frag + "\n" + ancora(post)
    if novo != atual:
        p.write_text(novo, encoding="utf-8"); print("gerada:", p.relative_to(RAIZ))

# 404 acompanha a versão do CSS
p = SITE / "404.html"; t = p.read_text(encoding="utf-8")
t2 = re.sub(r"style\.css\?v=[\w-]+", f"style.css?v={versao}", t)
if t2 != t: p.write_text(t2, encoding="utf-8"); print("atualizada: site/404.html")

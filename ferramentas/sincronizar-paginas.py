#!/usr/bin/env python3
"""Copia o <body> de site/index.html para as páginas de seção, mantendo o <head> de cada uma.

Uso (na raiz do repositório):  python3 ferramentas/sincronizar-paginas.py
Rode sempre depois de editar o corpo da página inicial.
"""
import pathlib, re, sys

raiz = pathlib.Path(__file__).resolve().parent.parent / "site"
PAGINAS = ["inadimplencia", "recuperacao-de-credito", "assessoria-preventiva", "formatos-de-atuacao", "escritorio"]

home = (raiz / "index.html").read_text(encoding="utf-8")
corpo = home[home.index("<body"):]
# blocos que só fazem sentido na home (ex.: JSON-LD de perguntas frequentes)
corpo = re.sub(r"<!-- so-home -->.*?<!-- /so-home -->\n?", "", corpo, flags=re.S)
# a versão de CSS/JS no <head> acompanha a da home
versao = re.search(r"style\.css\?v=([\w-]+)", home).group(1)

for nome in PAGINAS:
    p = raiz / nome / "index.html"
    html = p.read_text(encoding="utf-8")
    novo = html[: html.index("<body")] + corpo
    novo = re.sub(r"(style\.css|main\.js)\?v=[\w-]+", lambda m: f"{m.group(1)}?v={versao}", novo)
    if novo != html:
        p.write_text(novo, encoding="utf-8")
        print("atualizada:", p.relative_to(raiz.parent))
for extra in ["404.html"]:
    p = raiz / extra
    t = p.read_text(encoding="utf-8")
    t2 = re.sub(r"style\.css\?v=[\w-]+", f"style.css?v={versao}", t)
    if t2 != t:
        p.write_text(t2, encoding="utf-8"); print("atualizada:", p.relative_to(raiz.parent))
sys.exit(0)

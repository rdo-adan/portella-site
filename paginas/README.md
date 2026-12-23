# Conteúdo próprio das páginas de serviço

Cada arquivo aqui é o miolo de uma página (`site/<nome>/index.html`). Cabeçalho, menu, contato, rodapé
e o `<head>` de cada página vêm do site; o gerador junta tudo:

    python3 ferramentas/gerar-paginas.py

Marcadores que podem ser usados dentro dos arquivos:

- `<!-- secao:ID -->` — copia uma seção da página inicial (ex.: `recuperacao`, `preventivo`, `formatos`, `escritorio`, `atuacao`).
- `<!-- duvidas:1,3,5 -->` — inclui só essas perguntas (numeradas na ordem da home, a partir de 1).

Primeira linha de cada arquivo: `<!-- titulo: Nome curto da página -->` (usado na trilha "Início / ...").

**Todo texto jurídico precisa de revisão do Dr. Felipe antes de ir para o domínio oficial.**

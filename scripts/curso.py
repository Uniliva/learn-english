#!/usr/bin/env python3
"""Ferramentas do curso. Só usa a biblioteca padrão do Python.

Uso:
  python3 scripts/curso.py indice
      Regera o docs/indice.md lendo o cabeçalho (frontmatter) de todos os arquivos.

  python3 scripts/curso.py nova-licao docs/curso/nivel-1-basico/modulo-02-primeiro-dia "Título da lição"
      Cria a próxima lição do módulo a partir de docs/_modelos/licao.md.

  python3 scripts/curso.py novo-modulo docs/curso/nivel-1-basico "Título do módulo"
      Cria a próxima pasta de módulo com index.md a partir de docs/_modelos/modulo.md.

  python3 scripts/curso.py novo-nivel "Nome do nível" C2
      Cria a próxima pasta de nível em docs/curso/.

  python3 scripts/curso.py novo-item docs/trilhas/phrasal-verbs "Título"
      Cria o próximo item numerado de uma trilha extra a partir de docs/_modelos/trilha-item.md.
"""
import os
import re
import sys
import unicodedata
from datetime import date

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DOCS = os.path.join(RAIZ, "docs")
MODELOS = os.path.join(DOCS, "_modelos")
STATUS = {"planejado": "⚪", "rascunho": "🟡", "pronto": "🟢"}


def slug(texto):
    t = unicodedata.normalize("NFKD", texto).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "-", t.lower()).strip("-")


def ler_frontmatter(caminho):
    try:
        with open(caminho, encoding="utf-8") as f:
            texto = f.read()
    except OSError:
        return {}
    m = re.match(r"^---\n(.*?)\n---", texto, re.S)
    if not m:
        return {}
    dados = {}
    for linha in m.group(1).splitlines():
        if ":" in linha:
            k, v = linha.split(":", 1)
            v = v.strip()
            if len(v) >= 2 and v[0] == v[-1] == '"':
                v = v[1:-1].replace('\\"', '"')
            dados[k.strip()] = v
    return dados


def proximo_numero(pasta, prefixo):
    nums = []
    for nome in os.listdir(pasta):
        m = re.match(rf"^{prefixo}-(\d+)", nome)
        if m:
            nums.append(int(m.group(1)))
    return max(nums, default=0) + 1


def preencher_modelo(nome_modelo, valores):
    with open(os.path.join(MODELOS, nome_modelo), encoding="utf-8") as f:
        texto = f.read()
    if "titulo" in valores:
        # aspas no cabeçalho para títulos com ":" não quebrarem o YAML
        valores = dict(valores, titulo_yaml='"' + str(valores["titulo"]).replace('"', '\\"') + '"')
    for k, v in valores.items():
        texto = texto.replace("{{" + k + "}}", str(v))
    return texto


def criar(caminho, texto):
    if os.path.exists(caminho):
        sys.exit(f"Já existe: {caminho}")
    os.makedirs(os.path.dirname(caminho), exist_ok=True)
    with open(caminho, "w", encoding="utf-8") as f:
        f.write(texto)
    print("Criado:", os.path.relpath(caminho, RAIZ))


def ordenados(pasta, prefixo):
    return sorted(n for n in os.listdir(pasta) if n.startswith(prefixo))


def cmd_indice():
    linhas = ["---", "sidebar_position: 99", "---", "", "# 📑 Índice do curso", "",
              "> Gerado por `python3 scripts/curso.py indice`. Não edite à mão.", "",
              "Legenda: ⚪ planejado · 🟡 rascunho · 🟢 pronto", ""]
    total = {k: 0 for k in STATUS}
    curso = os.path.join(DOCS, "curso")
    for nivel in ordenados(curso, "nivel-"):
        pn = os.path.join(curso, nivel)
        fn = ler_frontmatter(os.path.join(pn, "index.md"))
        linhas.append(f"## [Nível {fn.get('nivel', '?')}: {fn.get('titulo', nivel)} ({fn.get('cefr', '')})](curso/{nivel}/index.md)")
        linhas.append("")
        for mod in ordenados(pn, "modulo-"):
            pm = os.path.join(pn, mod)
            fm = ler_frontmatter(os.path.join(pm, "index.md"))
            st = fm.get("status", "planejado")
            linhas.append(f"- {STATUS.get(st, '⚪')} [Módulo {fm.get('modulo', '?')}: {fm.get('titulo', mod)}](curso/{nivel}/{mod}/index.md)")
            for arq in ordenados(pm, "licao-") + [a for a in ("revisao.md",) if os.path.exists(os.path.join(pm, a))]:
                fl = ler_frontmatter(os.path.join(pm, arq))
                stl = fl.get("status", "rascunho")
                total[stl] = total.get(stl, 0) + 1
                linhas.append(f"  - {STATUS.get(stl, '🟡')} [{fl.get('titulo', arq)}](curso/{nivel}/{mod}/{arq})")
        if os.path.exists(os.path.join(pn, "chefao.md")):
            linhas.append(f"- 👾 [Chefão do nível](curso/{nivel}/chefao.md)")
        linhas.append("")
    trilhas = os.path.join(DOCS, "trilhas")
    linhas += ["## Trilhas extras", ""]
    for tr in sorted(os.listdir(trilhas)):
        pt = os.path.join(trilhas, tr)
        if not os.path.isdir(pt):
            continue
        ft = ler_frontmatter(os.path.join(pt, "index.md"))
        itens = sorted(a for a in os.listdir(pt) if re.match(r"^\d+", a))
        linhas.append(f"- [{ft.get('titulo', tr)}](trilhas/{tr}/index.md) ({len(itens)} itens)")
        for it in itens:
            fi = ler_frontmatter(os.path.join(pt, it))
            linhas.append(f"  - {STATUS.get(fi.get('status', 'rascunho'), '🟡')} [{fi.get('titulo', it)}](trilhas/{tr}/{it})")
    linhas += ["", f"**Lições:** {total.get('pronto', 0)} prontas, {total.get('rascunho', 0)} em rascunho."]
    with open(os.path.join(DOCS, "indice.md"), "w", encoding="utf-8") as f:
        f.write("\n".join(linhas) + "\n")
    print("docs/indice.md atualizado.")


def cmd_nova_licao(pasta_modulo, titulo):
    pm = os.path.join(RAIZ, pasta_modulo)
    fm = ler_frontmatter(os.path.join(pm, "index.md"))
    n = proximo_numero(pm, "licao")
    caminho = os.path.join(pm, f"licao-{n:02d}-{slug(titulo)}.md")
    criar(caminho, preencher_modelo("licao.md", {
        "titulo": titulo, "nivel": fm.get("nivel", "?"), "modulo": fm.get("modulo", "?"),
        "licao": f"{n:02d}", "data": date.today().isoformat()}))


def cmd_novo_modulo(pasta_nivel, titulo):
    pn = os.path.join(RAIZ, pasta_nivel)
    fn = ler_frontmatter(os.path.join(pn, "index.md"))
    n = proximo_numero(pn, "modulo")
    caminho = os.path.join(pn, f"modulo-{n:02d}-{slug(titulo)}", "index.md")
    criar(caminho, preencher_modelo("modulo.md", {
        "titulo": titulo, "nivel": fn.get("nivel", "?"), "modulo": f"{n:02d}"}))
    print("Lembre de adicionar o módulo na tabela de docs/plano.md e no index.md do nível.")


def cmd_novo_nivel(nome, cefr):
    curso = os.path.join(DOCS, "curso")
    # níveis começam em 0, então o próximo é o maior + 1
    nums = [int(re.match(r"nivel-(\d+)", d).group(1)) for d in os.listdir(curso) if d.startswith("nivel-")]
    n = max(nums) + 1 if nums else 0
    caminho = os.path.join(curso, f"nivel-{n}-{slug(nome)}", "index.md")
    criar(caminho, f"---\ntipo: nivel\ntitulo: \"{nome}\"\nnivel: {n}\ncefr: {cefr}\n---\n\n# Nível {n}: {nome} ({cefr})\n\n## Módulos\n\n")


def cmd_novo_item(pasta_trilha, titulo):
    pt = os.path.join(RAIZ, pasta_trilha)
    nums = [int(re.match(r"^(\d+)", a).group(1)) for a in os.listdir(pt) if re.match(r"^\d+", a)]
    n = max(nums, default=0) + 1
    caminho = os.path.join(pt, f"{n:02d}-{slug(titulo)}.md")
    criar(caminho, preencher_modelo("trilha-item.md", {"titulo": titulo, "data": date.today().isoformat()}))


if __name__ == "__main__":
    args = sys.argv[1:]
    cmds = {"indice": (cmd_indice, 0), "nova-licao": (cmd_nova_licao, 2),
            "novo-modulo": (cmd_novo_modulo, 2), "novo-nivel": (cmd_novo_nivel, 2),
            "novo-item": (cmd_novo_item, 2)}
    if not args or args[0] not in cmds or len(args) - 1 != cmds[args[0]][1]:
        print(__doc__)
        sys.exit(1)
    cmds[args[0]][0](*args[1:])

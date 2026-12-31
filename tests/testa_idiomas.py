"""Confere se os cinco arquivos de data/textos/ têm os mesmos campos e a mesma quantidade de itens."""
from pathlib import Path
import sys

import yaml

PASTA = Path(__file__).resolve().parent.parent / "data" / "textos"


def forma(v, caminho=""):
    if isinstance(v, dict):
        return {c for k, x in v.items() for c in forma(x, f"{caminho}.{k}")}
    if isinstance(v, list):
        return {c for i, x in enumerate(v) for c in forma(x, f"{caminho}[{i}]")}
    return {caminho} if str(v or "").strip() else {f"{caminho} VAZIO"}


textos = {p.stem: forma(yaml.safe_load(p.read_text(encoding="utf-8"))) for p in PASTA.glob("*.yaml")}
erros = [] if set(textos) == {"en", "pt", "es", "fr", "zh"} else [f"idiomas: {sorted(textos)}"]
for idioma, campos in sorted(textos.items()):
    erros += [f"{idioma}: difere de pt em {c}" for c in sorted(campos ^ textos.get("pt", set()))]
    erros += [f"{idioma}: {c}" for c in campos if c.endswith("VAZIO")]
print("\n".join(erros) or "ok")
sys.exit(bool(erros))

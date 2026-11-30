#!/usr/bin/env python3
"""Testes offline da replicação: python3 tests/testa_sincronizar.py
Nada aqui escreve em content/: a saída vai para uma pasta temporária."""
import subprocess, sys, tempfile
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(RAIZ / "ferramentas"))
import sincronizar as s  # noqa: E402
from limpeza import limpa_html  # noqa: E402

# 1. limpeza de HTML
sujo = ('<div class="subscription-widget-wrap"><form><input type="email"><button>Assine</button></form></div>'
        '<script>alert(1)</script><p onclick="x()">Texto <a href="javascript:alert(1)">mau</a> '
        '<a href="https://ok.com">bom</a></p><img src="https://a/p.gif" width="1" height="1"><iframe src="x"></iframe><p>fim</p>')
limpo = limpa_html(sujo)
assert "script" not in limpo and "form" not in limpo and "onclick" not in limpo and "javascript:" not in limpo, limpo
assert "https://ok.com" in limpo and "<p>fim</p>" in limpo and "p.gif" not in limpo, limpo

# 1b. vetores que a versão anterior deixava passar
assert "//evil" not in limpa_html('<a href="//evil.example/x">a</a>'), "link protocol-relative"
assert "<img" not in limpa_html('<img src="httpx:foo">') and "<img" not in limpa_html('<img src="data:image/png;base64,AA">')
assert "<img" not in limpa_html('<img src="http://inseguro.example/a.jpg">'), "imagem http deve ser descartada"
assert "{{" not in limpa_html("{{< ref \"x\" >}} {{% y %}}"), "shortcode do Hugo"
assert "<script" not in limpa_html('<svg><script>alert(1)</script></svg>')
assert "<style" not in limpa_html("<style>a{}</style>texto")
assert "app-store-redirect" not in limpa_html('<div class="app-marketing-banner">Baixe o app</div><a href="https://substack.com/app/app-store-redirect?x=1">App</a><p>fim</p>')
assert "<a" not in limpa_html('<a href="https://ok.com">   </a><p>fim</p>'), "link vazio deve ser removido"
# elemento descartado aninhado e mal fechado não pode engolir o resto do post
assert limpa_html("<form><div>x<form>y</div>z</form><p>resto</p>").endswith("<p>resto</p>")
# tags permitidas abertas e nunca fechadas não vazam para o layout
assert limpa_html("<p>a <a href='https://x.com'>b").count("</") == 2
assert limpa_html("<div><p>um</div><p>dois</p>") == "<p>um</p><p>dois</p>"
# sem linhas em branco e sempre em bloco HTML: impede injeção de Markdown no Goldmark
md_inj = limpa_html("<p>oi</p>\n\n![pixel](http://rastreador.example/p.gif)")
assert "\n" not in md_inj and md_inj.startswith("<p>"), md_inj
assert limpa_html("![pixel](http://rastreador.example/p.gif)").startswith("<p>")
pre_limpo = limpa_html("<pre>linha1\n\nlinha2</pre>")
assert "\n" not in pre_limpo and "&#10;&#10;" in pre_limpo, pre_limpo
assert "<img" not in limpa_html('<img src="https://a/p.gif" width="1px" height="1px">')
assert "segredo" not in limpa_html('<section class="paywall"><p>segredo</p></section><p>fim</p>')

# 2. idempotência e respeito a arquivos do usuário
tmp = Path(tempfile.mkdtemp())
rel = {"escritos": 0, "iguais": 0, "ignorados": 0, "falhas": []}
s.escreve(tmp, "a.md", {"title": "A"}, "corpo", rel)
s.escreve(tmp, "a.md", {"title": "A"}, "corpo", rel)
assert (rel["escritos"], rel["iguais"]) == (1, 1), rel
(tmp / "b.md").write_text("---\ntitle: Meu\n---\ntexto meu\n", encoding="utf-8")
s.escreve(tmp, "b.md", {"title": "Outro"}, "x", rel)
# "gerado: true" no corpo ou no título não faz um arquivo do usuário virar sobrescrevível
(tmp / "c.md").write_text("---\ntitle: 'gerado: true'\n---\ngerado: true\n", encoding="utf-8")
s.escreve(tmp, "c.md", {"title": "Outro"}, "x", rel)
# arquivo sem front matter também é do usuário (antes: IndexError derrubava a fonte inteira)
(tmp / "d.md").write_text("só texto\n", encoding="utf-8")
s.escreve(tmp, "d.md", {"title": "Outro"}, "x", rel)
assert rel["ignorados"] == 3 and "texto meu" in (tmp / "b.md").read_text(encoding="utf-8"), rel

# 3. só https público (inclusive em redirects e front matter), XML sem DTD e leitura dos feeds de teste
for url in ("http://x.com/feed", "file:///etc/passwd", "https://x.com/a b",
            "https://127.0.0.1/feed", "https://169.254.169.254/latest", "https://localhost/feed",
            "https://user:pass@example.com/feed"):
    try:
        s.baixa(url)
    except RuntimeError:
        pass
    else:
        raise AssertionError(f"baixa aceitou {url}")
for redir in ("http://downgrade.example/feed", "https://127.0.0.1/feed", "https://169.254.169.254/meta"):
    try:
        s._SoHttpsRedirect().redirect_request(None, None, 302, "Found", {}, redir)
    except RuntimeError:
        pass
    else:
        raise AssertionError(f"redirect inseguro foi aceito: {redir}")
try:
    s._parse_xml(b'<?xml version="1.0"?><!DOCTYPE foo [<!ENTITY x "y">]><rss/>')
except RuntimeError:
    pass
else:
    raise AssertionError("XML com DOCTYPE/ENTITY foi aceito")
try:
    s.escreve(tmp, "../fora.md", {"title": "X"}, "corpo", rel)
except RuntimeError:
    pass
else:
    raise AssertionError("path traversal em escreve foi aceito")
_, fm_seg, _ = s.monta_post(
    {"titulo": "Teste", "link": "javascript:alert(1)", "data": None, "descricao": "d", "corpo": "<p>ok</p>",
     "imagem": "http://inseguro.example/i.jpg", "audio": "http://inseguro.example/a.mp3", "duracao": ""},
    "jeronimo", "podcast",
)
assert "origem" not in fm_seg and "imagem" not in fm_seg and "audio" not in fm_seg, fm_seg
saida = Path(tempfile.mkdtemp())
r = subprocess.run([sys.executable, str(RAIZ / "ferramentas" / "sincronizar.py"), "--offline", str(RAIZ / "tests" / "fixtures"),
                    "--saida", str(saida)], capture_output=True, text=True)
assert r.returncode == 0 and "0 falhas" in r.stdout, r.stdout + r.stderr
assert any((saida / "videos").glob("*.md")), "nenhum vídeo foi escrito na pasta de saída"
assert not (saida / "newsletter").exists(), "newsletter do Substack não deve ser replicada automaticamente"
print("ok")

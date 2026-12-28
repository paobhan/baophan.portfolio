"""Turns the seasonal colours in css/*.css into theme tokens: #8e1f24 -> var(--t-8e1f24,#8e1f24).
The fallback is the Christmas colour, so a theme only has to define the --t-* tokens.
Writes the New Year values to css/theme-newyear-tokens.css. Run once."""
import re, colorsys, pathlib
root = pathlib.Path(__file__).resolve().parent.parent / "css"
files = ["style.css", "decor.css", "polish.css", "v4.css", "v5.css"]
SKIP = re.compile(r"\.ic\.|\.dot|dotPulse|data:image")
tok, rgbtok = {}, {}
def remap(r, g, b):
    h, l, s = colorsys.rgb_to_hls(r/255, g/255, b/255); h *= 360
    if s < .15: return None
    if (h >= 342 or h <= 14) and l < .75: nh, ns, nl = 230, s*.82, l*1.04            # reds -> midnight blue
    elif 115 <= h <= 175: nh, ns, nl = 334, min(1, s*1.75+.08), min(1, l*1.3)         # pines -> party rose
    elif 14 < h <= 36 and l < .37: nh, ns, nl = 243, s*.75, l*.95                     # browns -> night violet
    else: return None
    return tuple(round(c*255) for c in colorsys.hls_to_rgb(nh/360, nl, ns))
def hx(m):
    v = m.group(1).lower()
    if len(v) == 3: v = "".join(c*2 for c in v)
    n = remap(*(int(v[i:i+2], 16) for i in (0, 2, 4)))
    if not n: return m.group(0)
    tok[v] = "#%02x%02x%02x" % n
    return f"var(--t-{v},#{v})"
def rg(m):
    r, g, b = (int(x) for x in m.group(1, 2, 3)); n = remap(r, g, b)
    if not n: return m.group(0)
    k = "%02x%02x%02x" % (r, g, b); rgbtok[k] = "%d %d %d" % n
    return f"rgb(var(--a-{k},{r} {g} {b}) / {m.group(4)})"
for f in files:
    p = root / f; out = []
    for line in p.read_text(encoding="utf8").split("\n"):
        if not SKIP.search(line) and "var(--t-" not in line:
            line = re.sub(r"rgba\((\d+),\s*(\d+),\s*(\d+),\s*([\d.]+)\)", rg, line)
            line = re.sub(r"(?<![\w-])#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b", hx, line)
        out.append(line)
    p.write_text("\n".join(out), encoding="utf8")
body = "".join(f"  --t-{k}:{v};\n" for k, v in sorted(tok.items())) + "".join(f"  --a-{k}:{v};\n" for k, v in sorted(rgbtok.items()))
(root / "theme-newyear-tokens.css").write_text("/* New Year colours for the tokens used across the site (Christmas = the fallbacks) */\nhtml[data-theme=\"newyear\"]{\n" + body + "}\n", encoding="utf8")
print(len(tok), len(rgbtok))

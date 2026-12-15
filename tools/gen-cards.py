"""Illustration cards for lots without a real photo (image "g:card" in tools/lots.py).

Draws a language-neutral SVG (lot format + product-type glyph, site colours) and writes
public/lots/{slug}-md.webp (960x720) and -sm.webp (480x360). These are illustrations,
not product photos. Needs rsvg-convert and ImageMagick.  Run: python3 tools/gen-cards.py
"""
import os, subprocess, sys, tempfile
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from lots import L

FOREST, FOREST2, BRASS, CREAM, KRAFT, KRAFT2 = "#173A2A", "#1F4A36", "#C9A24E", "#F3ECDB", "#D8B98A", "#C39F6C"

# Product glyphs drawn in a 100x100 box (stroke = forest).
G = {
    "console": '<rect x="10" y="30" width="80" height="44" rx="22" fill="none" stroke-width="7"/><path d="M30 44v16M22 52h16" stroke-width="7"/><circle cx="66" cy="46" r="5"/><circle cx="76" cy="56" r="5"/>',
    "handheld": '<rect x="6" y="28" width="88" height="46" rx="10" fill="none" stroke-width="7"/><rect x="26" y="36" width="48" height="30" rx="3" fill="none" stroke-width="5"/><circle cx="16" cy="44" r="4"/><circle cx="84" cy="58" r="4"/>',
    "phone": '<rect x="30" y="8" width="40" height="84" rx="8" fill="none" stroke-width="7"/><path d="M44 80h12" stroke-width="6"/>',
    "tablet": '<rect x="14" y="12" width="72" height="78" rx="8" fill="none" stroke-width="7"/><circle cx="50" cy="80" r="4"/>',
    "watch": '<rect x="28" y="28" width="44" height="44" rx="12" fill="none" stroke-width="7"/><path d="M38 28V8h24v20M38 72v20h24V72" fill="none" stroke-width="6"/><path d="M50 40v12l8 6" fill="none" stroke-width="5"/>',
    "headphones": '<path d="M16 62V50a34 34 0 0 1 68 0v12" fill="none" stroke-width="7"/><rect x="10" y="56" width="18" height="30" rx="6"/><rect x="72" y="56" width="18" height="30" rx="6"/>',
    "kitchen": '<path d="M14 44h72v30a12 12 0 0 1-12 12H26a12 12 0 0 1-12-12z" fill="none" stroke-width="7"/><path d="M6 44h88M40 34h20" stroke-width="7"/><path d="M34 14c0 8 6 8 6 16M50 12c0 8 6 8 6 16" fill="none" stroke-width="4"/>',
    "appliance": '<path d="M30 10h40l-6 48H36z" fill="none" stroke-width="7"/><rect x="26" y="62" width="48" height="28" rx="6" fill="none" stroke-width="7"/><circle cx="50" cy="76" r="5"/>',
    "mixed": '<path d="M50 8l38 20v44L50 92 12 72V28z" fill="none" stroke-width="7"/><path d="M12 28l38 20 38-20M50 48v44" fill="none" stroke-width="6"/>',
    "bins": '<path d="M12 40h76l-8 48H20z" fill="none" stroke-width="7"/><rect x="24" y="16" width="20" height="24" rx="3" fill="none" stroke-width="5"/><circle cx="62" cy="28" r="10" fill="none" stroke-width="5"/>',
}
GLYPH = {
    "ps4-console-pallet": "console", "xbox-series-console-pallet": "console", "switch-handheld-console-case-pack": "handheld",
    "galaxy-smartphones-case-pack": "phone", "unlocked-android-phones-pallet": "phone", "tablets-mixed-case-pack": "tablet",
    "smartwatch-fitness-tracker-case-pack": "watch", "headphones-earbuds-gaylord": "headphones",
    "commercial-kitchen-equipment-pallet": "kitchen", "small-appliances-truckload": "appliance",
    "online-returns-gaylord": "mixed", "online-returns-truckload": "mixed", "bin-store-restock-gaylord": "bins", "dollar-store-goods-truckload": "mixed",
}


def glyph(name, x, y, size):
    s = size / 100
    return f'<g transform="translate({x} {y}) scale({s})" stroke="{FOREST}" fill="{FOREST}" stroke-linecap="round" stroke-linejoin="round">{G[name]}</g>'


def box(x, y, w, h, g=None):
    out = f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="6" fill="{KRAFT}" stroke="{KRAFT2}" stroke-width="4"/>'
    out += f'<rect x="{x + w / 2 - 10}" y="{y}" width="20" height="{h * 0.3}" fill="{KRAFT2}" opacity=".7"/>'
    if g:
        sz = min(w, h) * 0.5
        out += f'<rect x="{x + w / 2 - sz * 0.62}" y="{y + h * 0.38}" width="{sz * 1.24}" height="{sz * 1.1}" rx="8" fill="{CREAM}"/>'
        out += glyph(g, x + w / 2 - sz / 2, y + h * 0.38 + sz * 0.05, sz)
    return out


def pallet(x, y, w):
    out = f'<rect x="{x}" y="{y}" width="{w}" height="16" rx="3" fill="{BRASS}"/>'
    for i in range(3):
        out += f'<rect x="{x + 10 + i * (w - 60) / 2}" y="{y + 16}" width="40" height="18" fill="{BRASS}" opacity=".85"/>'
    out += f'<rect x="{x}" y="{y + 34}" width="{w}" height="12" rx="3" fill="{BRASS}"/>'
    return out


def scene(typ, g):
    floor = 600
    if typ == "pallet":
        out = pallet(250, floor - 46, 460)
        bw, bh = 150, 130
        for row in range(3):
            for col in range(3):
                out += box(255 + col * bw + col * 2, floor - 46 - (row + 1) * bh - row * 2, bw, bh, g if (row, col) == (0, 1) else None)
        out += f'<rect x="250" y="{floor - 46 - 3 * bh - 8}" width="460" height="{3 * bh + 10}" rx="10" fill="#fff" opacity=".10"/>'
        return out
    if typ == "gaylord":
        out = pallet(270, floor - 46, 420)
        out += f'<path d="M280 {floor - 46} L280 210 L330 170 L630 170 L680 210 L680 {floor - 46} Z" fill="{KRAFT}" stroke="{KRAFT2}" stroke-width="5"/>'
        out += f'<path d="M330 170 L330 {floor - 46} M630 170 L630 {floor - 46}" stroke="{KRAFT2}" stroke-width="4"/>'
        out += f'<rect x="380" y="290" width="200" height="180" rx="12" fill="{CREAM}"/>' + glyph(g, 405, 305, 150)
        return out
    if typ == "casepack":
        out = box(300, floor - 170, 200, 170, None) + box(500, floor - 170, 200, 170, None) + box(380, floor - 340, 220, 170, g)
        out += f'<rect x="280" y="{floor}" width="440" height="8" rx="4" fill="{BRASS}" opacity=".6"/>'
        return out
    # truckload: 53-ft trailer side view
    out = f'<rect x="110" y="250" width="600" height="250" rx="10" fill="{CREAM}" stroke="{BRASS}" stroke-width="6"/>'
    for i in range(1, 6):
        out += f'<path d="M{110 + i * 100} 262v226" stroke="{KRAFT}" stroke-width="3"/>'
    out += f'<rect x="300" y="300" width="220" height="160" rx="12" fill="{FOREST}" opacity=".08"/>' + glyph(g, 335, 305, 150)
    out += f'<path d="M720 330h90l50 60v110H720z" fill="{BRASS}"/><path d="M740 350h60l36 44h-96z" fill="{FOREST2}"/>'
    for cx in (190, 270, 640, 780):
        out += f'<circle cx="{cx}" cy="{floor - 60}" r="34" fill="#0F2A1E" stroke="{BRASS}" stroke-width="6"/><circle cx="{cx}" cy="{floor - 60}" r="10" fill="{BRASS}"/>'
    out += f'<rect x="110" y="500" width="760" height="10" fill="{BRASS}" opacity=".7"/>'
    return out


def svg(typ, g):
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="960" height="720" viewBox="0 0 960 720">
<defs><radialGradient id="bg" cx="50%" cy="35%" r="75%"><stop offset="0" stop-color="{FOREST2}"/><stop offset="1" stop-color="{FOREST}"/></radialGradient></defs>
<rect width="960" height="720" fill="url(#bg)"/>
<rect x="18" y="18" width="924" height="684" rx="22" fill="none" stroke="{BRASS}" stroke-opacity=".45" stroke-width="3"/>
<ellipse cx="480" cy="612" rx="360" ry="26" fill="#000" opacity=".22"/>
{scene(typ, g)}
</svg>'''


def main():
    out_dir = os.path.join(HERE, "..", "public", "lots")
    n = 0
    for r in L:
        slug, typ, image = r[0], r[2], r[8]
        if image != "g:card":
            continue
        with tempfile.TemporaryDirectory() as td:
            sp, pp = os.path.join(td, "c.svg"), os.path.join(td, "c.png")
            open(sp, "w").write(svg(typ, GLYPH.get(slug, "mixed")))
            subprocess.run(["rsvg-convert", "-w", "960", "-h", "720", sp, "-o", pp], check=True)
            subprocess.run(["convert", pp, "-quality", "82", os.path.join(out_dir, f"{slug}-md.webp")], check=True)
            subprocess.run(["convert", pp, "-resize", "480x360", "-quality", "80", os.path.join(out_dir, f"{slug}-sm.webp")], check=True)
        n += 1
    print(n, "cards")


if __name__ == "__main__":
    main()

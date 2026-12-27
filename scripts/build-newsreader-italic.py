"""Rebuild the Latin italic in place. Run from the project root with
uv run --no-project --with fonttools==4.69.1 --with brotli==1.2.1 scripts/build-newsreader-italic.py
After reviewing the result, update the asset hashes in scripts/newsreader-italic.mjs.
The browser build uses the generated pair directly and needs no Python tools.
"""

from hashlib import sha256
from pathlib import Path

from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont


root = Path(__file__).resolve().parents[1]
source = root / "node_modules/@fontsource-variable/newsreader"
output = root / "src/assets/fonts"
filename = "newsreader-latin-opsz-italic.woff2"

font = TTFont(source / "files" / filename, recalcTimestamp=False)
cmap = font.getBestCmap()
glyphs = font.getGlyphOrder()
instantiateVariableFont(font, {"wght": 400}, inplace=True, optimize=True)

# Keep the project's CSS family alias. Distinguish the font's internal names
# and carry the complete copyright and OFL with the distributed WOFF2.
names = font["name"]
for record in names.names:
    if record.nameID in (1, 3, 4, 6, 16, 18, 21, 25) or record.nameID >= 256:
        value = record.toUnicode().replace("Newsreader", "PaperSerif")
        record.string = value.encode(record.getEncoding())
names.setName((source / "LICENSE").read_text(), 13, 3, 1, 0x409)

assert len(cmap) == 224 and font.getBestCmap() == cmap
assert font.getGlyphOrder() == glyphs
assert font["OS/2"].usWeightClass == 400
assert [(a.axisTag, a.minValue, a.defaultValue, a.maxValue) for a in font["fvar"].axes] == [
    ("opsz", 6, 18, 72)
]

# Use the same weight descriptor on all three unicode ranges. Otherwise
# Chromium can skip the Latin face entirely when no FontFace was preloaded.
css = (source / "opsz-italic.css").read_text()
css = css.replace("./files/", "@fontsource-variable/newsreader/files/")
assert css.count("font-weight: 200 800;") == 3 and filename in css
css = css.replace("font-weight: 200 800;", "font-weight: 400;")


output.mkdir(parents=True, exist_ok=True)
font.save(output / filename)
(output / "newsreader-italic.css").write_text(css, encoding="utf-8", newline="\n")
for path in (source / "files" / filename, source / "opsz-italic.css", source / "LICENSE",
             output / filename, output / "newsreader-italic.css"):
    print(sha256(path.read_bytes()).hexdigest(), path.relative_to(root))

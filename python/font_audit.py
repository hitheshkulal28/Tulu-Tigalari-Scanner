from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
FONTS_DIR = ROOT / "data" / "fonts"
WORDS_FILE = ROOT / "data" / "wordlist_ktsa.txt"
OUT_PATH = ROOT / "data" / "font_audit_sheet.png"

FONT_NAMES = [
    "Allige_KTSA.ttf",
    "Mallige.ttf",
    "Mandara_KTSA.ttf",
    "Pazhantulu_KTSA.ttf",
]

lines = [
    line.strip().split(" - ", 1)[0].strip()
    for line in WORDS_FILE.read_text(encoding="utf-8").splitlines()
    if line.strip()
]

font_size = 34
row_h = 56
header_h = 64
num_w = 70
col_w = 280
pad = 16

fonts = [ImageFont.truetype(str(FONTS_DIR / name), font_size) for name in FONT_NAMES]
ui_font = ImageFont.load_default()

width = pad * 2 + num_w + col_w * len(FONT_NAMES)
height = pad * 2 + header_h + row_h * len(lines)

img = Image.new("RGB", (width, height), "white")
draw = ImageDraw.Draw(img)

# Headers
x = pad + num_w
for name in FONT_NAMES:
    draw.text((x + 8, pad + 16), name, fill="#111111", font=ui_font)
    draw.line([(x, pad), (x, height - pad)], fill="#dddddd", width=1)
    x += col_w

# Rows
for i, word in enumerate(lines, start=1):
    y = pad + header_h + (i - 1) * row_h
    draw.line([(pad, y), (width - pad, y)], fill="#eeeeee", width=1)
    draw.text((pad + 10, y + 14), f"{i:02d}", fill="#555555", font=ui_font)

    cx = pad + num_w
    for font in fonts:
        draw.text((cx + 8, y + 8), word, fill="#000000", font=font)
        cx += col_w

OUT_PATH.parent.mkdir(parents=True, exist_ok=True)
img.save(OUT_PATH)
print(f"Saved {OUT_PATH} ({len(lines)} rows)")

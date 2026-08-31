from PIL import Image, ImageDraw, ImageFont
import os

# ── Hiragana ──────────────────────────────────────────────
hira_basic = list("あいうえおかきくけこさしすせそたちつてと"
                  "なにぬねのはひふへほまみむめも"
                  "やゆよらりるれろわをん")
hira_dakuten = list("がぎぐげござじずぜぞだぢづでど"
                    "ばびぶべぼぱぴぷぺぽ")

# ── Katakana ──────────────────────────────────────────────
kata_basic = list("アイウエオカキクケコサシスセソタチツテト"
                  "ナニヌネノハヒフヘホマミムメモ"
                  "ヤユヨラリルレロワヲン")
kata_dakuten = list("ガギグゲゴザジズゼゾダヂヅデド"
                    "バビブベボパピプペポ")

# ── Yōon digraphs (small ゃ/ゅ/ょ or ャ/ュ/ョ) ─────────────
hira_small = ["ゃ", "ゅ", "ょ"]
kata_small = ["ャ", "ュ", "ョ"]

# Consonant stems that take digraphs (a, i, u, e, o columns)
hira_stems = ["き", "し", "ち", "に", "ひ", "み", "り",
              "ぎ", "じ", "び", "ぴ"]
kata_stems = ["キ", "シ", "チ", "ニ", "ヒ", "ミ", "リ",
              "ギ", "ジ", "ビ", "ピ"]

# Special case: しゃ/しゅ/しょ, チャ/チ/ツ, シャ/シュ/ショ
# ち and ちゅ are already in basic set; handle as normal digraphs
hira_yoon = [s + sm for s in hira_stems for sm in hira_small]
kata_yoon = [s + sm for s in kata_stems for sm in kata_small]

# ── Font ──────────────────────────────────────────────────
FONT_PATH = "./NotoSansJP-Regular.ttf"  # ← set this
FONT_SIZE = 150
CANVAS = 400

def render(ch, out_dir):
    img = Image.new("RGBA", (CANVAS, CANVAS), (0, 0, 0, 0))  # transparent
    draw = ImageDraw.Draw(img)
    font = ImageFont.truetype(FONT_PATH, FONT_SIZE)
    bbox = draw.textbbox((0, 0), ch, font=font, anchor='lt')
    w, h = bbox[2] - bbox[0], bbox[3] - bbox[1]
    x = (CANVAS - w) // 2 - bbox[0]
    y = (CANVAS - h) // 2 - bbox[1]
    draw.text((x, y), ch, font=font, fill=(0, 0, 0), anchor='lt')
    img.save(f"{out_dir}/{ch}.png")

def main():
    groups = {
        "hiragana":     hira_basic + hira_dakuten,
        "katakana":     kata_basic + kata_dakuten,
        "hiragana_yoon": hira_yoon,
        "katakana_yoon": kata_yoon,
    }
    total = 0
    for name, chars in groups.items():
        d = f"./{name}"
        os.makedirs(d, exist_ok=True)
        for ch in chars:
            render(ch, d)
        total += len(chars)
        print(f"  {name:20s} → {len(chars):3d} PNGs")
    print(f"\nTotal: {total} PNGs")

if __name__ == "__main__":
    main()   
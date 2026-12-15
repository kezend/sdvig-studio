"""Make the default 3D prints and flatplan from one cover and 62 PDF spreads.

Run with Python 3, Pillow (WebP enabled) and pypdfium2. The source PDF
stays outside the site. Keep a single generation ID for both resolutions.
"""
from concurrent.futures import ProcessPoolExecutor
import hashlib
from pathlib import Path
import json
import argparse
import re
import tempfile

import pypdfium2 as pdfium
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
WIDTH, HEIGHT = 1800, 2520
COUNT = 125


def load(path, destination):
    # PDFium is not thread-safe. Each process has its own handle.
    global doc, output
    doc = pdfium.PdfDocument(path)
    output = Path(destination)


def render(i):
    page = doc[i]
    w, h = page.get_size()
    sides = 2 if i else 1
    if abs(w / h / sides - WIDTH / HEIGHT) > .002:
        raise ValueError(f"Unexpected aspect ratio at sheet {i + 1}: {w} × {h}")
    # Render through the centre seam once to keep artwork continuous.
    bmp = page.render(scale=HEIGHT / h)
    spread = bmp.to_pil().convert("RGB")
    if spread.size != (sides * WIDTH, HEIGHT):
        spread = spread.resize((sides * WIDTH, HEIGHT), Image.Resampling.LANCZOS)
    for side in range(sides):
        slot = i * 2 + side if i else 1
        name = f"{slot:03d}.webp"
        image = spread.crop((side * WIDTH, 0, (side + 1) * WIDTH, HEIGHT))
        image.save(output / "pages" / name, quality=92, method=5)
        image.thumbnail((300, 420), Image.Resampling.LANCZOS)
        image.save(output / "small" / name, quality=83, method=5)
    bmp.close()
    page.close()
    return i + 1


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("pdf", type=Path)
    args = parser.parse_args()
    with pdfium.PdfDocument(args.pdf) as book:
        sheets = len(book)
        if sheets * 2 - 1 != COUNT:
            parser.error(f"Expected {COUNT} pages, found {sheets} PDF sheets")
    html = ROOT / "index.html"
    source = html.read_text(encoding="utf-8")
    paths = [f"pages/{n:03d}.webp" for n in range(1, COUNT + 1)]
    with tempfile.TemporaryDirectory(dir=ROOT.parent) as tmp:
        for folder in ("pages", "small"):
            (Path(tmp) / folder).mkdir()
        with ProcessPoolExecutor(max_workers=2, initializer=load,
                                 initargs=(args.pdf.resolve(), tmp)) as pool:
            for n in pool.map(render, range(sheets)):
                if n % 10 == 0 or n == sheets:
                    print(f"PDF {n}/{sheets}", flush=True)
        digest = hashlib.sha256()
        for size, folder in (((WIDTH, HEIGHT), "pages"), ((300, 420), "small")):
            for name in paths:
                file = Path(tmp) / folder / Path(name).name
                with Image.open(file) as im:
                    im.load()
                    if im.size != size:
                        raise ValueError(f"Wrong page size: {file}")
                digest.update(file.read_bytes())
        tag = digest.hexdigest()[:12]
        refs = json.dumps([p + "?v=" + tag for p in paths])
        updated, count = re.subn(r'(<script id="prints" type="application/json">).*?(</script>)',
                                  lambda m: m[1] + refs + m[2], source)
        if count != 1:
            raise ValueError("Expected one prints manifest")
        for folder in ("pages", "small"):
            for path in (Path(tmp) / folder).glob("*.webp"):
                path.replace(ROOT / folder / path.name)
        html.write_text(updated, encoding="utf-8")
        print(f"Updated {COUNT} sheet textures and thumbnails, revision {tag}")


if __name__ == "__main__":
    main()

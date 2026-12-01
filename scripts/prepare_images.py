"""Download Huddle Up photos and convert them into web-ready files in images/.

Many source photos are iPhone HEIC files saved with a .png name, which browsers
cannot display. This script converts every photo to an optimized JPEG
(max 1800px on the long side) and keeps the logo as a transparent PNG.
Run during the GitHub Pages build: python scripts/prepare_images.py
"""
import io
import pathlib
import urllib.parse
import urllib.request

from PIL import Image, ImageOps
import pillow_heif

pillow_heif.register_heif_opener()

SOURCE = "https://raw.githubusercontent.com/ascendainow/Huddle-Up-N-Travel/main/images/"
OUT = pathlib.Path(__file__).resolve().parent.parent / "images"
MAX_SIDE = 1800

PHOTOS = [
    "Amsterdam", "Caribbean Cruise", "Japan", "Negril", "Ocho Rios", "Paris",
    "Valiant Lady", "nick-hero", "nick-wife", "IMG_8032",
    "IMG_0755", "IMG_0759", "IMG_0763", "IMG_0766", "IMG_0782", "IMG_0795",
    "IMG_0808", "IMG_0817", "IMG_1014", "IMG_1015", "IMG_1017", "IMG_1020",
    "IMG_1021", "IMG_1023", "IMG_1024", "IMG_1027", "IMG_2691", "IMG_2692",
    "IMG_2708", "IMG_2709", "IMG_2711", "IMG_2713", "IMG_2719", "IMG_2726",
]
LOGO = "huddle-up-n-travel-logo"


def fetch(name: str) -> Image.Image:
    url = SOURCE + urllib.parse.quote(name + ".png")
    with urllib.request.urlopen(url, timeout=60) as resp:
        data = resp.read()
    image = Image.open(io.BytesIO(data))
    return ImageOps.exif_transpose(image)


def slug(name: str) -> str:
    return name.lower().replace(" ", "-")


def main() -> None:
    OUT.mkdir(exist_ok=True)
    for name in PHOTOS:
        image = fetch(name).convert("RGB")
        image.thumbnail((MAX_SIDE, MAX_SIDE), Image.LANCZOS)
        target = OUT / f"{slug(name)}.jpg"
        image.save(target, "JPEG", quality=80, optimize=True, progressive=True)
        print(f"{name} -> {target.name} ({target.stat().st_size // 1024} KB)")
    logo = fetch(LOGO)
    logo.thumbnail((400, 400), Image.LANCZOS)
    logo.save(OUT / f"{LOGO}.png", optimize=True)
    print(f"{LOGO} -> {LOGO}.png")


if __name__ == "__main__":
    main()

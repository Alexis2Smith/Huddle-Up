"""Download Huddle Up photos and convert them into web-ready files in images/.

Many source photos are iPhone HEIC files saved with a .png name, which browsers
cannot display. This script converts every photo to an optimized JPEG
(max 1600px, plus WebP copies at 1600px and 800px) and keeps the logo as a transparent PNG.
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
MAX_SIDE = 1600
SMALL_SIDE = 800

PHOTOS = [
    "Amsterdam", "Caribbean Cruise", "Japan", "Negril", "Ocho Rios", "Paris",
    "Valiant Lady", "nick-hero", "nick-wife", "IMG_8032",
    "IMG_0755", "IMG_0759", "IMG_0763", "IMG_0766", "IMG_0782", "IMG_0795",
    "IMG_0808", "IMG_0817", "IMG_1014", "IMG_1015", "IMG_1017", "IMG_1020",
    "IMG_1021", "IMG_1023", "IMG_1024", "IMG_1027", "IMG_2691", "IMG_2692",
    "IMG_2708", "IMG_2709", "IMG_2711", "IMG_2713", "IMG_2719", "IMG_2726",
]
LOGO = "huddle-up-n-travel-logo"

# Destination stock photos, free for commercial use under the Unsplash License
# (https://unsplash.com/license). Credits: London by Andy Kennedy, Hawaii (Na Pali coast)
# by Jackson Eaves, Greece (Oia, Santorini) by Dan (@dgw_unsplash), Dubai by Nathan John.
STOCK = {
    "london": "https://images.unsplash.com/photo-1706907269436-6e1299cebfb0?fm=jpg&q=85&w=1800",
    "hawaii": "https://images.unsplash.com/photo-1692650630502-ec5db1a91a4b?fm=jpg&q=85&w=1800",
    "greece": "https://images.unsplash.com/photo-1563789031959-4c02bcb41319?fm=jpg&q=85&w=1800",
    "dubai": "https://images.unsplash.com/photo-1553337546-017c3075360c?fm=jpg&q=85&w=1800",
}
FALLBACK = "caribbean-cruise"


def fetch(name: str, url: str = "") -> Image.Image:
    url = url or SOURCE + urllib.parse.quote(name + ".png")
    req = urllib.request.Request(url, headers={"User-Agent": "HuddleUpSiteBuild/1.0"})
    with urllib.request.urlopen(req, timeout=60) as resp:
        data = resp.read()
    image = Image.open(io.BytesIO(data))
    return ImageOps.exif_transpose(image)


def slug(name: str) -> str:
    return name.lower().replace(" ", "-")


def save_photo(image: Image.Image, name: str) -> None:
    image = image.convert("RGB")
    image.thumbnail((MAX_SIDE, MAX_SIDE), Image.LANCZOS)
    base = OUT / slug(name)
    image.save(f"{base}.jpg", "JPEG", quality=78, optimize=True, progressive=True)
    image.save(f"{base}.webp", "WEBP", quality=74, method=6)
    small = image.copy()
    small.thumbnail((SMALL_SIDE, SMALL_SIDE), Image.LANCZOS)
    small.save(f"{base}-800.webp", "WEBP", quality=72, method=6)
    print(f"{name} -> {slug(name)}.jpg/.webp/-800.webp")


def main() -> None:
    OUT.mkdir(exist_ok=True)
    for name in PHOTOS:
        save_photo(fetch(name), name)
    for name, url in STOCK.items():
        try:
            save_photo(fetch(name, url), name)
        except Exception as err:  # never break the deploy over one stock photo
            print(f"WARNING: could not download {name} stock photo ({err}); using {FALLBACK}")
            save_photo(fetch(FALLBACK.replace("-", " ").title()), name)
    logo = fetch(LOGO)
    logo.thumbnail((400, 400), Image.LANCZOS)
    logo.save(OUT / f"{LOGO}.png", optimize=True)
    print(f"{LOGO} -> {LOGO}.png")


if __name__ == "__main__":
    main()

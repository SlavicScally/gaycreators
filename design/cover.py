"""Снимает обложки всех языков в public/cover-3-<язык>.jpg и общую cover-3-org.jpg. Нужны Chrome и Pillow (pip install pillow)"""
import pathlib
import subprocess
import tempfile
from concurrent.futures import ThreadPoolExecutor

from PIL import Image

CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe"
ROOT = pathlib.Path(__file__).resolve().parent.parent


def shoot(lang):
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmp:
        png = pathlib.Path(tmp, "cover.png")
        subprocess.run([
            CHROME, "--headless=new", f"--user-data-dir={tmp}/profile", "--hide-scrollbars", "--window-size=1200,630",
            "--virtual-time-budget=8000", f"--screenshot={png}", f"{(ROOT / 'design/cover.html').as_uri()}#{lang}",
        ], check=True, capture_output=True, timeout=50)
        Image.open(png).convert("RGB").crop((0, 0, 1200, 630)).save(ROOT / f"public/cover-3-{lang}.jpg", quality=90, subsampling=0, optimize=True)


with ThreadPoolExecutor(4) as pool:
    list(pool.map(shoot, ["en", "es", "fr", "de", "it", "nl", "pt", "ru", "org"]))

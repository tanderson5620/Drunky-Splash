#!/usr/bin/env python3
"""Folds the whole game into one file, dist/index.html, for places that take a single page.

The page itself needs no build: open index.html, or serve this folder.
"""
import pathlib
import re
import shutil
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parent


def build() -> str:
    page = (ROOT / "index.html").read_text()
    # The tags for shared links and home screens only make sense on a site of its own.
    page = re.sub(r"<!-- web:.*?<!-- /web -->\n", "", page, flags=re.S)
    css = (ROOT / "src/style.css").read_text()
    names = re.findall(r'<script src="(src/[\w-]+\.js)"></script>\n', page)
    # One block around all of it, so that nothing leaks out of the page it is put in.
    code = "".join((ROOT / n).read_text() for n in names)
    page = page.replace('<link rel="stylesheet" href="src/style.css">\n', f"<style>\n{css}</style>\n")
    first = page.index(f'<script src="{names[0]}"></script>')
    page = re.sub(r'<script src="src/[\w-]+\.js"></script>\n', "", page)
    return page[:first] + "<script>\n{\n" + code + "}\n</script>\n" + page[first:]


def check(page: str) -> None:
    node = shutil.which("node")
    if not node:
        return
    code = page[page.index("<script>\n{") + 9 : page.rindex("</script>")]
    r = subprocess.run([node, "--check", "-"], input=code, capture_output=True, text=True)
    if r.returncode:
        sys.exit(r.stderr[:800])


if __name__ == "__main__":
    page = build()
    check(page)
    (ROOT / "dist").mkdir(exist_ok=True)
    (ROOT / "dist/index.html").write_text(page)
    print(f"dist/index.html, {len(page.encode())} bytes")

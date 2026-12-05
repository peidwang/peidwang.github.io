"""Build the site's Chinese fallback fonts from the two upstream variable TTFs."""

import re
import sys
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parents[1]
CJK = re.compile(r"[\u3000-\u303f\u3400-\u9fff\uf900-\ufaff\uff00-\uffef\U00020000-\U0003134f]")


def main():
    if len(sys.argv) != 3:
        sys.exit("Usage: build_font_subsets.py NotoSerifSC.ttf NotoSansSC.ttf")
    paths = [*ROOT.glob("*.js"), *ROOT.rglob("*.html"), *(ROOT / "contents").rglob("*.js")]
    chars = set().union(*(CJK.findall(p.read_text(encoding="utf-8")) for p in paths))
    for name, source in zip(("serif", "sans"), sys.argv[1:]):
        font = TTFont(source)
        subsetter = subset.Subsetter()
        subsetter.populate(text="".join(sorted(chars)))
        subsetter.subset(font)
        font.flavor = "woff2"
        font.save(ROOT / "assets" / "fonts" / f"noto-{name}-sc-site.woff2")


if __name__ == "__main__":
    main()

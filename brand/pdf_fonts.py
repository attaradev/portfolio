"""Cut static Geist TTFs for the resume PDF (react-pdf can't use variable or woff2 fonts reliably).

Source: the Geist variable woff2 files that ship inside `next` (latin subset). Geist and Geist Mono
are © The Geist Project Authors, SIL Open Font License 1.1 (https://openfontlicense.org).
Run with the throwaway font environment from brand/README.md: <venv>/bin/python brand/pdf_fonts.py
"""

from pathlib import Path

from fontTools.ttLib import TTFont
from fontTools.ttLib.removeOverlaps import removeOverlaps
from fontTools.varLib.instancer import instantiateVariableFont

ROOT = Path(__file__).resolve().parent.parent
SRC = next(ROOT.glob('node_modules/.pnpm/next@16*/node_modules/next/dist/next-devtools/server/font'))
OUT = ROOT / 'public' / 'fonts'
CUTS = [('geist-latin.woff2', 'geist', (400, 500, 600)), ('geist-mono-latin.woff2', 'geist-mono', (400,))]


def build():
    OUT.mkdir(parents=True, exist_ok=True)
    for source, name, weights in CUTS:
        for weight in weights:
            font = instantiateVariableFont(TTFont(SRC / source), {'wght': weight}, inplace=False)
            removeOverlaps(font)
            # Drop substitutions (ligatures such as tt, ff, fi): PDF text extraction can't map a
            # ligature back to its letters, so screening software would read "Attara" as "Atara".
            if 'GSUB' in font:
                del font['GSUB']
            font.flavor = None
            target = OUT / f'{name}-{weight}.ttf'
            font.save(target)
            print(f'{target.relative_to(ROOT)}  {target.stat().st_size // 1024} KB')


if __name__ == '__main__':
    build()

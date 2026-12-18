"""Set text in Geist (variable, SIL OFL 1.1) and return it as SVG path outlines.

Needs fontTools, brotli, uharfbuzz and skia-pathops (not project dependencies; install them in
a throwaway virtualenv). Each weight is cut as a static instance with overlaps removed, so every
outline is a single clean contour set. Usage from other scripts: `outline(text, weight, mono=False) -> (d, width, ascent)`.
Units are font units (1000 per em); y is flipped so the baseline sits at y = 0, glyphs above it.
"""

import io
from functools import lru_cache
from pathlib import Path

import uharfbuzz as hb
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.ttLib.removeOverlaps import removeOverlaps
from fontTools.varLib.instancer import instantiateVariableFont

ROOT = Path(__file__).resolve().parent.parent
FONT_DIR = next(ROOT.glob('node_modules/.pnpm/next@16*/node_modules/next/dist/next-devtools/server/font'))
FONTS = {False: FONT_DIR / 'geist-latin.woff2', True: FONT_DIR / 'geist-mono-latin.woff2'}


@lru_cache
def _font(mono):
    tt = TTFont(FONTS[mono])
    tt.flavor = None  # HarfBuzz cannot read woff2, so hand it the decompressed TrueType bytes
    buffer = io.BytesIO()
    tt.save(buffer)
    tt = TTFont(io.BytesIO(buffer.getvalue()))
    return tt, hb.Font(hb.Face(hb.Blob(buffer.getvalue())))


@lru_cache
def _instance(mono, weight):
    static = instantiateVariableFont(_font(mono)[0], {'wght': weight}, inplace=False)
    removeOverlaps(static)
    return static


def outline(text, weight=600, mono=False, tracking=0.0):
    """Shape `text` at `weight`; tracking is extra space per glyph in font units."""
    tt, font = _font(mono)
    font.set_variations({'wght': weight})
    buf = hb.Buffer()
    buf.add_str(text)
    buf.guess_segment_properties()
    hb.shape(font, buf, {'kern': True, 'liga': True})
    glyph_set = _instance(mono, weight).getGlyphSet()
    order = tt.getGlyphOrder()
    pen = SVGPathPen(glyph_set)
    x = 0.0
    for info, pos in zip(buf.glyph_infos, buf.glyph_positions):
        name = order[info.codepoint]
        glyph_set[name].draw(TransformPen(pen, (1, 0, 0, -1, x + pos.x_offset, -pos.y_offset)))
        x += pos.x_advance + tracking
    width = x - tracking
    cap = tt['OS/2'].sCapHeight
    return pen.getCommands(), width, cap

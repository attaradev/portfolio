"""Build the Mike Attara identity SVGs into public/brand/.

A quiet, wordmark-first identity set in Geist (SIL OFL 1.1), the site's typeface:
- Wordmark: "Mike Attara", Geist 600, tracked -14/1000.
- Monogram: "MA", Geist 600, for avatars and the favicon only.
- Secondary lockups: name with the role in Geist Mono (stacked), and monogram tile + name (horizontal).

Run with the throwaway font environment described in brand/README.md:
    <venv>/bin/python brand/build.py
Every file is outlined (no font dependency), uses the nonzero fill rule, and has a <title>.
"""

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from outline import outline  # noqa: E402

OUT = Path(__file__).resolve().parent.parent / 'public' / 'brand'

INK, PAPER = '#11171b', '#f9fafb'   # light theme: text / background
NIGHT, MIST = '#0b0c0e', '#e9ebee'  # dark theme: background / text
SLATE, ASH = '#555c61', '#a3a9ae'   # secondary text on light / on dark
SCHEMES = {  # name: (foreground, secondary, background used for tiles)
    'light': (INK, SLATE, PAPER),
    'dark': (MIST, ASH, NIGHT),
    'mono-black': ('#000000', '#000000', '#ffffff'),
    'mono-white': ('#ffffff', '#ffffff', '#000000'),
}

NAME = dict(text='Mike Attara', weight=600, tracking=-14)
ROLE = dict(text='PLATFORM ENGINEER', weight=420, tracking=60, mono=True)
MONO = dict(text='MA', weight=600, tracking=-20)


def setting(spec):
    d, width, cap = outline(spec['text'], spec['weight'], spec.get('mono', False), spec['tracking'])
    return d, width, cap


def placed(d, at, fill, scale=1.0):
    """Place a baseline-origin outline with its baseline start at `at` = (x, y)."""
    x, y = at
    return f'<path fill="{fill}" transform="translate({x:.2f} {y:.2f}) scale({scale:.5f})" d="{d}"/>'


def svg(width, height, body, title):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width:.2f} {height:.2f}" role="img" '
            f'aria-label="{title}"><title>{title}</title>{body}</svg>\n')


def write(name, content):
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / name).write_text(content)
    return name


def tile_with_letters(size, colours, radius=0.0):
    """MA centred on a square tile; `colours` = (letters, tile). Centred on the cap height."""
    fg, bg = colours
    d, width, cap = setting(MONO)
    scale = size * 0.30 / cap
    x = (size - width * scale) / 2
    y = (size + cap * scale) / 2
    rect = f'<rect width="{size}" height="{size}" rx="{radius:g}" fill="{bg}"/>'
    return rect + placed(d, (x, y), fg, scale)


def build():
    name_d, name_w, name_cap = setting(NAME)
    role_d, role_w, role_cap = setting(ROLE)
    mono_d, mono_w, mono_cap = setting(MONO)
    files = []
    pad = 80  # font units around artwork

    for scheme, (fg, secondary, bg) in SCHEMES.items():
        # Primary: the wordmark
        files.append(write(f'wordmark-{scheme}.svg', svg(
            name_w + 2 * pad, name_cap + 2 * pad, placed(name_d, (pad, pad + name_cap), fg), 'Mike Attara')))

        # Monogram letters alone (transparent)
        files.append(write(f'monogram-{scheme}.svg', svg(
            mono_w + 2 * pad, mono_cap + 2 * pad, placed(mono_d, (pad, pad + mono_cap), fg), 'Mike Attara monogram')))

        # Stacked: name over the role in Geist Mono, role width matched to the name
        role_scale = name_w * 0.98 / role_w
        gap = name_cap * 0.42
        height = name_cap + gap + role_cap * role_scale
        body = (placed(name_d, (pad, pad + name_cap), fg)
                + placed(role_d, (pad + name_w * 0.01, pad + height), secondary, role_scale))
        files.append(write(f'lockup-stacked-{scheme}.svg', svg(name_w + 2 * pad, height + 2 * pad, body, 'Mike Attara, Platform Engineer')))

        # Horizontal: monogram tile + name; tile height = 1.9 x the name's cap height
        tile = name_cap * 1.9
        gap = name_cap * 0.85
        tile_svg = tile_with_letters(tile, (bg, fg), radius=tile * 0.14)
        body = (f'<g transform="translate({pad} {pad})">{tile_svg}</g>'
                + placed(name_d, (pad + tile + gap, pad + (tile + name_cap) / 2), fg))
        files.append(write(f'lockup-horizontal-{scheme}.svg', svg(tile + gap + name_w + 2 * pad, tile + 2 * pad, body, 'Mike Attara')))

    # Avatars (GitHub, LinkedIn, slides): A1, plain letters on a solid square
    files.append(write('avatar-dark.svg', svg(512, 512, tile_with_letters(512, (MIST, NIGHT)), 'Mike Attara')))
    files.append(write('avatar-light.svg', svg(512, 512, tile_with_letters(512, (INK, PAPER)), 'Mike Attara')))

    # Favicon: heavier cut, larger letters, rounded tile; follows the browser's colour scheme
    fav_d, fav_w, fav_cap = setting(dict(MONO, weight=720, tracking=-30))
    scale = 32 * 0.40 / fav_cap
    x, y = (32 - fav_w * scale) / 2, (32 + fav_cap * scale) / 2
    style = ('<style>.t{fill:#11171b}.l{fill:#f9fafb}'
             '@media (prefers-color-scheme:dark){.t{fill:#e9ebee}.l{fill:#0b0c0e}}</style>')
    body = (style + '<rect class="t" width="32" height="32" rx="6"/>'
            f'<path class="l" transform="translate({x:.3f} {y:.3f}) scale({scale:.5f})" d="{fav_d}"/>')
    files.append(write('favicon.svg', svg(32, 32, body, 'Mike Attara')))
    return files


if __name__ == '__main__':
    for stale in OUT.glob('ma-*.svg'):
        stale.unlink()
    print('\n'.join(build()))

# Identity

A quiet, wordmark-first identity. The name is the logo; the `MA` monogram is used only where
a name won't fit (avatars, the favicon, app icons). Everything is set in the site's own typefaces,
so the logo, the portfolio, the resume and slides read as one voice.

All files are in `public/brand/`, served at `https://www.attara.dev/brand/<file>`.

## Files

| File                                              | Use                                                                                                  |
| ------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `wordmark-{light,dark,mono-black,mono-white}.svg` | Primary logo: site header, resume, title slides                                                      |
| `lockup-stacked-*.svg`                            | Name with role: resume header, talk title slides, email signature                                    |
| `lockup-horizontal-*.svg`                         | Monogram tile + name: slide footers, READMEs, wide placements                                        |
| `monogram-*.svg`                                  | `MA` letters alone, transparent background                                                           |
| `avatar-dark.svg`, `avatar-light.svg`             | GitHub, LinkedIn, Medium, conference profiles (512 × 512, square; platforms crop to a circle safely) |
| `favicon.svg`                                     | Browser tab; switches with the browser's light/dark setting                                          |

`light` is for light backgrounds, `dark` for dark backgrounds. Use `mono-black` and `mono-white`
for one-colour print, embossing or busy photographs.

## Typography

| Role                               | Face                                     | Setting                       |
| ---------------------------------- | ---------------------------------------- | ----------------------------- |
| Wordmark                           | Geist SemiBold (600)                     | Tracking −14/1000, mixed case |
| Monogram                           | Geist SemiBold (600); favicon cut at 720 | Tracking −20/1000             |
| Role line                          | Geist Mono Regular (≈420)                | Uppercase, tracking +60/1000  |
| Headings and body (resume, slides) | Geist 600 / 400                          |                               |
| Labels, dates, code                | Geist Mono 400                           |                               |

Geist and Geist Mono are free (SIL Open Font License 1.1). Fallback where they're unavailable:
Inter / Helvetica for Geist, JetBrains Mono / Menlo for Geist Mono.

## Colour

The identity is monochrome. Terracotta is the site's interface accent (buttons, figures, links, focus) and
is deliberately kept out of the marks.

| Token             | Hex       | Use                                                        |
| ----------------- | --------- | ---------------------------------------------------------- |
| Ink               | `#11171b` | Logo and text on light                                     |
| Paper             | `#f9fafb` | Light background                                           |
| Night             | `#0b0c0e` | Dark background, dark avatar                               |
| Mist              | `#e9ebee` | Logo and text on dark                                      |
| Slate             | `#555c61` | Secondary text on light (role line)                        |
| Ash               | `#a3a9ae` | Secondary text on dark                                     |
| Terracotta        | `#b74b21` | Accent on light: buttons, figures, one highlight per slide |
| Terracotta text   | `#9e4421` | Accent text and links on light; the resume accent          |
| Terracotta bright | `#ec915c` | Accent on dark                                             |

## Rules

- Clear space around any mark: at least the height of the capital `M`.
- Minimum size: wordmark 80 px (20 mm) wide; avatar and favicon from 16 px.
- Don't recolour, outline, add effects, stretch, or retype the name in another font.
- Don't put terracotta into the marks; keep it for the interface.

## Rebuilding

The marks are generated, outlined Geist (no font needed to view them). To change a setting, edit
`brand/build.py` and run it with a throwaway virtualenv, after `pnpm install`:

```sh
python3 -m venv /tmp/brand-env
/tmp/brand-env/bin/pip install fonttools brotli uharfbuzz skia-pathops
/tmp/brand-env/bin/python brand/build.py
```

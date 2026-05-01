#!/usr/bin/env python3
"""Generate OpenTentacle Labels SVG badges — seal, strip, and compound-strip styles."""

import os
import re

LEVELS = {
    #           name            color      idx  text-on-color
    "H": ("Human",         "#2ea44f", 0, "#0d1117"),
    "A": ("Assisted",      "#e3b341", 1, "#0d1117"),
    "C": ("Collaborative", "#d97706", 2, "#ffffff"),
    "G": ("Generated",     "#cf4a4a", 3, "#ffffff"),
    "X": ("Autonomous",    "#7c3aed", 4, "#ffffff"),
}

TYPES = {
    "txt":  "Text",
    "img":  "Image",
    "vid":  "Video",
    "aud":  "Audio",
    "code": "Code",
    "mix":  "Mixed",
}

DARK        = "#161b22"
DARKER      = "#0d1117"
FONT        = "DejaVu Sans,Verdana,Geneva,sans-serif"

# Strip geometry
W        = 260
LEFT_W   = 68
TRACK_X1 = 84
TRACK_X2 = 244
TRACK_W  = TRACK_X2 - TRACK_X1

WHITE     = "#ffffff"
LABEL_COL = "#c9d1d9"

# ---------------------------------------------------------------------------
# Logo mark — loaded from svg/logo.svg at build time.
# The logo content occupies approximately viewBox "34 34 168 168" within the
# Inkscape source file (circle centre ≈ 118,117, radius ≈ 83).
# ---------------------------------------------------------------------------
_LOGO_CACHE = None


def _logo_content():
    global _LOGO_CACHE
    if _LOGO_CACHE is not None:
        return _LOGO_CACHE
    base = os.path.dirname(os.path.abspath(__file__))
    with open(os.path.join(base, "svg", "logo.svg")) as f:
        raw = f.read()
    # Extract the children of each inkscape layer <g>, discarding metadata
    layers = re.findall(
        r'<g\s[^>]*inkscape:groupmode="layer"[^>]*>(.*?)</g>',
        raw, re.DOTALL
    )
    content = "\n".join(l.strip() for l in layers if l.strip())
    # Drop Inkscape/Sodipodi export attributes and id= that are meaningless when inlined
    content = re.sub(r'\s+inkscape:[a-z\-]+="[^"]*"', '', content)
    content = re.sub(r'\s+sodipodi:[a-z\-]+="[^"]*"', '', content)
    content = re.sub(r'\s+id="[^"]*"', '', content)
    _LOGO_CACHE = content
    return _LOGO_CACHE


def _dim(opacity):
    """Return a fill-opacity attribute string for Batik-compatible dimming."""
    return f'fill-opacity="{opacity}"'


def _logo_mark(cx, cy, size, opacity=None):
    """<g> equivalent of a nested <svg> viewport — avoids Batik nested-SVG rendering bugs."""
    x = cx - size / 2
    y = cy - size / 2
    scale = size / 168
    transform = f"translate({x:.2f},{y:.2f}) scale({scale:.6f}) translate(-34,-34)"
    op_attr = f' opacity="{opacity}"' if opacity is not None else ''
    return (
        f'  <g transform="{transform}"{op_attr}>\n'
        f'{_logo_content()}\n'
        f'  </g>'
    )


def make_seal(level_code, type_code):
    """Compact certification seal (64×64px square) — logo corner mark, level letter hero, name/type footer."""
    level_name, color, _, text_color = LEVELS[level_code]
    type_name  = TYPES[type_code]
    w, h, r    = 56, 56, 8
    text_mid   = _dim(0.70)

    return f"""\
<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" role="img" aria-label="OTL: {level_name} {type_name}">
  <title>OTL: {level_name} {type_name}</title>
  <defs>
    <clipPath id="c"><rect width="{w}" height="{h}" rx="{r}"/></clipPath>
  </defs>
  <g clip-path="url(#c)">
    <rect width="{w}" height="{h}" fill="{color}"/>
{_logo_mark(cx=28, cy=26, size=48, opacity=0.18)}
  </g>
  <text x="28" y="26" text-anchor="middle" dominant-baseline="central"
        font-family="{FONT}" font-size="20" font-weight="700" fill="{text_color}">{level_code}</text>
  <text x="28" y="40" text-anchor="middle" dominant-baseline="central"
        font-family="{FONT}" font-size="7" font-weight="600" fill="{text_color}">{level_name}</text>
  <text x="28" y="50" text-anchor="middle" dominant-baseline="central"
        font-family="{FONT}" font-size="7" font-weight="500" fill="{text_color}" {text_mid}>{type_name}</text>
</svg>
"""


def _track_gradient():
    return """\
    <linearGradient id="track" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0%"   stop-color="#2ea44f"/>
      <stop offset="50%"  stop-color="#d97706"/>
      <stop offset="100%" stop-color="#7c3aed"/>
    </linearGradient>"""


def make_strip(level_code, type_code):
    """Horizontal spectrum strip (260×40px) — type label left, spectrum bar with logo-circle marker."""
    level_name, color, level_idx, _ = LEVELS[level_code]
    type_name = TYPES[type_code]

    h, r       = 40, 8
    track_cy   = 28
    track_h    = 4
    marker_r   = 10
    marker_x   = TRACK_X1 + (level_idx / 4) * TRACK_W
    name_cx    = (TRACK_X1 + W) // 2
    label_cx   = LEFT_W // 2   # = 34, centred in left panel
    label_cy   = h // 2        # = 20
    logo_size  = marker_r * 1.7  # ~17 px — watermark inside marker circle

    return f"""\
<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{h}" role="img" aria-label="OTL: {level_name} {type_name}">
  <title>OTL: {level_name} {type_name}</title>
  <defs>
    <clipPath id="c"><rect width="{W}" height="{h}" rx="{r}"/></clipPath>
    <clipPath id="m"><circle cx="{marker_x:.1f}" cy="{track_cy}" r="{marker_r}"/></clipPath>
{_track_gradient()}
  </defs>
  <g clip-path="url(#c)">
    <rect width="{W}" height="{h}" fill="{DARK}"/>
    <rect width="{LEFT_W}" height="{h}" fill="{DARKER}"/>
  </g>
  <text x="{label_cx}" y="{label_cy}" text-anchor="middle" dominant-baseline="central"
        font-family="{FONT}" font-size="9" font-weight="600" fill="{LABEL_COL}">{type_name}</text>
  <text x="{name_cx}" y="12" text-anchor="middle" dominant-baseline="central"
        font-family="{FONT}" font-size="10" font-weight="600" fill="{color}">{level_name}</text>
  <rect x="{TRACK_X1}" y="{track_cy - track_h // 2}" width="{TRACK_W}" height="{track_h}"
        rx="2" fill="url(#track)" opacity=".4"/>
  <circle cx="{marker_x:.1f}" cy="{track_cy}" r="{marker_r}"
          fill="{DARKER}" stroke="{color}" stroke-width="1.5"/>
  <g clip-path="url(#m)">
{_logo_mark(cx=marker_x, cy=track_cy, size=logo_size, opacity=0.25)}
  </g>
  <text x="{marker_x:.1f}" y="{track_cy}" text-anchor="middle" dominant-baseline="central"
        font-family="{FONT}" font-size="7" font-weight="700" fill="{WHITE}">{level_code}</text>
</svg>
"""


def make_compound_strip(pairs):
    """Compound strip for mixed-media content (260×variable px).

    Type labels fill the left sidebar; level markers (with logo watermark) sit on the spectrum track.
    """
    n         = len(pairs)
    ROW_H     = 26
    h         = n * ROW_H + 8
    label_cx  = 34   # centred in the LEFT_W=68 sidebar
    marker_r  = 9
    logo_size = marker_r * 1.7  # ~15 px watermark inside each marker

    # One clip-path per row so the logo watermark is masked to each circle
    clip_defs = "\n".join(
        f'    <clipPath id="m{i}"><circle cx="{TRACK_X1 + (LEVELS[l][2] / 4) * TRACK_W:.1f}" cy="{i * ROW_H + ROW_H // 2}" r="{marker_r}"/></clipPath>'
        for i, (l, _) in enumerate(pairs)
    )

    rows = []
    for i, (level_code, type_code) in enumerate(pairs):
        level_name, color, level_idx, _ = LEVELS[level_code]
        type_name  = TYPES[type_code]
        row_cy     = i * ROW_H + ROW_H // 2
        marker_x   = TRACK_X1 + (level_idx / 4) * TRACK_W
        rows.append(f"""\
  <text x="{label_cx}" y="{row_cy}" text-anchor="middle" dominant-baseline="central"
        font-family="{FONT}" font-size="8" font-weight="600" fill="{LABEL_COL}">{type_name}</text>
  <rect x="{TRACK_X1}" y="{row_cy - 2}" width="{TRACK_W}" height="4"
        rx="2" fill="url(#track)" opacity=".35"/>
  <circle cx="{marker_x:.1f}" cy="{row_cy}" r="{marker_r}"
          fill="{DARKER}" stroke="{color}" stroke-width="1.5"/>
  <g clip-path="url(#m{i})">
{_logo_mark(cx=marker_x, cy=row_cy, size=logo_size, opacity=0.25)}
  </g>
  <text x="{marker_x:.1f}" y="{row_cy}" text-anchor="middle" dominant-baseline="central"
        font-family="{FONT}" font-size="6" font-weight="700" fill="{WHITE}">{level_code}</text>""")

    aria = " + ".join(f"{LEVELS[l][0]} {TYPES[t]}" for l, t in pairs)

    return f"""\
<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{h}" role="img" aria-label="OTL: {aria}">
  <title>OTL: {aria}</title>
  <defs>
    <clipPath id="c"><rect width="{W}" height="{h}" rx="8"/></clipPath>
{clip_defs}
{_track_gradient()}
  </defs>
  <g clip-path="url(#c)">
    <rect width="{W}" height="{h}" fill="{DARK}"/>
    <rect width="{LEFT_W}" height="{h}" fill="{DARKER}"/>
  </g>
{''.join(rows)}
</svg>
"""


def parse_label(label_str):
    """Parse an OTL label string into a list of (level_code, type_code) pairs.

    Accepts with or without the 'OTL:' prefix.
    Single component  → one pair  (render as strip)
    Multiple ('+'-separated) → multiple pairs (render as compound strip)

    Raises ValueError for unknown codes.
    """
    s = label_str.strip()
    if s.upper().startswith("OTL:"):
        s = s[4:]
    parts = [p.strip() for p in s.split("+")]
    pairs = []
    for part in parts:
        if "-" not in part:
            raise ValueError(f"Invalid component {part!r} — expected <level>-<type>")
        level, type_ = part.split("-", 1)
        level, type_ = level.upper(), type_.lower()
        if level not in LEVELS:
            raise ValueError(f"Unknown level code {level!r}. Valid: {list(LEVELS)}")
        if type_ not in TYPES:
            raise ValueError(f"Unknown type code {type_!r}. Valid: {list(TYPES)}")
        pairs.append((level, type_))
    return pairs


def render_label(label_str, style=None):
    """Render an OTL label string to SVG.

    style: 'seal', 'strip', or 'compound'.  If omitted, 'strip' for a single
    component and 'compound' for multiple.
    """
    pairs = parse_label(label_str)
    if style is None:
        style = "compound" if len(pairs) > 1 else "strip"
    if style == "compound":
        return make_compound_strip(pairs)
    if len(pairs) != 1:
        raise ValueError(f"Style {style!r} requires exactly one component")
    level, type_ = pairs[0]
    if style == "seal":
        return make_seal(level, type_)
    return make_strip(level, type_)


COMPOUND_EXAMPLES = {
    "article":  [("H", "txt"), ("G", "img")],
    "video":    [("H", "vid"), ("C", "txt"), ("G", "img"), ("A", "aud")],
    "podcast":  [("H", "aud"), ("A", "txt")],
    "social":   [("C", "txt"), ("G", "img")],
    "codepost": [("C", "code"), ("H", "txt"), ("G", "img")],
}

STYLES = {
    "seal":  make_seal,
    "strip": make_strip,
}


def main():
    base  = os.path.dirname(os.path.abspath(__file__))
    total = 0

    for style, fn in STYLES.items():
        out_dir = os.path.join(base, "svg", style)
        os.makedirs(out_dir, exist_ok=True)
        for level_code in LEVELS:
            for type_code in TYPES:
                path = os.path.join(out_dir, f"{level_code}-{type_code}.svg")
                with open(path, "w") as f:
                    f.write(fn(level_code, type_code))
                total += 1
        print(f"  {style}/  — {len(LEVELS) * len(TYPES)} badges")

    compound_dir = os.path.join(base, "svg", "compound")
    os.makedirs(compound_dir, exist_ok=True)
    for name, pairs in COMPOUND_EXAMPLES.items():
        path = os.path.join(compound_dir, f"{name}.svg")
        with open(path, "w") as f:
            f.write(make_compound_strip(pairs))
        total += 1
    print(f"  compound/  — {len(COMPOUND_EXAMPLES)} example badges")

    print(f"\nDone. {total} badges.")


if __name__ == "__main__":
    import sys
    if len(sys.argv) > 1 and not sys.argv[1].startswith("--"):
        # Quick render: python generate.py "G-txt+G-code+A-img" [seal|strip|compound]
        label  = sys.argv[1]
        style  = sys.argv[2] if len(sys.argv) > 2 else None
        output = sys.argv[3] if len(sys.argv) > 3 else None
        svg = render_label(label, style)
        if output:
            with open(output, "w") as f:
                f.write(svg)
            print(f"Wrote {output}", file=sys.stderr)
        else:
            sys.stdout.write(svg)
    else:
        main()

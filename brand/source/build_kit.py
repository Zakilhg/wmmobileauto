"""Builds the Within Minutes logo kit (brand/kit/svg) from one set of geometry.

The wordmark is converted to outlines from Barlow Condensed (OFL), so the SVGs
need no fonts. Requires: pip install fonttools brotli uharfbuzz

    python brand/source/build_kit.py
"""
from io import BytesIO
from pathlib import Path

import uharfbuzz as hb
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parents[1]
FONTS = ROOT / "fonts"
OUT = ROOT / "kit" / "svg"

RED = "#DC2626"
SLATE = "#0F172A"
WHITE = "#FFFFFF"
BLACK = "#000000"
MUTED_LIGHT = "#475569"   # tagline on light
MUTED_DARK = "#CBD5E1"    # tagline on dark

# â”€â”€ Mark geometry (units of the 256 design grid; must match lib/brand.ts) â”€â”€â”€â”€â”€â”€
CX, CY, R_OUT = 128, 100, 86


def pin(r_in: float) -> str:
    return (
        f"M128 240 L60.14 152.83 A86 86 0 1 1 195.86 152.83 Z "
        f"M128 {CY - r_in} A{r_in} {r_in} 0 1 0 128 {CY + r_in} A{r_in} {r_in} 0 1 0 128 {CY - r_in} Z"
    )


NEEDLE = "M135.07 107.07 L159.82 75.26 A5 5 0 0 0 152.75 68.18 L120.93 92.93 Z"
NEEDLE_SMALL = "M137.19 109.19 L156.28 80.2 A6 6 0 0 0 147.8 71.72 L118.81 90.81 Z"
MARK_BOX = (40, 12, 176, 230)  # x, y, w, h

# Standard, small-size cut (thicker ring, bigger hub/needle) and a thinned
# version for white-on-dark one-colour use (counters irradiation).
CUTS = {
    "standard": dict(r_in=52, hub=15, needle=NEEDLE),
    "small": dict(r_in=46, hub=19, needle=NEEDLE_SMALL),
    "thin": dict(r_in=53.5, hub=14.5, needle=NEEDLE),
}


def mark_paths(color: str, cut: str = "standard", dx: float = 0, dy: float = 0, s: float = 1) -> str:
    c = CUTS[cut]
    return (
        f'<g transform="translate({dx:.2f} {dy:.2f}) scale({s:.5f})" fill="{color}">'
        f'<path fill-rule="evenodd" d="{pin(c["r_in"])}"/>'
        f'<path d="{c["needle"]}"/>'
        f'<circle cx="{CX}" cy="{CY}" r="{c["hub"]}"/></g>'
    )


# â”€â”€ Text to outlines â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
class Face:
    def __init__(self, file: str):
        tt = TTFont(FONTS / file)
        tt.flavor = None
        buf = BytesIO()
        tt.save(buf)
        self.tt = TTFont(BytesIO(buf.getvalue()))
        self.hb = hb.Font(hb.Face(buf.getvalue()))
        self.upm = self.tt["head"].unitsPerEm
        self.cap = self.tt["OS/2"].sCapHeight
        self.glyphs = self.tt.getGlyphSet()
        self.order = self.tt.getGlyphOrder()

    def layout(self, text: str, cap_px: float, tracking: float = 0.0):
        """Returns (path_d, width) with the baseline at y=0, caps rising to -cap_px."""
        scale = cap_px / self.cap
        buf = hb.Buffer()
        buf.add_str(text)
        buf.guess_segment_properties()
        hb.shape(self.hb, buf, {"kern": True})
        pen = SVGPathPen(self.glyphs)
        x = 0.0
        n = len(buf.glyph_infos)
        for i, (info, pos) in enumerate(zip(buf.glyph_infos, buf.glyph_positions)):
            name = self.order[info.codepoint]
            tp = TransformPen(pen, (scale, 0, 0, -scale, x + pos.x_offset * scale, -pos.y_offset * scale))
            self.glyphs[name].draw(tp)
            x += pos.x_advance * scale + (tracking if i < n - 1 else 0)
        return pen.getCommands(), x

    def ink_bounds(self, text: str, cap_px: float, tracking: float = 0.0):
        """Left side-bearing of first glyph and right side-bearing of last, scaled."""
        from fontTools.pens.boundsPen import BoundsPen
        scale = cap_px / self.cap
        first = self.tt.getBestCmap()[ord(text[0])]
        last = self.tt.getBestCmap()[ord(text[-1])]
        bp = BoundsPen(self.glyphs); self.glyphs[first].draw(bp); lsb = bp.bounds[0] * scale
        bp = BoundsPen(self.glyphs); self.glyphs[last].draw(bp)
        rsb = (self.glyphs[last].width - bp.bounds[2]) * scale
        return lsb, rsb


BOLD = Face("BarlowCondensed-800.woff2")
SEMI = Face("BarlowCondensed-600.woff2")

NAME, TAG = "WITHIN MINUTES", "MOBILE AUTO REPAIR"


TAG_RATIO, GAP_RATIO = 0.40, 0.26


def word_block(cap: float, tag_ratio: float = TAG_RATIO, gap_ratio: float = GAP_RATIO):
    """Wordmark + tagline, tagline tracked so both lines have the same ink width."""
    name_d, name_w = BOLD.layout(NAME, cap, tracking=cap * 0.02)
    l1, r1 = BOLD.ink_bounds(NAME, cap)
    ink_w = name_w - l1 - r1
    tcap = cap * tag_ratio
    # Solve tracking so the tagline's ink width matches the name's ink width.
    _, w0 = SEMI.layout(TAG, tcap)
    l2, r2 = SEMI.ink_bounds(TAG, tcap)
    track = (ink_w - (w0 - l2 - r2)) / (len(TAG) - 1)
    tag_d, _ = SEMI.layout(TAG, tcap, tracking=track)
    gap = cap * gap_ratio
    height = cap + gap + tcap
    return dict(name=name_d, tag=tag_d, l1=l1, l2=l2, ink_w=ink_w, cap=cap, tcap=tcap, gap=gap, h=height)


def block_svg(b, x: float, top: float, name_color: str, tag_color: str) -> str:
    return (
        f'<path fill="{name_color}" transform="translate({x - b["l1"]:.2f} {top + b["cap"]:.2f})" d="{b["name"]}"/>'
        f'<path fill="{tag_color}" transform="translate({x - b["l2"]:.2f} {top + b["h"]:.2f})" d="{b["tag"]}"/>'
    )


def svg(w: float, h: float, body: str, title: str, bg: str | None = None) -> str:
    rect = f'<rect width="{w:.0f}" height="{h:.0f}" fill="{bg}"/>' if bg else ""
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.0f} {h:.0f}" role="img" aria-label="{title}">'
        f"<title>{title}</title>{rect}{body}</svg>\n"
    )


# Colourways: (mark, name, tagline, background-for-preview)
WAYS = {
    "color": (RED, SLATE, MUTED_LIGHT, None),
    "reversed": (RED, WHITE, MUTED_DARK, None),
    "black": (BLACK, BLACK, BLACK, None),
    "white": (WHITE, WHITE, WHITE, None),
}
TITLE = "Within Minutes Mobile Auto Repair"


def write(name: str, content: str):
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / name).write_text(content, encoding="utf-8")


def main():
    mx, my, mw, mh = MARK_BOX
    pad = 24  # transparent margin inside every artboard

    # Symbol
    for way, (mc, *_rest) in WAYS.items():
        cut = "thin" if way == "white" else "standard"
        write(f"symbol-{way}.svg", svg(mw + 2 * pad, mh + 2 * pad, mark_paths(mc, cut, pad - mx, pad - my), TITLE))
    write("symbol-small.svg", svg(mw + 2 * pad, mh + 2 * pad, mark_paths(RED, "small", pad - mx, pad - my), TITLE))
    write("symbol-small-black.svg", svg(mw + 2 * pad, mh + 2 * pad, mark_paths(BLACK, "small", pad - mx, pad - my), TITLE))

    # Horizontal: text block spans the gauge circle (y 14..186) of a 230-high mark.
    circle_h = 2 * R_OUT
    b = word_block(cap=1.0)  # probe for proportions
    cap = circle_h / (1 + GAP_RATIO + TAG_RATIO)
    b = word_block(cap)
    gap_x = 44
    w = pad + mw + gap_x + b["ink_w"] + pad
    h = pad + mh + pad
    text_top = pad + (CY - R_OUT - my)
    for way, (mc, nc, tc, _) in WAYS.items():
        cut = "thin" if way == "white" else "standard"
        body = mark_paths(mc, cut, pad - mx, pad - my) + block_svg(b, pad + mw + gap_x, text_top, nc, tc)
        write(f"horizontal-{way}.svg", svg(w, h, body, TITLE))

    # Stacked: mark centred over the block, block width = 2.6 Ã— mark width.
    bs = word_block(cap=1.0)
    target_w = mw * 2.6
    bs = word_block(cap=target_w / bs["ink_w"])
    gap_y = 40
    w = pad + bs["ink_w"] + pad
    h = pad + mh + gap_y + bs["h"] + pad
    for way, (mc, nc, tc, _) in WAYS.items():
        cut = "thin" if way == "white" else "standard"
        mark = mark_paths(mc, cut, (w - mw) / 2 - mx, pad - my)
        write(f"stacked-{way}.svg", svg(w, h, mark + block_svg(bs, pad, pad + mh + gap_y, nc, tc), TITLE))

    # Wordmark only
    bw = word_block(cap=96)
    w, h = pad + bw["ink_w"] + pad, pad + bw["h"] + pad
    for way, (_, nc, tc, _) in WAYS.items():
        write(f"wordmark-{way}.svg", svg(w, h, block_svg(bw, pad, pad, nc, tc), TITLE))

    # App icon: small cut on a slate tile, optically lifted.
    s = 0.72
    dx = (256 - mw * s) / 2 - mx * s
    dy = (256 - mh * s) / 2 - my * s + 2
    write("app-icon.svg", svg(256, 256, f'<rect width="256" height="256" rx="56" fill="{SLATE}"/>' + mark_paths(RED, "small", dx, dy, s), TITLE))
    write("app-icon-red.svg", svg(256, 256, f'<rect width="256" height="256" rx="56" fill="{RED}"/>' + mark_paths(WHITE, "small", dx, dy, s), TITLE))
    print("Kit SVGs written to", OUT)


if __name__ == "__main__":
    main()

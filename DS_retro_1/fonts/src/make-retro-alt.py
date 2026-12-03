# Build "DS Retro Alt": typewriter-slab I J i j l (+dotless i) drawn onto Hanken Grotesk (SIL OFL) static instances.
import sys
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools import subset
from fontTools.pens.reverseContourPen import ReverseContourPen

src, out_dir = sys.argv[1], sys.argv[2]
for wght in (400, 500, 550, 600):
    f = TTFont(src)
    f = instancer.instantiateVariableFont(f, {"wght": wght})
    gs = f.getGlyphSet(); cmap = f.getBestCmap()
    def bounds(g):
        bp = BoundsPen(gs); gs[g].draw(bp); return bp.bounds
    xh = f['OS/2'].sxHeight; cap = f['OS/2'].sCapHeight
    Ib = bounds(cmap[ord('I')]); stem = Ib[2] - Ib[0]
    bar = round(stem * 0.9)          # horizontal slab thickness
    def rect(pen, x0, y0, x1, y1):    # clockwise (TrueType outer)
        pen.moveTo((x0, y0)); pen.lineTo((x0, y1)); pen.lineTo((x1, y1)); pen.lineTo((x1, y0)); pen.closePath()
    def build(name, extra, sb=(38, 38), base=None):
        g = cmap[ord(name)] if len(name) == 1 else name
        bg = cmap[ord(base)] if base else g
        rec = DecomposingRecordingPen(gs); gs[bg].draw(rec)
        pen = TTGlyphPen(None); rec.replay(pen)
        b = bounds(bg)
        rects = extra(b)
        for r in rects: rect(pen, *r)
        xs = [b[0]] + [r[0] for r in rects]; xe = [b[2]] + [r[2] for r in rects]
        x0, x1 = min(xs), max(xe)
        glyph = pen.glyph(); glyph.flags = [fl | 0x40 for fl in glyph.flags] if hasattr(glyph, 'flags') else None
        # shift so left side bearing = sb[0]
        dx = sb[0] - x0
        glyph.coordinates.translate((dx, 0)); glyph.recalcBounds(None) if False else None
        f['glyf'][g] = glyph
        f['hmtx'][g] = (round(x1 - x0 + sb[0] + sb[1]), sb[0])
    # i / dotless i: foot slab both sides, flag to the left at x-height
    def i_extra(b):
        foot = round(stem * 0.92)
        return [(b[0] - foot, 0, b[2] + foot, bar), (b[0] - foot, xh - bar, b[0] + round(stem * 0.5), xh)]
    build('i', i_extra); build('ı', i_extra) if ord('ı') in cmap else None
    # j: flag left at x-height
    build('j', lambda b: [(b[2] - stem - round(stem * 0.92), xh - bar, b[2] - round(stem * 0.5), xh)], sb=(24, 40))
    # l: flag left at ascender, foot both sides
    def l_extra(b):
        foot = round(stem * 0.92)
        return [(b[0] - foot, 0, b[2] + foot, bar), (b[0] - foot, b[3] - bar, b[0] + round(stem * 0.5), b[3])]
    build('l', l_extra, sb=(20, 20), base='I')
    # I: slab top and bottom
    def I_extra(b):
        w = round(stem * 1.2)
        return [(b[0] - w, 0, b[2] + w, bar), (b[0] - w, cap - bar, b[2] + w, cap)]
    build('I', I_extra, sb=(45, 45))
    # J: top bar to the left of the stem
    build('J', lambda b: [(b[2] - stem - round(stem * 1.9), cap - bar, b[2], cap)], sb=(30, 40))
    keep = [ord(c) for c in 'ijlIJ'] + ([ord('ı')] if ord('ı') in cmap else [])
    opts = subset.Options(); opts.layout_features = []; opts.name_IDs = ['*']; opts.notdef_outline = True; opts.recalc_bounds = True
    sub = subset.Subsetter(opts); sub.populate(unicodes=keep); sub.subset(f)
    fam = 'DS Retro Alt'
    for rec in f['name'].names:
        if rec.nameID in (1, 16): rec.string = fam
        elif rec.nameID in (4,): rec.string = f'{fam} {wght}'
        elif rec.nameID in (6,): rec.string = f'DSRetroAlt-{wght}'
        elif rec.nameID in (3,): rec.string = f'DSRetroAlt-{wght};derived from Hanken Grotesk'
        elif rec.nameID == 5: rec.string = 'Version 1.000; derived from Hanken Grotesk (SIL OFL 1.1)'
    f['OS/2'].usWeightClass = wght
    f.flavor = 'woff2'
    f.save(f'{out_dir}/DSRetroAlt-{wght}.woff2')
    print('ok', wght, 'stem', stem, 'bar', bar)

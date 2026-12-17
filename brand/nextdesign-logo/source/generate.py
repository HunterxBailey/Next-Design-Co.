import sys, os
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
F="/tmp/claude-0/s/165571436175/scratchpad/fonts/"
OUT=sys.argv[1]
SYNE=TTFont(F+"font2.ttf"); GROT=TTFont(F+"font4.ttf")

def text_path(font, text, x, y, size, tracking=0):
    """Return (svg path d, advance width) for text, baseline at y."""
    gs=font.getGlyphSet(); cmap=font.getBestCmap(); upm=font['head'].unitsPerEm
    s=size/upm; pen=SVGPathPen(gs); cx=0
    for ch in text:
        g=cmap[ord(ch)]
        tp=TransformPen(pen,(s,0,0,-s,x+cx,y))
        gs[g].draw(tp); cx+=gs[g].width*s+tracking
    return pen.getCommands(), cx-tracking

INK="#0D0D12"; PAPER="#F5F2EB"; A1="#FF4D2E"; A2="#FF2E7E"

def mark(ink, uid, x=0, y=0, s=1):
    # 120x120 grid. N stem + forward diagonal + D bowl = "ND" monogram.
    return f'''<g transform="translate({x} {y}) scale({s})">
  <defs><linearGradient id="g{uid}" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="{A1}"/><stop offset="1" stop-color="{A2}"/></linearGradient></defs>
  <rect x="8" y="8" width="24" height="104" fill="{ink}"/>
  <path d="M60 8 A52 52 0 0 1 60 112 L60 88 A28 28 0 0 0 60 32 Z" fill="{ink}"/>
  <path d="M8 8 H34 L74 112 H48 Z" fill="url(#g{uid})"/>
  <rect x="94" y="8" width="18" height="18" fill="url(#g{uid})"/>
</g>'''

def svg(w,h,body,bg=None):
    b=f'<rect width="{w}" height="{h}" fill="{bg}"/>' if bg else ''
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">{b}{body}</svg>\n'

def fit_tracking(target):
    _,w=text_path(GROT,"DESIGN COMPANY",0,0,21,0)
    return (target-w)/13

def horizontal(ink, sub, uid, bg=None):
    d1,w1=text_path(SYNE,"next",152,84,92,-1)
    tr=fit_tracking(w1-6)
    d2,w2=text_path(GROT,"DESIGN COMPANY",156,122,21,tr)
    W=int(152+w1+40)
    body=mark(ink,uid,10,10,1)+f'<path d="{d1}" fill="{ink}"/><path d="{d2}" fill="{sub}"/>'
    return svg(W,140,body,bg)

def stacked(ink, sub, uid, bg=None):
    d1,w1=text_path(SYNE,"next",0,0,92,-1)
    tr=fit_tracking(w1-6)
    d2,w2=text_path(GROT,"DESIGN COMPANY",0,0,21,tr)
    W=int(max(w1,w2)+80)
    m=mark(ink,uid,(W-160)/2,30,160/120)
    t1,_=text_path(SYNE,"next",(W-w1)/2,290,92,-1)
    t2,_=text_path(GROT,"DESIGN COMPANY",(W-w2)/2,330,21,tr)
    return svg(W,370,m+f'<path d="{t1}" fill="{ink}"/><path d="{t2}" fill="{sub}"/>',bg)

def icon(ink,bg,uid,r=0):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512"><rect width="512" height="512" rx="{r}" fill="{bg}"/>{mark(ink,uid,96,96,320/120)}</svg>\n'

files={
 "logo-horizontal.svg":horizontal(INK,"#55545C","a"),
 "logo-horizontal-dark.svg":horizontal(PAPER,"#A9A6B2","b",INK),
 "logo-stacked.svg":stacked(INK,"#55545C","c"),
 "logo-stacked-dark.svg":stacked(PAPER,"#A9A6B2","d",INK),
 "icon.svg":icon(INK,PAPER,"e",112),
 "icon-dark.svg":icon(PAPER,INK,"f",112),
 "mark.svg":svg(140,140,mark(INK,"g",10,10,1)),
}
for n,c in files.items(): open(os.path.join(OUT,n),"w").write(c)
print("ok")

# Instagram profile pictures: full square background, mark sized to sit inside the circular crop.
def insta(ink,bg,uid,size=1080):
    s=size*0.0057  # mark corners land at ~84% of the circle's radius
    off=size/2-60*s
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {size} {size}" width="{size}" height="{size}"><rect width="{size}" height="{size}" fill="{bg}"/>{mark(ink,uid,off,off,s)}</svg>\n'
open(os.path.join(OUT,"instagram-profile-dark.svg"),"w").write(insta(PAPER,INK,"h"))
open(os.path.join(OUT,"instagram-profile-light.svg"),"w").write(insta(INK,PAPER,"i"))

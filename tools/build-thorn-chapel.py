# Run from the repository root with fonttools and brotli installed.
from fontTools.ttLib import TTFont
from fontTools.ttLib.tables._g_l_y_f import GlyphCoordinates
from fontTools.ttLib.tables.ttProgram import Program
from array import array
from random import Random
import math
f=TTFont('assets/metal-mania.woff2'); g=f['glyf']; em=f['head'].unitsPerEm
cmap=f.getBestCmap()
for code, n in cmap.items():
 if not (65<=code<=90 or 97<=code<=122): continue
 a=g[n]; a.expand(g)
 if a.numberOfContours<=0: continue
 p=list(a.coordinates); flags=list(a.flags)
 b=[(x,y) for (x,y),fl in zip(p,flags) if fl&1]
 lo=min(y for x,y in b); hi=max(y for x,y in b); left=min(x for x,y in b);right=max(x for x,y in b);wd=right-left
 if hi-lo<.26*em or wd<.07*em: continue
 r=Random(code); ends=list(a.endPtsOfContours); added=[]
 def aug(edge, root, vx, vy, size, sweep):
  x,y=root; sx,sy=-vy,vx
  x-=vx*em*.018; y-=vy*em*.018
  tip=(x+vx*size+sx*sweep,y+vy*size+sy*sweep)
  points=[(x-sx*edge,y-sy*edge),(x+vx*size*.46+sx*sweep*.21,y+vy*size*.46+sy*sweep*.21),tip,(x+sx*edge,y+sy*edge)]
  if sum(x1*y2-x2*y1 for (x1,y1),(x2,y2) in zip(points,points[1:]+points[:1]))>0: points.reverse()
  p.extend([(round(x1),round(y1)) for x1,y1 in points]); flags.extend([1]*len(points));ends.append(len(p)-1); added.append(root)
 for idx,(vx,vy,region) in enumerate([(0,1,.19),(0,1,.80),(0,-1,.22),(0,-1,.72),(-1,0,.52),(1,0,.59)]):
  if vy:
   target=left+wd*region
   candidates=[(x,y) for x,y in b if (hi-y if vy==1 else y-lo)<.20*em]
   key=lambda s:abs(s[0]-target)*.75+(hi-s[1] if vy==1 else s[1]-lo)
  else:
   target=lo+(hi-lo)*region
   candidates=[(x,y) for x,y in b if abs(y-target)<.22*em]
   key=lambda s:abs(s[1]-target)*.45+(right-s[0] if vx==1 else s[0]-left)
  if not candidates: continue
  root=min(candidates,key=key)
  if any(math.dist(root,t)<.075*em for t in added):continue
  size=em*(r.uniform(.115,.207) if vy else r.uniform(.046,.082))
  sweep=em*(r.choice((-1,1))*r.uniform(.032,.079))
  aug(em*r.uniform(.014,.026),root,vx,vy,size,sweep)
  if vy and idx%2==0:
   aug(em*.011,(root[0]-sweep*.26,root[1]+vy*em*.018),vx,vy,size*.56,-sweep*1.3)
 a.coordinates=GlyphCoordinates(p);a.flags=array('B',flags);a.endPtsOfContours=ends;a.numberOfContours=len(ends)
 a.program=Program();a.program.fromBytecode([])
# Include the Cyrillic letters in the portfolio owner's name.
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.transformPen import TransformPen
aliases={'К':'K','к':'k','с':'c','С':'C','а':'a','А':'A'}
order=f.getGlyphOrder()
def poly(pen, pts):
 pts=[(round(x),round(y)) for x,y in pts]
 pen.moveTo(pts[0])
 for v in pts[1:]:pen.lineTo(v)
 pen.closePath()
def make_cyr(char,width,cap):
 factor=cap*.01*em
 def pt(x,y):return (x*em/1000,y*factor/100)
 pen=TTGlyphPen(None)
 if char.lower()=='ю':
  name=cmap[ord('O' if char.isupper() else 'o')];glyph=g[name]
  ow=f['hmtx'][name][0]
  dest=.56*em
  glyph.draw(TransformPen(pen,(dest/ow,0,0,1,.285*em,0)),g)
  poly(pen,[pt(x,y) for x,y in [(90,0),(100,510),(48,635),(134,590),(181,708),(171,365),(403,383),(402,305),(174,292),(164,85),(211,-85),(127,-5),(61,-115)]])
 else:
  poly(pen,[pt(x,y) for x,y in [(68,-6),(88,570),(38,664),(127,627),(190,710),(168,91),(337,86),(351,543),(294,662),(393,609),(448,727),(422,89),(586,91),(602,563),(560,685),(647,618),(712,706),(680,0)]])
 key='thorn.'+format(ord(char),'04x')
 g[key]=pen.glyph();g[key].recalcBounds(g);f['hmtx'][key]=(round(width*em),g[key].xMin);return key
for ch in 'юЮшШ': aliases[ch]=make_cyr(ch,.9 if ch.lower()=='ю' else .75,10 if ch.isupper() else 7)
f.setGlyphOrder(order)
for t in f['cmap'].tables:
 if t.isUnicode():t.cmap.update({ord(c): cmap.get(ord(v),v) if len(v)==1 else v for c,v in aliases.items()})
# The modified font uses a new family name as required by the upstream license.
names={1:'Thorn Chapel',2:'Regular',3:'Thorn Chapel 1.0',4:'Thorn Chapel',6:'ThornChapel-Regular',16:'Thorn Chapel',17:'Regular',18:'Thorn Chapel',21:'Thorn Chapel',22:'Regular'}
for name in f['name'].names:
 if name.nameID in names:name.string=names[name.nameID].encode(name.getEncoding(),errors='replace')
f.flavor='woff'
f.save('assets/thorn-chapel.woff')

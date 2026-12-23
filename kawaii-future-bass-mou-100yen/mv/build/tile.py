import sys
from PIL import Image
o,c,*f=sys.argv[1:]; c=int(c); a=[Image.open(x) for x in f]; w,h=a[0].size
O=Image.new('RGB',(w*c,h*-(-len(a)//c)))
for i,x in enumerate(a): O.paste(x,((i%c)*w,(i//c)*h))
O.save(o)

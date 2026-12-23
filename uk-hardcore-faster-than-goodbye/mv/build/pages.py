from PIL import Image
R='/home/claude/mv/tmp/'
W=[]
for n,w in (('pc',480),('phone',220),('land',480)):
    ims=[Image.open(R+f'page-{n}-{i}.png').convert('RGB') for i in range(6)]
    W.append([im.resize((w,int(im.height*w/im.width))) for im in ims])
def grid(ims,c):
    w,h=ims[0].size; r=(len(ims)+c-1)//c; g=Image.new('RGB',(c*(w+6),r*(h+6)),'#888')
    for i,im in enumerate(ims): g.paste(im,((i%c)*(w+6),(i//c)*(h+6)))
    return g
gs=[grid(W[0],3),grid(W[1],6),grid(W[2],3)]
H=Image.new('RGB',(max(g.width for g in gs),sum(g.height for g in gs)),'#888'); y=0
for g in gs: H.paste(g,(0,y)); y+=g.height
H.save(R+'pages.png')

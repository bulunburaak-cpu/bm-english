import numpy as np, glob, os, sys
from PIL import Image
SRC=os.path.expanduser('~/kopya'); OUT=sys.argv[1]; os.makedirs(OUT,exist_ok=True)
def dil(m):
    o=m.copy(); o[1:]|=m[:-1]; o[:-1]|=m[1:]; o[:,1:]|=m[:,:-1]; o[:,:-1]|=m[:,1:]; return o
def cut(path):
    im=Image.open(path).convert('RGB')
    if im.size!=(1024,1024): print('boyut',path,im.size); im=im.resize((1024,1024))
    a=np.asarray(im).astype(np.int16); mn=a.min(2); white=mn>=232
    seed=np.zeros_like(white); seed[0,:]=seed[-1,:]=seed[:,0]=seed[:,-1]=True; seed&=white
    bg=seed
    for _ in range(3000):
        nb=dil(bg)&white
        if nb.sum()==bg.sum(): break
        bg=nb
    alpha=np.where(bg,0,255).astype(np.float32)
    edge=dil(bg)&~bg
    soft=np.clip((255-mn)/55,0,1)*255
    alpha=np.where(edge,np.minimum(alpha,soft),alpha)
    return Image.fromarray(np.dstack([a.astype(np.uint8),alpha.astype(np.uint8)]),'RGBA'), ~bg
def head(m):
    ys,xs=np.where(m); top=ys.min(); band=m[top:top+220]   # saçın tepesinden 220 px: baş bölgesi
    yy,xx=np.where(band); return xx.mean(), top
for who in ['burak','merve']:
    _,rm=cut(f'{SRC}/{who}_neutral.png'); rx,ry=head(rm)
    for k in ['neutral','blink','talk','happy','think','oops','wave']:
        im,m=cut(f'{SRC}/{who}_{k}.png'); x,y=head(m)
        dx,dy=int(round(rx-x)),int(ry-y)
        ov=(m&rm).sum()/max(rm.sum(),1)
        if ov>=0.95: dx,dy=0,0   # zaten hizalı; el hareketi baş merkezini yanıltmasın
        can=Image.new('RGBA',im.size,(0,0,0,0)); can.paste(im,(dx,dy),im)
        can.resize((512,512),Image.LANCZOS).save(f'{OUT}/{who}_{k}.png',optimize=True)
        print(f'{who:6}{k:8} kayma {dx:4}{dy:4}  neutral ile örtüşme %{ov*100:.0f}')
c=Image.open(f'{SRC}/cift_londra.png').convert('RGB'); print('cift',c.size); w=1280; c.resize((w,int(c.size[1]*w/c.size[0])),Image.LANCZOS).save(f'{OUT}/cift_londra.jpg',quality=86)
i=Image.open(f'{SRC}/ikon.png').convert('RGB'); print('ikon',i.size); i.resize((1024,1024),Image.LANCZOS).save(f'{OUT}/ikon.png',optimize=True)

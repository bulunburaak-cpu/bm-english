import numpy as np, glob, os, sys
from PIL import Image
SRC=os.path.expanduser('~/kopya'); OUT=sys.argv[1]
os.makedirs(OUT,exist_ok=True)
def dil(m):
    o=m.copy(); o[1:]|=m[:-1]; o[:-1]|=m[1:]; o[:,1:]|=m[:,:-1]; o[:,:-1]|=m[:,1:]; return o
def cut(path):
    a=np.asarray(Image.open(path).convert('RGB')).astype(np.int16)
    mn=a.min(2); white=mn>=232
    seed=np.zeros_like(white); seed[0,:]=seed[-1,:]=seed[:,0]=seed[:,-1]=True; seed&=white
    bg=seed
    for _ in range(3000):
        nb=dil(bg)&white
        if nb.sum()==bg.sum(): break
        bg=nb
    alpha=np.where(bg,0,255).astype(np.float32)
    # yumuşak kenar: arka plana komşu açık renkli pikseller yarı saydam
    edge=dil(bg)&~bg
    soft=np.clip((255-mn)/ (255-200),0,1)*255
    alpha=np.where(edge,np.minimum(alpha,soft),alpha)
    rgba=np.dstack([a.astype(np.uint8),alpha.astype(np.uint8)])
    return Image.fromarray(rgba,'RGBA'), ~bg
def shift_to(ref,m):
    # neutral'a göre kaydırma: ön plan maskelerinin üst ve yatay merkezi
    ys,xs=np.where(ref); y2,x2=np.where(m)
    return int(round(xs.mean()-x2.mean())), int(ys.min()-y2.min())
for who in ['burak','merve']:
    files={os.path.basename(f).split('.')[0].split('_')[1]:f for f in glob.glob(f'{SRC}/{who}_*.png')}
    ref_img,ref_m=cut(files['neutral'])
    for k,f in sorted(files.items()):
        im,m=cut(f)
        dx,dy=(0,0) if k=='neutral' else shift_to(ref_m,m)
        if abs(dx)>60 or abs(dy)>60: print('UYARI büyük kayma',who,k,dx,dy)
        can=Image.new('RGBA',im.size,(0,0,0,0)); can.paste(im,(dx,dy),im)
        can=can.resize((512,512),Image.LANCZOS)
        can.save(f'{OUT}/{who}_{k}.png',optimize=True)
        print(who,k,'kayma',dx,dy,'ön plan %',round(m.mean()*100,1))

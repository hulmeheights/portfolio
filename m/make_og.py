import sys,os,re,glob
from PIL import Image, ImageDraw
def make(slug):
    d=f'm/{slug}';p=f'{d}/phone.jpg'
    if not os.path.exists(p): return False
    ph=Image.open(p).convert('RGB');bg=ph.getpixel((5,5))
    W,H=1200,630;card=Image.new('RGB',(W,H),tuple(int(c*0.6) for c in bg))
    s=1.0;w=int(ph.width*0.62);h=int(ph.height*0.62);ph2=ph.resize((w,h))
    crop=ph2.crop((0,0,w,H-40))
    m=Image.new('L',crop.size,0);ImageDraw.Draw(m).rounded_rectangle([0,0,crop.width-1,crop.height+60],radius=28,fill=255)
    card.paste(crop,((W-w)//2,40),m);card.save(f'{d}/og.jpg',quality=82,optimize=True);return True
def tag(slug):
    f=f'm/{slug}/index.html';s=open(f).read()
    if 'og:image' in s: return
    t=re.search(r'<title>([^<]*)</title>',s);title=(t.group(1) if t else slug).replace('"','&quot;')
    meta=(f'<meta property="og:title" content="{title}"><meta property="og:type" content="website">'
          f'<meta property="og:url" content="https://hulmeheights.com/m/{slug}/">'
          f'<meta property="og:image" content="https://hulmeheights.com/m/{slug}/og.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">')
    s=s.replace('</head>',meta+'</head>',1);open(f,'w').write(s)
n=0
for d in sorted(glob.glob('m/*/index.html')):
    slug=d.split('/')[1]
    if slug.startswith('_'): continue
    if make(slug): tag(slug); n+=1
print(n)

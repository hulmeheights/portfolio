"""Bespoke mockup (v3): real Google photos + real reviews + hours, copy written per business.
python m/build3.py <slug> <place_dir> <copy.json>
place_dir: data.json + p1.jpg..pN.jpg (from bep 'place' mode).
copy.json: {name, short, family, trade, area, headline, intro, quote_idx, services:[[name, note]], hero, gallery:[idx], about_photo,
            missed_sms, review_idx:[...], cta_label}
Writes m/<slug>/index.html and m/<slug>/img/*.jpg (graded, resized). Uses the five art directions from build.py.
"""
import html, json, os, re, sys
from PIL import Image, ImageEnhance, ImageOps
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from build import STYLES, nice_phone

def grade(src, dst, w, ratio=None):
    im = ImageOps.exif_transpose(Image.open(src)).convert("RGB")
    if ratio:
        W, H = im.size; r = W / H
        if r > ratio: nw = int(H * ratio); im = im.crop(((W - nw) // 2, 0, (W - nw) // 2 + nw, H))
        else: nh = int(W / ratio); top = int((H - nh) * .35); im = im.crop((0, top, W, top + nh))
    im.thumbnail((w, w * 3))
    im = ImageEnhance.Contrast(im).enhance(1.07); im = ImageEnhance.Color(im).enhance(.92); im = ImageEnhance.Sharpness(im).enhance(1.1)
    im.save(dst, quality=82, optimize=True, progressive=True)

CSS = """:root{--bg:%(bg)s;--ink:%(ink)s;--mute:%(mute)s;--acc:%(acc)s;--panel:%(panel)s;--line:%(line)s;--disp:%(disp)s;--body:%(body)s}
*{box-sizing:border-box;margin:0;padding:0}html{scroll-behavior:smooth}
body{background:var(--bg);color:var(--ink);font:400 17px/1.62 var(--body);-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
a{color:inherit;text-decoration:none}img{display:block;max-width:100%%}button{font:inherit;cursor:pointer}
:focus-visible{outline:2px solid var(--acc);outline-offset:3px}
.w{width:min(1200px,100%% - 40px);margin-inline:auto}
.d{font-family:var(--disp);font-weight:%(dw)s;letter-spacing:%(dtrack)s;text-transform:%(dcase)s;%(dextra)s}
.concept{position:fixed;top:0;left:0;right:0;z-index:20;font-size:11.5px;text-align:center;padding:7px 14px;background:color-mix(in srgb,var(--ink) 88%%,transparent);color:var(--bg);backdrop-filter:blur(8px)}
.nav{position:absolute;top:30px;left:0;right:0;z-index:5;color:#fff}
.nav .w{display:flex;justify-content:space-between;align-items:center;padding:16px 0}
.nav .mark{font-size:22px;line-height:1}
.nav .r{display:flex;gap:8px;align-items:center}
.pill{display:inline-flex;align-items:center;justify-content:center;gap:9px;border-radius:999px;padding:14px 22px;font-weight:600;font-size:15px;background:var(--acc);color:#fff;border:0;transition:transform .15s,filter .15s}
.pill:hover{filter:brightness(1.08)}.pill:active{transform:scale(.97)}
.pill.ghost{background:rgba(255,255,255,.12);color:#fff;border:1px solid rgba(255,255,255,.45);backdrop-filter:blur(6px)}
.pill.line{background:transparent;color:var(--ink);border:1px solid var(--line)}
.open{display:inline-flex;align-items:center;gap:8px;font-size:13.5px;padding:7px 12px;border-radius:999px;background:rgba(0,0,0,.35);backdrop-filter:blur(6px)}
.open i{width:7px;height:7px;border-radius:50%%;background:#57d38c;box-shadow:0 0 0 4px rgba(87,211,140,.25)}.open.shut i{background:#e0a24a;box-shadow:0 0 0 4px rgba(224,162,74,.25)}
.hero{position:relative;min-height:100svh;display:grid;align-items:end;color:#fff;isolation:isolate;overflow:hidden}
.hero>img{position:absolute;inset:0;width:100%%;height:100%%;object-fit:cover;z-index:-2;animation:settle 2.2s cubic-bezier(.2,.7,.2,1) both}
.hero:after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,rgba(0,0,0,.45) 0%%,rgba(0,0,0,.05) 30%%,rgba(0,0,0,.2) 55%%,%(heroshade)s 92%%)}
@keyframes settle{from{transform:scale(1.08)}to{transform:none}}
.hero .w{padding:0 0 clamp(30px,6vw,70px)}
.name{font-size:%(dsize)s;line-height:%(dlh)s;max-width:12ch;overflow-wrap:anywhere}
.lead{font-size:clamp(18px,2.3vw,23px);line-height:1.4;max-width:32ch;margin-top:18px;opacity:.95}
.row{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-top:24px}
.score{display:flex;align-items:center;gap:10px;margin-top:18px;font-size:15px}.score b{color:#f2c46d;letter-spacing:2px;font-weight:400}
.sec{padding:clamp(72px,11vw,140px) 0}
.kick{color:var(--mute);font-size:15px;margin-bottom:14px}
.h2{font-size:clamp(40px,6.6vw,80px);line-height:.98;max-width:16ch}
.quote{font-size:clamp(30px,5vw,58px);line-height:1.12;max-width:22ch}
.quote+p{color:var(--mute);margin-top:22px;font-size:15px}
.reel{display:grid;grid-auto-flow:column;grid-auto-columns:min(76vw,360px);gap:14px;overflow-x:auto;scroll-snap-type:x mandatory;padding:0 max(20px,calc((100vw - 1200px)/2)) 10px;scrollbar-width:none;margin-top:36px}
.reel::-webkit-scrollbar{display:none}.reel img{width:100%%;aspect-ratio:4/5;object-fit:cover;border-radius:6px;scroll-snap-align:start}
.svc{margin-top:40px;border-top:1px solid var(--line)}
.svc div{display:grid;grid-template-columns:1fr auto;gap:18px;align-items:baseline;padding:22px 0;border-bottom:1px solid var(--line)}
.svc b{font-size:clamp(24px,3.6vw,38px);line-height:1.08}.svc span{color:var(--mute);font-size:14.5px;text-align:right;max-width:22ch}
.split{display:grid;gap:clamp(32px,6vw,80px);grid-template-columns:repeat(auto-fit,minmax(min(100%%,440px),1fr));align-items:center}
.split img.tall{width:100%%;aspect-ratio:4/5;object-fit:cover;border-radius:6px}
.revs{display:grid;gap:16px;grid-template-columns:repeat(auto-fit,minmax(min(100%%,330px),1fr));margin-top:40px}
.rev{background:var(--panel);border:1px solid var(--line);border-radius:18px;padding:26px}
.rev .st{color:var(--acc);letter-spacing:3px;font-size:14px}.rev p{margin:12px 0 16px;font-size:16.5px}.rev small{color:var(--mute)}
.phone{background:var(--panel);border:1px solid var(--line);border-radius:38px;padding:24px 18px 28px;max-width:380px;width:100%%;justify-self:center;box-shadow:0 40px 80px -50px rgba(0,0,0,.5)}
.phone .top{display:flex;justify-content:space-between;font-size:12.5px;color:var(--mute);margin-bottom:20px}
.mc{display:flex;align-items:center;gap:9px;font-size:13px;color:var(--mute);margin:0 0 12px 4px}.mc:before{content:"";width:8px;height:8px;border-radius:50%%;background:#d64545}
.bub{background:#fff;color:#1b1b1b;border-radius:20px 20px 20px 6px;padding:14px 16px;font-size:15px;line-height:1.45}
.bub small{display:block;color:#8a8a8a;font-size:12px;margin-top:6px}
.form{display:flex;gap:8px;margin-top:24px;flex-wrap:wrap}
.form input{flex:1 1 190px;min-width:0;border:1px solid var(--line);background:var(--bg);color:var(--ink);border-radius:999px;padding:14px 18px;font:inherit}
.visit{background:var(--ink);color:var(--bg)}
.visit .kick{color:color-mix(in srgb,var(--bg) 60%%,transparent)}
.hours{margin-top:28px;max-width:440px}.hours div{display:flex;justify-content:space-between;padding:11px 0;border-bottom:1px solid color-mix(in srgb,var(--bg) 16%%,transparent);font-size:16px}
.hours .today{color:var(--acc);font-weight:600}
.visit .pill.line{color:var(--bg);border-color:color-mix(in srgb,var(--bg) 35%%,transparent)}
.addr{font-size:clamp(26px,3.6vw,40px);line-height:1.12;margin-top:6px}
footer{padding:clamp(56px,8vw,96px) 0 130px;border-top:1px solid var(--line)}
footer .tel{font-size:clamp(46px,10vw,124px);line-height:.95;display:block;margin:8px 0 28px}
footer small{color:var(--mute);display:block;margin-top:24px;font-size:12px}
.dock{position:fixed;inset:auto 12px 12px;display:flex;gap:8px;padding:8px;border-radius:999px;background:color-mix(in srgb,var(--ink) 92%%,transparent);backdrop-filter:blur(10px);z-index:9;transform:translateY(150%%);transition:transform .35s cubic-bezier(.2,.7,.2,1)}
.dock.on{transform:none}.dock .pill{flex:1;padding:13px 10px}.dock .pill.ghost{color:var(--bg)}
@media(min-width:900px){.dock{display:none}footer{padding-bottom:80px}}
@media(prefers-reduced-motion:reduce){.hero>img{animation:none}html{scroll-behavior:auto}}"""

def build(slug, pdir, c):
    d = json.load(open(os.path.join(pdir, "data.json"))); S = STYLES[c["family"]]; e = lambda s: html.escape(str(s or ""), quote=True)
    out = os.path.join("m", slug); os.makedirs(os.path.join(out, "img"), exist_ok=True)
    P = lambda i: os.path.join(pdir, f"p{i}.jpg")
    grade(P(c["hero"]), f"{out}/img/hero.jpg", 1800)
    for k, i in enumerate(c["gallery"]): grade(P(i), f"{out}/img/g{k}.jpg", 900, 4 / 5)
    if c.get("about_photo"): grade(P(c["about_photo"]), f"{out}/img/about.jpg", 1000, 4 / 5)
    css = CSS % dict(S, dextra=S.get("dextra", ""))
    tel = re.sub(r"[^\d+]", "", d.get("phone") or c.get("phone") or ""); ph = nice_phone(d.get("phone") or c.get("phone"))
    rt, cnt = d.get("rating") or 0, d.get("count") or 0
    revs = [d["reviews"][i] for i in c.get("review_idx", range(3)) if i < len(d["reviews"])]
    def trim(t, n=240):
        t = re.sub(r"\s+", " ", t or "").strip()
        return t if len(t) <= n else t[:n].rsplit(" ", 1)[0].rstrip(",.;:") + "…"
    def qtrim(t):
        ss = re.split(r"(?<=[.!?])\s+", re.sub(r"\s+", " ", t or "").strip()); out = ""
        for x in ss:
            if len(out) + len(x) > 130 and out: break
            out = (out + " " + x).strip()
        out = re.sub(r"[\U0001F300-\U0001FAFF\u2600-\u27BF]", "", out).strip()
        wds = out.split()
        return out if len(wds) <= 24 else " ".join(wds[:20]).rstrip(",.;:") + "…"
    q = d["reviews"][c["quote_idx"]] if c.get("quote_idx") is not None else None
    hours = d.get("hours") or []
    hours_html = "".join(f'<div data-d="{k}"><span>{e(h.split(":")[0])}</span><span>{e(h.split(": ", 1)[1] if ": " in h else "")}</span></div>' for k, h in enumerate(hours))
    page = f"""<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex,nofollow"><title>{e(c['name'])}, {e(c['area'])}</title><meta name="theme-color" content="{S['ink']}">
<link rel="preload" as="image" href="img/hero.jpg"><link rel="stylesheet" href="/m/_fonts/fonts.css"><style>{css}</style></head><body>
<div class="concept">A homepage idea for {e(c['name'])}, made by HulmeHeights</div>
<header class="nav"><div class="w"><a class="mark d" href="#">{e(c['short'])}</a><div class="r"><span class="open" id="open"><i></i><span>Open today</span></span></div></div></header>
<section class="hero"><img src="img/hero.jpg" alt="{e(c['name'])}" fetchpriority="high"><div class="w">
<h1 class="name d">{e(c['headline'])}</h1><p class="lead">{e(c['intro'])}</p>
{f'<div class="score"><b>★★★★★</b>{rt:.1f} from {cnt} Google reviews</div>' if rt >= 4.3 and cnt >= 8 else ''}
<div class="row"><a class="pill" href="tel:{tel}">{e(c.get('cta_label') or 'Call to book')}</a><a class="pill ghost" href="#text">Text me back</a></div></div></section>
{f'<section class="sec"><div class="w"><p class="quote d">&ldquo;{e(qtrim(q["text"]))}&rdquo;</p><p>{e(q["author"])}, Google review</p></div></section>' if q else ''}
<section class="sec" style="padding-top:0"><div class="w"><p class="kick">Recent work</p><h2 class="h2 d">{e(c.get('gallery_title') or 'Straight from the chair')}</h2></div>
<div class="reel">{''.join(f'<img src="img/g{k}.jpg" alt="Work by {e(c["name"])}" loading="lazy">' for k in range(len(c["gallery"])))}</div></section>
<section class="sec" style="padding-top:0"><div class="w split"><div><p class="kick">{e(c.get('services_kick') or 'Services')}</p><h2 class="h2 d">{e(c.get('services_title') or 'What we do')}</h2>
<div class="svc">{''.join(f'<div><b class="d">{e(s)}</b><span>{e(n)}</span></div>' for s, n in c['services'])}</div></div>
{'<img class="tall" src="img/about.jpg" alt="" loading="lazy">' if c.get('about_photo') else ''}</div></section>
<section class="sec" style="padding-top:0"><div class="w"><p class="kick">Rated {rt:.1f} on Google</p><h2 class="h2 d">{e(c.get('reviews_title') or 'Don’t take our word for it')}</h2>
<div class="revs">{''.join(f'<div class="rev"><div class="st">★★★★★</div><p>{e(trim(r["text"]))}</p><small>{e(r["author"])} · {e(r.get("when") or "")}</small></div>' for r in revs)}</div></div></section>
<section class="sec" id="text" style="padding-top:0"><div class="w split"><div><p class="kick">Never miss a booking</p><h2 class="h2 d">Missed us? We'll text you straight back.</h2>
<p style="color:var(--mute);margin-top:18px;max-width:42ch">{e(c.get('missed_copy') or 'When we can’t get to the phone, you get a text within a minute, so you’re never left wondering.')}</p>
<form class="form" onsubmit="this.innerHTML='<p>Got it. You&rsquo;ll get a text from {e(c["short"])} in a minute.</p>';return false"><label for="n" style="position:absolute;left:-9999px">Your mobile number</label><input id="n" type="tel" inputmode="tel" placeholder="Your mobile number" required><button class="pill" type="submit">Text me back</button></form></div>
<div class="phone" aria-hidden="true"><div class="top"><span>Messages</span><span>now</span></div><div class="mc">Missed call</div><div class="bub">{e(c['missed_sms'])}<small>Delivered</small></div></div></div></section>
<section class="sec visit"><div class="w split"><div><p class="kick">Find us</p><p class="addr d">{e((d.get('address') or '').replace(', UK', ''))}</p>
<div class="row"><a class="pill" href="{e(d.get('maps') or '#')}">Get directions</a><a class="pill line" href="tel:{tel}">Call {e(ph)}</a></div></div>
<div><p class="kick">Opening hours</p><div class="hours" id="hours">{hours_html}</div></div></div></section>
<footer><div class="w"><span class="d" style="font-size:24px">{e(c['name'])}</span><a class="tel d" href="tel:{tel}">{e(ph)}</a>
<small>Photos and reviews from {e(c['name'])}'s Google listing, used here only to show this idea.</small></div></footer>
<div class="dock" id="dock"><a class="pill" href="tel:{tel}">Call</a><a class="pill ghost" href="#text">Text me back</a></div>
<script>
new IntersectionObserver(([x])=>document.getElementById('dock').classList.toggle('on',!x.isIntersecting)).observe(document.querySelector('.hero'));
(function(){{var H={json.dumps(hours)},n=new Date(),i=(n.getDay()+6)%7,row=document.querySelector('#hours [data-d="'+i+'"]');if(row)row.classList.add('today');
var t=H[i]||'',m=t.match(/(\\d+):(\\d+)\\s*([ap])m\\s*.\\s*(\\d+):(\\d+)\\s*([ap])m/i),o=document.getElementById('open');
if(!m){{if(/closed/i.test(t)){{o.classList.add('shut');o.lastChild.textContent='Closed today'}}return}}
function mins(h,mm,ap){{h=+h%12+(ap.toLowerCase()=='p'?12:0);return h*60+ +mm}}var now=n.getHours()*60+n.getMinutes(),a=mins(m[1],m[2],m[3]),b=mins(m[4],m[5],m[6]);
if(now>=a&&now<b)o.lastChild.textContent='Open now until '+m[4]+':'+m[5]+m[6]+'m';else{{o.classList.add('shut');o.lastChild.textContent=now<a?'Opens today at '+m[1]+':'+m[2]+m[3]+'m':'Closed now'}}}})();
</script></body></html>"""
    open(f"{out}/index.html", "w").write(page)

if __name__ == "__main__":
    build(sys.argv[1], sys.argv[2], json.load(open(sys.argv[3])))
    print("built", sys.argv[1])

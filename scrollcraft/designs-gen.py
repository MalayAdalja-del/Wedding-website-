import json, html, os
SITE='https://kankotri-studio-nine.vercel.app'
ROOT='/home/claude/wedding-website-/site'
WA='917567551119'
E=html.escape
D=[
 dict(k='maroon',name='Maroon and Gold',img='cards/photos/plate-maroon.jpg',card='cards/designs/maroon/01.jpg',style='North Indian, Ganesh, maroon and gold',
  lede='A lamp-lit haveli courtyard and a gatefold kankotri tied with a red and gold kalava thread.',
  open='The guest unties a red and gold thread and the gatefold kankotri opens like a real card.',
  cel='Every celebration hangs from the thread as a tag that ties itself as you scroll.',
  date='A mehendi draws itself on a hand, with the couple\'s initials and the wedding date hidden in the pattern.',
  extra=['A families section in gold palace frames joined by a swinging marigold toran','Printed 5-page kankotri suite in the same artwork'],
  kw='maroon and gold wedding invitation, Ganesh wedding card, North Indian kankotri'),
 dict(k='maharaja',name='Royal Maharaja',img='cards/photos/plate-maharaja.jpg',card='cards/maharaja/03.jpg',style='Rajasthani palace, purple, ruby and gold',
  lede='A palace wedding: velvet curtains, a royal scroll and a wax seal.',
  open='The guest pulls a gold tassel and velvet curtains sweep apart on a palace courtyard.',
  cel='Each celebration is a palace window that lights up as it comes into view.',
  date='The guest taps a wax seal with the couple\'s initials; it cracks open to reveal the date and a live countdown.',
  extra=['A royal farmaan scroll that unrolls with the invitation as you scroll','Printed 8-card suite in Mewar miniature style'],suite=dict(box='cards/suite/maharaja/box.jpg',cards=['cards/royal/01.jpg','cards/royal/02.jpg','cards/royal/06.jpg'],line='Our Royal box concept: purple velvet with a laser-cut gold jharokha lid, ruby and kundan details and a gold tassel. Message us to price it for your wedding.'),
  kw='royal wedding invitation, Rajasthani wedding card, palace wedding e-invite, Udaipur destination wedding invitation'),
 dict(k='pichwai',name='Pichwai',img='invite/mehendi.webp',card='invite/ganesh.webp',style='Nathdwara Pichwai painting, indigo, lotus pink and gold leaf',
  lede='Hand-painted Pichwai art from Nathdwara: lotus ponds, sacred cows and gold leaf.',
  open='A kraft envelope tied with jute twine opens in 3D and the invitation card rises out.',
  cel='Every celebration is a painted panel that turns over to show its details.',
  date='The guest scratches away gold leaf with a finger to find the wedding date.',
  extra=['A polaroid love story the couple can fill with their own moments','Printed 10-card suite: cover, invocation, blessing, invitation and every function'],
  kw='Pichwai wedding invitation, Shrinathji wedding card, Pushtimarg wedding invite, Gujarati kankotri'),
 dict(k='vrindavan',name='Vrindavan Dusk',img='vrindavan/cover.webp',card='vrindavan/flute.webp',style='Radha Krishna, lavender, indigo and gold',
  lede='A Radha Krishna love story on a moonlit lake.',
  open='A lotus bud on dark water unfolds ring by ring when the guest taps it.',
  cel='Each celebration floats across the lake as a lotus diya.',
  date='A moon rises over a live countdown in days, hours, minutes and seconds.',
  extra=['Fireflies that drift toward the guest\'s finger','A love-story chapter by the water'],
  kw='Radha Krishna wedding invitation, Krishna theme wedding card, lavender wedding e-invite'),
 dict(k='south',name='South Indian Temple',img='cards/photos/plate-south.jpg',card='cards/designs/south/01.jpg',style='Temple wedding, Kanjivaram red, gold and jasmine',
  lede='Carved temple doors, a kolam and brass lamps for every muhurtham.',
  open='The guest rings a brass bell and carved temple doors swing open onto a lamp-lit hall.',
  cel='A brass kuthuvilakku lamp lights for each celebration as you scroll.',
  date='The guest tears pages off a wall calendar to reach the wedding date, with a live countdown.',
  extra=['A kolam that draws itself as one continuous line around the dots'],
  kw='South Indian wedding invitation, Tamil wedding invitation, Telugu wedding e-invite, temple wedding card'),
 dict(k='goa',name='Saath Samundar',img='cards/goa/bg01.jpg',card='cards/goa/bg09.jpg',style='Beach and destination wedding, teal, coral and sand',
  lede='A barefoot beach wedding by the sea.',
  open='A message in a bottle bobs on the waves; tap the cork and the letter unrolls into the invitation.',
  cel='Every celebration is a boarding pass the guest can check in to.',
  date='A sunset sinks into the sea as you scroll, counting down the sunsets to the wedding.',
  extra=['Friendly know-before-you-go notes for guests','Printed 8-card watercolour suite with a travel and stay card'],
  kw='Goa wedding invitation, beach wedding e-invite, destination wedding invitation website'),
 dict(k='minimal',name='Ivory and Sage',img='cards/minimal/bg01.jpg',card='cards/minimal/bg09.jpg',style='Modern editorial, ivory, sage and olive',
  lede='Quiet, modern and editorial, like a fashion house wedding.',
  open='A letterpress card slides out of a linen sleeve when the guest pulls the sage ribbon.',
  cel='An editorial itinerary of every celebration, with photos that follow the cursor on a computer.',
  date='Oversized date numbers roll into place like an odometer.',
  extra=['A monogram and an olive sprig that draw themselves'],
  kw='minimal wedding invitation, modern wedding website, elegant e-invite'),
 dict(k='pinkgold',name='Gulabi Mahal',img='cards/photos/plate-pinkgold.jpg',card='cards/designs/pinkgold/01.jpg',style='Light luxury, rose, ivory and gold',
  lede='Ivory palace doors open onto a rose pavilion.',
  open='Ivory doors with mirror-work swing open in 3D onto a moving rose palace scene.',
  cel='The programme shows every celebration with its photo, time, venue and dress code.',
  date='The guest scratches a rose-gold card to reveal the date, above a live countdown.',
  extra=['A photo slideshow of the couple'],
  kw='luxury wedding invitation, pink and gold wedding card, palace door wedding e-invite'),
 dict(k='kagaz',name='Kagaz Mahal',img='cards/kagaz/diorama.jpg',card='cards/kagaz/diorama.jpg',style='Papercraft royal wedding, maroon, ivory and gold',
  lede='A royal wedding built entirely from folded paper.',
  open='A cloth-bound pop-up book opens and the paper palace springs up from the page.',
  cel='Each celebration is a folded paper card that unfolds as the guest scrolls.',
  date='As the guest scrolls, the camera flies through the paper palace into the mandap, revealing the invitation and the date along the way.',
  extra=['A paper diorama with a palace, the mandap, elephants and a baraat'],
  kw='papercraft wedding invitation, origami wedding invite, 3D wedding invitation, royal Indian wedding e-invite'),
 dict(k='vintage',name='Vintage Garden',img='cards/photos/plate-vintage.jpg',card='cards/designs/vintage/01.jpg',style='Garden at dawn, sage, cream and dusty rose',
  lede='A misty garden, polaroids on a line and postage stamps.',
  open='The guest wipes the mist off a greenhouse window with a finger, and the window swings open.',
  cel='Each celebration is a postage stamp that gets a postmark with its date.',
  date='A rubber stamp thumps the wedding date onto an old letter.',
  extra=['Polaroids pegged on a twine line that sway as you scroll'],
  kw='vintage wedding invitation, garden wedding e-invite, floral wedding website'),
]
ALL=['A personal link for every family, with their name on the cover','Replies on WhatsApp plus a private guest inbox with totals, food preferences and a spreadsheet download','Food choice on every reply: Veg, Jain, Non-veg or your own','Dress codes, directions and add-to-calendar for each celebration','Wording in English, हिंदी or ગુજરાતી','Works on any phone, no app needed']
CSS='''*{box-sizing:border-box;margin:0;padding:0}body{font:300 18px/1.6 Spectral,Georgia,serif;color:#2e1410;background:#f5e9d4}a{color:#a5122c}
.top{display:flex;align-items:center;gap:14px;padding:14px max(18px,5vw);background:#2a0710;color:#fbf2e2}.top a{color:#fbf2e2;text-decoration:none}.top .lg{font:400 26px/1 "Pinyon Script",cursive;color:#ecbd5e;margin-right:auto}
.hero{position:relative;min-height:62svh;display:flex;align-items:flex-end;background:#2a0710 center/cover no-repeat;color:#fbf2e2}.hero::before{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(20,4,8,.15),rgba(20,4,8,.85))}
.hero div{position:relative;padding:40px max(22px,6vw);max-width:820px}.hero h1{font:300 clamp(40px,10vw,76px)/1.02 Spectral,Georgia,serif;letter-spacing:-.02em}.hero p{font-size:19px;margin-top:10px;color:rgba(251,242,226,.85)}
main{max-width:860px;margin:0 auto;padding:34px max(22px,5vw) 60px}h2{font:400 30px/1.2 Spectral,Georgia,serif;margin:38px 0 12px}h3{font:400 21px/1.3 Spectral,Georgia,serif;color:#a5122c;margin-top:18px}
ul{padding-left:20px}li{margin:6px 0}.row{display:flex;flex-wrap:wrap;gap:12px;margin-top:22px}.b{display:inline-block;padding:13px 20px;background:#25d366;color:#0b2b16;text-decoration:none;border-radius:30px;font:500 16px Lato,sans-serif}.b.o{background:transparent;color:#a5122c;box-shadow:inset 0 0 0 1px #a5122c}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:18px;margin-top:18px}.grid a{display:block;color:inherit;text-decoration:none;background:#fbf2e2;border:1px solid rgba(46,20,16,.12)}.grid img{width:100%;aspect-ratio:4/5;object-fit:cover;display:block}.grid span{display:block;padding:12px 14px 2px;font:400 21px Spectral,Georgia,serif}.grid small{display:block;padding:0 14px 14px;color:#7b5a48;font-size:15px}
.card{float:right;width:min(42%,260px);margin:4px 0 14px 22px;box-shadow:0 20px 40px -20px rgba(0,0,0,.5)}footer{background:#2a0710;color:rgba(251,242,226,.75);padding:28px max(22px,5vw);font-size:15px}footer a{color:#ecbd5e}
@media(max-width:560px){.card{float:none;width:70%;margin:0 0 18px}}
.unbox{background:radial-gradient(80% 60% at 50% 40%,#3d0f2e,#14040f);color:#fbf2e2}
.unbox [data-sc-stage]{height:100svh;overflow:hidden;display:grid;place-items:center;perspective:1400px}
.ub-copy{position:absolute;top:6svh;left:0;right:0;text-align:center;padding:0 22px;z-index:5}.ub-copy h2{font:400 clamp(44px,12vw,72px)/1 "Pinyon Script",cursive;color:#ecbd5e;margin:0}.ub-copy p{max-width:520px;margin:10px auto 0;font-size:16px;color:rgba(251,242,226,.78)}
.ub-scene{position:relative;width:min(72vw,400px);aspect-ratio:4/5;margin-top:22svh;perspective:1400px}
.ub-box{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:6px;box-shadow:0 40px 80px -30px #000;z-index:3;transform-origin:50% 100%;transform:translateY(calc(var(--sc-p,0)*14%)) rotateX(calc(min(var(--sc-p,0)*2,1)*38deg)) scale(calc(1 - var(--sc-p,0)*.12))}
.ub-c{position:absolute;left:22%;top:8%;width:56%;aspect-ratio:377/528;object-fit:cover;border-radius:3px;box-shadow:0 26px 50px -20px #000;z-index:2;--k:clamp(0,(var(--sc-p,0) - .28)*1.8,1);transform:translateX(calc(var(--k)*var(--x))) translateY(calc(var(--k)*-46%)) rotate(calc(var(--k)*var(--r))) scale(calc(.82 + var(--k)*.22));opacity:min(1,calc(var(--k)*3))}
.ub-c.c2{z-index:2;--x:0%;--r:0deg}.ub-c.c1{z-index:1;--x:-58%;--r:-12deg}.ub-c.c3{z-index:1;--x:58%;--r:12deg}
.ub-glow{position:absolute;left:50%;top:40%;width:120%;aspect-ratio:1;transform:translate(-50%,-50%);background:radial-gradient(circle,rgba(236,189,94,.35),transparent 60%);opacity:calc(var(--sc-p,0)*1.4);z-index:1;pointer-events:none}
@media (prefers-reduced-motion:reduce){.ub-box{transform:none}.ub-c{--k:1}}'''
FONTS='<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Spectral:ital,wght@0,300;0,400;1,300&family=Pinyon+Script&family=Lato:wght@500&display=swap" rel="stylesheet">'
def wa(t): return f'https://wa.me/{WA}?text='+__import__('urllib.parse').parse.quote(t)
def head(title,desc,path,img,ld):
  return f'''<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{E(title)}</title>
<meta name="description" content="{E(desc)}"><link rel="canonical" href="{SITE}{path}"><meta name="theme-color" content="#2a0710">
<meta property="og:type" content="website"><meta property="og:site_name" content="Kankotri Studio"><meta property="og:title" content="{E(title)}"><meta property="og:description" content="{E(desc)}"><meta property="og:url" content="{SITE}{path}"><meta property="og:image" content="{SITE}/{img}">
<meta name="twitter:card" content="summary_large_image">{FONTS}<style>{CSS}</style><script type="application/ld+json">{json.dumps(ld,ensure_ascii=False)}</script></head><body>
<header class="top"><a class="lg" href="/">kankotri studio</a><a href="/designs/">designs</a><a href="{wa("Hi Kankotri Studio, I'd like to plan our wedding invitation.")}" rel="noopener">WhatsApp</a></header>'''
FOOT=f'<footer>Kankotri Studio, Ahmedabad, India. Digital wedding invitations, wedding websites and printed kankotri suites for couples in India and around the world. <a href="/">Home</a> · <a href="/designs/">All designs</a> · <a href="{wa("Hi Kankotri Studio")}">WhatsApp</a></footer></body></html>'
os.makedirs(f'{ROOT}/designs',exist_ok=True)
for d in D:
  path=f'/designs/{d["k"]}/'
  title=f'{d["name"]} digital wedding invitation and kankotri | Kankotri Studio'
  desc=f'{d["name"]}: an animated wedding invitation website. {d["open"]} Guest names, WhatsApp RSVP, guest inbox and food choice. Order on WhatsApp.'[:300]
  demo=f'/kk/?d={d["k"]}&to=Your%20Family'
  ld={"@context":"https://schema.org","@graph":[
    {"@type":"Service","name":f'{d["name"]} digital wedding invitation',"serviceType":"Digital wedding invitation and wedding website","description":d['lede'],"image":f'{SITE}/{d["img"]}',"provider":{"@type":"Organization","name":"Kankotri Studio","url":SITE},"areaServed":"Worldwide","url":SITE+path},
    {"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":SITE+'/'},{"@type":"ListItem","position":2,"name":"Designs","item":SITE+'/designs/'},{"@type":"ListItem","position":3,"name":d['name'],"item":SITE+path}]}]}
  others=[o for o in D if o['k']!=d['k']][:3]
  su=d.get('suite')
  ub=(f'''<section class="unbox" data-sc-act="pin" data-sc-span="2.4" aria-label="The printed suite"><div data-sc-stage><div class="ub-copy"><h2>the printed suite</h2><p>{E(su['line'])}</p></div><div class="ub-scene"><i class="ub-glow"></i>'''+''.join(f'<img class="ub-c c{i+1}" src="/{c}" alt="A card from the printed suite" loading="lazy">' for i,c in enumerate(su['cards']))+f'''<img class="ub-box" src="/{su['box']}" alt="Purple velvet invitation box with a laser-cut gold lid"></div></div></section>''') if su else ''
  body=f'''<section class="hero" style="background-image:url('/{d["img"]}')"><div><h1>{E(d["name"])}</h1><p>{E(d["lede"])}</p></div></section>{ub}
<main><img class="card" src="/{d["card"]}" alt="The {E(d["name"])} kankotri design" loading="lazy">
<p><b>Style:</b> {E(d["style"])}.</p>
<div class="row"><a class="b" href="{wa(f"Hi Kankotri Studio, I'd like the {d['name']} design for our wedding.")}" rel="noopener">Order this design on WhatsApp</a><a class="b o" href="{demo}">See it live</a></div>
<h2>what your guests experience</h2><h3>the opening</h3><p>{E(d["open"])}</p><h3>the celebrations</h3><p>{E(d["cel"])}</p><h3>the date</h3><p>{E(d["date"])}</p>
{''.join(f"<h3>also</h3><ul>{''.join(f'<li>{E(x)}</li>' for x in d['extra'])}</ul>" for _ in [0])}
<h2>included in every design</h2><ul>{''.join(f'<li>{E(x)}</li>' for x in ALL)}</ul>
<h2>for every occasion</h2><p>Weddings first, and the same design works for engagements, ring ceremonies and anniversaries. Message us for birthdays, baby showers and housewarmings.</p>
<h2>how ordering works</h2><ol><li>Choose this design.</li><li>Send your names, dates and venues on WhatsApp.</li><li>Approve a private preview of every page.</li><li>Share one link with every family.</li></ol>
<div class="row"><a class="b" href="{wa(f"Hi Kankotri Studio, I'd like the {d['name']} design for our wedding.")}" rel="noopener">Order on WhatsApp</a></div>
<h2>more designs</h2><div class="grid">{''.join(f'<a href="/designs/{o["k"]}/"><img src="/{o["img"]}" alt="" loading="lazy"><span>{E(o["name"])}</span><small>{E(o["lede"])}</small></a>' for o in others)}</div>
<p style="margin-top:20px"><a href="/designs/">See all 10 designs</a></p></main>'''
  os.makedirs(f'{ROOT}{path}',exist_ok=True)
  sc='<link rel="stylesheet" href="/kk/scrollcraft.css"><script src="/kk/scrollcraft.js"></script><script>window.ScrollCraft&&ScrollCraft.mount(document.body)</script>' if su else ''
  open(f'{ROOT}{path}index.html','w').write(head(title,desc,path,d['img'],ld)+body+FOOT.replace('</body>',sc+'</body>'))
# designs index
ld={"@context":"https://schema.org","@type":"ItemList","name":"Kankotri Studio wedding invitation designs","itemListElement":[{"@type":"ListItem","position":i+1,"url":f'{SITE}/designs/{d["k"]}/',"name":d['name']} for i,d in enumerate(D)]}
body=f'''<section class="hero" style="background-image:url('/cards/photos/plate-maroon.jpg')"><div><h1>wedding invitation designs</h1><p>Ten animated wedding invitation websites, each with its own opening, celebrations and date reveal, and a printed kankotri to match.</p></div></section>
<main><p>Every design includes a personal link for each family, RSVP on WhatsApp, a private guest inbox and food choice. Tap a design for everything it includes, or open its live demo.</p>
<div class="grid">{''.join(f'<a href="/designs/{d["k"]}/"><img src="/{d["img"]}" alt="The {E(d["name"])} wedding invitation" loading="lazy"><span>{E(d["name"])}</span><small>{E(d["lede"])}</small></a>' for d in D)}</div></main>'''
open(f'{ROOT}/designs/index.html','w').write(head('Wedding invitation designs: digital kankotri and wedding websites | Kankotri Studio','Ten animated digital wedding invitation and wedding website designs: Maroon and Gold, Royal Maharaja, Pichwai, Vrindavan Dusk, South Indian Temple, Goa beach, Ivory and Sage, Gulabi Mahal, Kagaz Mahal and Vintage Garden.','/designs/','cards/photos/plate-maroon.jpg',ld)+body+FOOT)
# sitemap and robots
urls=['/','/designs/']+[f'/designs/{d["k"]}/' for d in D]
open(f'{ROOT}/sitemap.xml','w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join(f'<url><loc>{SITE}{u}</loc><lastmod>2026-12-13</lastmod></url>\n' for u in urls)+'</urlset>\n')
open(f'{ROOT}/robots.txt','w').write(f'User-agent: *\nAllow: /\nDisallow: /inbox/\nDisallow: /api/\nDisallow: /*c=\n\nSitemap: {SITE}/sitemap.xml\n')
print('ok',len(urls))

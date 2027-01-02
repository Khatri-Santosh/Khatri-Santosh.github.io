# Build the GitHub Pages app from src.html + state.json
import json,re,os,shutil
import pathlib
OUT=str(pathlib.Path(__file__).resolve().parent.parent/'freedom-fighters')+'/'
U="https://khatri-santosh.github.io/freedom-fighters/"
S=json.load(open('state.json'));S['url']=U
S['lock']=json.load(open('qualifiers.enc.json'))  # encrypted qualifier data (PIN-protected)
import base64
os.makedirs(OUT+'f',exist_ok=True)
for f in S['flyers']:
    if f['img'].startswith('data:image/jpeg;base64,'):
        open(OUT+'f/'+f['id']+'.jpg','wb').write(base64.b64decode(f['img'].split(',',1)[1]))
        f['img']='f/'+f['id']+'.jpg'
h=open('src.html').read().replace('__STATE__',json.dumps(S).replace('<','\\u003c'))
h=h.replace("f.img.startsWith('data:image/')","/^(data:image\\/|f\\/[\\w-]+\\.jpg$)/.test(f.img)")
h=h.replace("String(f.img).startsWith('data:image/')","/^(data:image\\/|f\\/[\\w-]+\\.jpg$)/.test(String(f.img))")
h=h.replace("location.href.split('#')[0]","(S.url||location.href.split('#')[0])")
head=f'''<meta name="description" content="Flyers, calendar, Zoom link and upcoming events for Team #SJKC1000">
<meta property="og:type" content="website">
<meta property="og:title" content="Freedom Fighters Upcoming Events">
<meta property="og:description" content="Tap to see flyers, the calendar, the EW Zoom link and all upcoming events.">
<meta property="og:url" content="{U}">
<meta property="og:site_name" content="Freedom Fighters #SJKC1000">
<meta property="og:image" content="{U}share.jpg">
<meta property="og:image:secure_url" content="{U}share.jpg">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="400"><meta property="og:image:height" content="400">
<meta name="twitter:card" content="summary">
<link rel="manifest" href="manifest.webmanifest">
<meta name="theme-color" content="#0a1330">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="FF Events">
<link rel="apple-touch-icon" href="icon-180.png">
<link rel="icon" type="image/png" href="icon-192.png">
'''
h=h.replace('<link rel="artifact-thumbnail" href="thumb.png">\n',head,1)
h=h.replace('width=device-width,initial-scale=1">','width=device-width,initial-scale=1,viewport-fit=cover">',1)
a="$('edit').onclick=()=>{edit=!edit;render()};"
assert h.count(a)==1
h=h.replace(a,a+"if(!(window.claude&&window.claude.use))$('edit').classList.add('hide');")
os.makedirs(OUT,exist_ok=True)
open(OUT+'index.html','w').write(h)
for f in ['thumb.png','share.png','share.jpg','icon-180.png','icon-192.png','icon-512.png','manifest.webmanifest','sw.js']:
    shutil.copy(f,OUT+f)
s=re.search(r'<script id="app">(.*?)</script>',h,re.S).group(1);open('/tmp/app.js','w').write(s)
shutil.copytree(str(pathlib.Path(__file__).resolve().parent/'media'),OUT+'v',dirs_exist_ok=True)
import ics;ics.build(json.load(open('state.json')),OUT+'cal/',U)
print('built',len(h)//1024,'KB')

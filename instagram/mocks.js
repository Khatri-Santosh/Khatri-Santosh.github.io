/* Mock-up engine for @san_iota Story / Reel / carousel ideas.
   Everything is drawn as SVG on a 360-wide canvas: 640 tall for 9:16 (Stories, Reels), 450 tall for 4:5 (carousels, photos). */
(function(){
const X=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let gid=0;
const G={ /* backgrounds: [top, bottom] */
 cafe:['#e8d5c0','#9a6b45'], night:['#1d1530','#5a2e4a'], warm:['#f6c177','#e1306c'], dusk:['#2a1238','#f77737'],
 sky:['#bfe3f0','#7cc3d6'], wood:['#c8a27c','#9a7550'], dark:['#2b2b33','#14141a'], cream:['#fbf3e6','#ead9bf'],
 green:['#e3f1d6','#88b86c'], gym:['#3a3f47','#1c1f24'], kitchen:['#f1ece4','#cdbfa9'], blue:['#dfe9f5','#9fb8d6'],
 plum:['#4b1f5e','#2a1238'], sunset:['#fbd38d','#f08a5d'], grey:['#d9dde2','#a3abb5']
};
const bg=(k,H)=>{const [a,b]=G[k]||G.cream;const id='bg'+(++gid);return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="360" height="${H}" fill="url(#${id})"/>`};

/* ---- props: each returns an SVG group; (x,y) is the prop's centre, s its scale ---- */
const P={
 person:(x,y,s=1,c='#1b1020',pose='stand')=>{const arms={stand:'M-12 -38 L-22 -12 M12 -38 L22 -12',up:'M-10 -40 L-26 -70 M10 -40 L26 -70',open:'M-10 -40 L-40 -50 M10 -40 L40 -50',wave:'M-12 -38 L-22 -12 M10 -40 L30 -72',lift:'M-10 -42 L-30 -60 M10 -42 L30 -60'}[pose]||'';
   return `<g transform="translate(${x} ${y}) scale(${s})" stroke="${c}" stroke-width="7" stroke-linecap="round" fill="${c}"><circle cx="0" cy="-62" r="11" stroke="none"/><path d="M0 -50 L0 -14 M0 -14 L-10 18 M0 -14 L10 18 ${arms}"/></g>`},
 couple:(x,y,s=1)=>P.person(x-18*s,y,s,'#1b1020','stand')+P.person(x+18*s,y,s*.92,'#e1306c','stand')+`<circle cx="${x}" cy="${y-80*s}" r="${7*s}" fill="#e1306c"/>`,
 group:(x,y,n=5,s=.8)=>Array.from({length:n},(_,i)=>P.person(x+(i-(n-1)/2)*34*s,y+(i%2)*5,s,['#e1306c','#1b1020','#f77737','#2a1238','#1f7a4d','#833ab4','#3b6fa0'][i%7],i===Math.floor(n/2)?'up':'stand')).join(''),
 cup:(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-40 -50 H40 L32 40 Q30 52 18 52 H-18 Q-30 52 -32 40Z" fill="#f4efe8"/><rect x="-44" y="-58" width="88" height="12" rx="5" fill="#2b1d14"/><rect x="-36" y="-18" width="72" height="26" fill="#c79a6b"/></g>`,
 plate:(x,y,s=1,food='momo')=>{const f={
   momo:[0,1,2,3,4,5].map(i=>{const a=i*1.05;return `<path transform="translate(${Math.cos(a)*34} ${Math.sin(a)*34})" d="M-16 6 Q0 -22 16 6 Q0 14 -16 6Z" fill="#f6ead6" stroke="#d9c4a2" stroke-width="2"/>`}).join('')+`<circle r="12" fill="#d9481c"/>`,
   burger:`<ellipse cy="-14" rx="44" ry="22" fill="#d99a4e"/><rect x="-46" y="-6" width="92" height="10" fill="#5bae4a"/><rect x="-44" y="4" width="88" height="14" rx="6" fill="#5b3420"/><rect x="-46" y="16" width="92" height="7" fill="#f2c230"/><ellipse cy="28" rx="44" ry="10" fill="#d99a4e"/>`,
   noodles:`<circle r="48" fill="#f1d9a0"/>`+[0,1,2,3,4].map(i=>`<path d="M${-36+i*8} -20 Q${-10+i*6} ${10-i*4} ${30-i*4} -14" stroke="#e8b85c" stroke-width="5" fill="none"/>`).join('')+`<circle cx="18" cy="16" r="9" fill="#e8684a"/><circle cx="-20" cy="18" r="7" fill="#5bae4a"/>`,
   dal:`<circle cx="-22" cy="-6" r="28" fill="#f7f3ea"/><circle cx="24" cy="-14" r="20" fill="#e8b03a"/><circle cx="22" cy="24" r="16" fill="#5bae4a"/><circle cx="-14" cy="30" r="14" fill="#c4442a"/>`,
   salad:[...Array(9)].map((_,i)=>`<circle cx="${Math.cos(i*0.7)*(10+i*3)}" cy="${Math.sin(i*0.7)*(10+i*3)}" r="${9+(i%3)*3}" fill="${['#5bae4a','#e8684a','#f2c230','#7fc76a'][i%4]}"/>`).join('')
  }[food]||'';return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="8" rx="80" ry="78" fill="#000" opacity=".12"/><circle r="78" fill="#fff"/><circle r="62" fill="#f6f2ec"/>${f}</g>`},
 table:(y,H,c='#8a5a3a')=>`<rect y="${y}" width="360" height="${H-y}" fill="${c}"/>`,
 laptop:(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-90" y="-62" width="180" height="116" rx="8" fill="#2c2c2e"/><rect x="-80" y="-52" width="160" height="96" rx="4" fill="#3b4b66"/><rect x="-66" y="-36" width="70" height="8" rx="4" fill="#7fb0e8"/><rect x="-66" y="-20" width="110" height="6" rx="3" fill="#5a6d8e"/><rect x="-66" y="-8" width="90" height="6" rx="3" fill="#5a6d8e"/><rect x="-104" y="54" width="208" height="14" rx="6" fill="#9a9a9a"/></g>`,
 chart:(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-70" y="-50" width="140" height="100" rx="10" fill="#fff"/>${[20,36,28,52,70].map((h,i)=>`<rect x="${-56+i*24}" y="${38-h}" width="16" height="${h}" rx="3" fill="${i===4?'#e1306c':'#c9b8d6'}"/>`).join('')}</g>`,
 phone:(x,y,s=1,c='#7ec8e3')=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-46" y="-90" width="92" height="180" rx="16" fill="#1b1020"/><rect x="-40" y="-80" width="80" height="160" rx="10" fill="${c}"/></g>`,
 notebook:(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-60" y="-80" width="120" height="160" rx="6" fill="#fffaf0"/><rect x="-60" y="-80" width="14" height="160" fill="#e1306c"/>${[0,1,2,3,4,5].map(i=>`<line x1="-36" y1="${-54+i*22}" x2="${44-(i%3)*14}" y2="${-54+i*22}" stroke="#cfc6b8" stroke-width="3"/>`).join('')}<path d="M-36 -58 l6 6 l12 -12" stroke="#1f7a4d" stroke-width="4" fill="none"/></g>`,
 calendar:(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-80" y="-70" width="160" height="140" rx="12" fill="#fff"/><rect x="-80" y="-70" width="160" height="34" rx="12" fill="#e1306c"/>${[...Array(15)].map((_,i)=>`<rect x="${-66+(i%5)*28}" y="${-24+Math.floor(i/5)*28}" width="20" height="20" rx="4" fill="${[2,6,9,13].includes(i)?'#833ab4':'#f3eef5'}"/>`).join('')}</g>`,
 dumbbell:(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-60" y="-6" width="120" height="12" rx="6" fill="#9aa3ad"/><rect x="-78" y="-30" width="22" height="60" rx="6" fill="#2b2f35"/><rect x="56" y="-30" width="22" height="60" rx="6" fill="#2b2f35"/><rect x="-92" y="-22" width="14" height="44" rx="5" fill="#2b2f35"/><rect x="78" y="-22" width="14" height="44" rx="5" fill="#2b2f35"/></g>`,
 sun:(x,y,r=40,c='#ffe3a3')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`,
 sea:(y,H,c='#2c6f8f')=>`<rect y="${y}" width="360" height="${H-y}" fill="${c}"/>`,
 skyline:(y,c='#2a1238')=>`<path d="M0 ${y} V${y-40} H30 V${y-70} H60 V${y-30} H90 V${y-90} H110 V${y-60} H140 V${y-20} L170 ${y-20} Q190 ${y-70} 205 ${y-20} Q222 ${y-80} 238 ${y-20} Q252 ${y-60} 266 ${y-20} H290 V${y-50} H320 V${y-80} H360 V${y} Z" fill="${c}"/>`,
 harbour:(y,H)=>`<rect y="${y}" width="360" height="${H-y}" fill="#2b6f8f"/><path d="M10 ${y+20} q30 -8 60 0 t60 0 t60 0 t60 0 t60 0 t60 0" stroke="#ffd59e" stroke-width="2" fill="none" opacity=".6"/>`,
 mountains:(y,c='#3f7a3a',c2='#2e5d2b')=>`<path d="M0 ${y} L70 ${y-110} L140 ${y-30} L220 ${y-140} L300 ${y-50} L360 ${y-90} V${y+400} H0Z" fill="${c}"/><path d="M0 ${y+40} Q180 ${y-10} 360 ${y+40} V${y+400} H0Z" fill="${c2}"/>`,
 road:(y,H)=>`<path d="M140 ${y} L220 ${y} L330 ${H} L30 ${H}Z" fill="#555"/><path d="M180 ${y+10} V${H}" stroke="#f2c230" stroke-width="6" stroke-dasharray="22 18"/>`,
 car:(x,y,s=1,c='#e8684a')=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-80 0 Q-76 -34 -40 -38 L30 -38 Q60 -36 74 -10 L84 0 V20 H-84 V0Z" fill="${c}"/><rect x="-36" y="-32" width="60" height="22" rx="4" fill="#bfe3f0"/><circle cx="-46" cy="22" r="16" fill="#111"/><circle cx="48" cy="22" r="16" fill="#111"/></g>`,
 plane:(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-90" y="-130" width="180" height="260" rx="90" fill="#e7e7ea"/><rect x="-70" y="-110" width="140" height="220" rx="70" fill="#9fd0e6"/><path d="M-70 40 Q0 10 70 40 V60 Q0 110 -70 60Z" fill="#fff" opacity=".9"/></g>`,
 pan:(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><circle r="70" fill="#2b2f35"/><circle r="58" fill="#3b4048"/><rect x="66" y="-10" width="90" height="20" rx="10" fill="#2b2f35"/>${[...Array(7)].map((_,i)=>`<circle cx="${Math.cos(i)*30}" cy="${Math.sin(i*1.3)*26}" r="10" fill="${['#e8b03a','#5bae4a','#c4442a'][i%3]}"/>`).join('')}<path d="M-20 -80 q-10 -20 0 -40 M10 -84 q10 -20 0 -40" stroke="#fff" stroke-width="5" fill="none" opacity=".6"/></g>`,
 diyo:(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30 0 Q0 30 30 0Z" fill="#c4672a"/><path d="M0 -4 C-10 -18 -4 -30 0 -40 C4 -30 10 -18 0 -4Z" fill="#fcaf45"/><path d="M0 -8 C-4 -16 -2 -24 0 -28 C2 -24 4 -16 0 -8Z" fill="#fff1c9"/></g>`,
 lights:(y)=>`<path d="M0 ${y} Q90 ${y+40} 180 ${y} T360 ${y}" stroke="#5a4630" stroke-width="2" fill="none"/>`+[...Array(9)].map((_,i)=>{const x=20+i*40;const yy=y+Math.sin(i/8*Math.PI*2)*-14+14;return `<circle cx="${x}" cy="${yy}" r="7" fill="${['#fcaf45','#e1306c','#7fc76a','#7ec8e3'][i%4]}"/>`}).join(''),
 book:(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-80 -50 Q-40 -64 0 -50 Q40 -64 80 -50 V50 Q40 36 0 50 Q-40 36 -80 50Z" fill="#fffaf0" stroke="#d9cbb3" stroke-width="3"/><line x1="0" y1="-50" x2="0" y2="50" stroke="#d9cbb3" stroke-width="3"/>${[0,1,2,3].map(i=>`<line x1="-66" y1="${-30+i*18}" x2="-14" y2="${-30+i*18}" stroke="#cfc6b8" stroke-width="3"/><line x1="14" y1="${-30+i*18}" x2="66" y2="${-30+i*18}" stroke="#cfc6b8" stroke-width="3"/>`).join('')}</g>`,
 alarm:(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><circle r="56" fill="#fff" stroke="#1b1020" stroke-width="8"/><path d="M0 0 V-34 M0 0 L22 14" stroke="#1b1020" stroke-width="7" stroke-linecap="round"/><circle cx="-44" cy="-50" r="14" fill="#1b1020"/><circle cx="44" cy="-50" r="14" fill="#1b1020"/></g>`,
 receipt:(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-70 -110 H70 V110 l-14 -10 l-14 10 l-14 -10 l-14 10 l-14 -10 l-14 10 l-14 -10 l-14 10 l-14 -10 l-14 10Z" fill="#fff"/>${['Flights','Hotel','Food','Tours','Total'].map((t,i)=>`<text x="-56" y="${-76+i*36}" font-size="15" font-family="Inter" font-weight="${i===4?800:500}" fill="#1c1424">${t}</text><text x="56" y="${-76+i*36}" font-size="15" font-family="Inter" font-weight="${i===4?800:500}" text-anchor="end" fill="#1c1424">$${['···','···','···','···','???'][i]}</text>`).join('')}<line x1="-56" y1="54" x2="56" y2="54" stroke="#ccc" stroke-dasharray="4 4"/></g>`,
 split:(H,a,b)=>`<rect width="180" height="${H}" fill="${a}"/><rect x="180" width="180" height="${H}" fill="${b}"/><rect x="178" width="4" height="${H}" fill="#fff"/>`,
 trophy:(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-40 -60 H40 V-20 Q40 20 0 26 Q-40 20 -40 -20Z" fill="#fcaf45"/><path d="M-40 -50 Q-70 -50 -64 -20 Q-58 0 -38 -6 M40 -50 Q70 -50 64 -20 Q58 0 38 -6" stroke="#fcaf45" stroke-width="8" fill="none"/><rect x="-8" y="24" width="16" height="24" fill="#d99a2b"/><rect x="-34" y="46" width="68" height="16" rx="4" fill="#5b3420"/></g>`,
 bubble:(x,y,s=1,t='?')=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-70" y="-44" width="140" height="88" rx="22" fill="#fff"/><path d="M-20 44 L-34 70 L4 44Z" fill="#fff"/><text y="16" text-anchor="middle" font-size="48" font-weight="800" font-family="Inter,system-ui,sans-serif" fill="#833ab4">${X(t)}</text></g>`,
 window:(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-100" y="-120" width="200" height="240" rx="10" fill="#bfe3f0" stroke="#fff" stroke-width="12"/><line x1="0" y1="-120" x2="0" y2="120" stroke="#fff" stroke-width="10"/><line x1="-100" y1="0" x2="100" y2="0" stroke="#fff" stroke-width="10"/></g>`,
 mat:(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-110" y="-26" width="220" height="52" rx="12" fill="#7fc76a"/></g>`
};

/* ---- Story / Reel overlays ---- */
const T={
 cap:(y,t,o={})=>{const sz=o.sz||24,c=o.c||'#fff',sh=o.shadow!==false;const lines=String(t).split('\n');return lines.map((l,i)=>`<text x="180" y="${y+i*(sz*1.2)}" text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-weight="800" font-size="${sz}" fill="${c}" ${sh&&c==='#fff'?'style="paint-order:stroke" stroke="rgba(0,0,0,.35)" stroke-width="4"':''}>${X(l)}</text>`).join('')},
 chip:(y,t,c='#e1306c',w)=>{w=w||Math.max(110,t.length*9+30);return `<g transform="translate(180 ${y})"><rect x="${-w/2}" y="-17" width="${w}" height="34" rx="10" fill="#fff"/><text y="6" text-anchor="middle" font-size="15" font-weight="700" font-family="Inter" fill="${c}">${X(t)}</text></g>`},
 poll:(y,q,a,b)=>`<g transform="translate(180 ${y})"><rect x="-130" y="-38" width="260" height="124" rx="18" fill="#fff"/><text y="-8" text-anchor="middle" font-size="15" font-weight="700" font-family="Inter" fill="#1c1424">${X(q)}</text><rect x="-116" y="16" width="110" height="54" rx="12" fill="#f3eef5"/><rect x="6" y="16" width="110" height="54" rx="12" fill="#f3eef5"/><text x="-61" y="49" text-anchor="middle" font-size="15" font-weight="700" font-family="Inter" fill="#833ab4">${X(a)}</text><text x="61" y="49" text-anchor="middle" font-size="15" font-weight="700" font-family="Inter" fill="#833ab4">${X(b)}</text></g>`,
 slider:(y,q,e='🔥')=>{const id='sl'+(++gid);return `<defs><linearGradient id="${id}"><stop stop-color="#f77737"/><stop offset="1" stop-color="#833ab4"/></linearGradient></defs><g transform="translate(180 ${y})"><rect x="-130" y="-40" width="260" height="86" rx="18" fill="#fff"/><text y="-12" text-anchor="middle" font-size="15" font-weight="700" font-family="Inter" fill="#1c1424">${X(q)}</text><rect x="-100" y="14" width="200" height="7" rx="3" fill="#ddd"/><rect x="-100" y="14" width="130" height="7" rx="3" fill="url(#${id})"/><text x="30" y="28" font-size="26" text-anchor="middle">${e}</text></g>`},
 quiz:(y,q,opts)=>`<g transform="translate(180 ${y})"><rect x="-130" y="-46" width="260" height="${64+opts.length*36}" rx="18" fill="#fff"/><text y="-16" text-anchor="middle" font-size="15" font-weight="700" font-family="Inter" fill="#1c1424">${X(q)}</text>${opts.map((o,i)=>`<rect x="-112" y="${2+i*36}" width="224" height="28" rx="14" fill="#f3eef5"/><text x="-98" y="${21+i*36}" font-size="13" font-weight="600" font-family="Inter" fill="#1c1424">${'ABCD'[i]}  ${X(o)}</text>`).join('')}</g>`,
 addyours:(y,q)=>`<g transform="translate(180 ${y})"><rect x="-130" y="-56" width="260" height="122" rx="20" fill="#fff"/><text y="-26" text-anchor="middle" font-size="12" font-weight="700" fill="#e1306c" font-family="Inter" letter-spacing="2">ADD YOURS</text><text y="4" text-anchor="middle" font-size="15" font-weight="700" font-family="Inter" fill="#1c1424">${X(q)}</text><rect x="-62" y="22" width="124" height="30" rx="15" fill="#f3eef5"/><text y="43" text-anchor="middle" font-size="13" font-weight="700" fill="#833ab4" font-family="Inter">Add yours →</text></g>`,
 question:(y,q)=>`<g transform="translate(180 ${y})"><rect x="-130" y="-50" width="260" height="110" rx="18" fill="#fff"/><rect x="-130" y="-50" width="260" height="50" rx="18" fill="#833ab4"/><rect x="-130" y="-20" width="260" height="20" fill="#833ab4"/><text y="-18" text-anchor="middle" font-size="15" font-weight="700" font-family="Inter" fill="#fff">${X(q)}</text><text y="36" text-anchor="middle" font-size="14" font-family="Inter" fill="#9a91a2">Type something…</text></g>`,
 music:(y,t)=>`<g transform="translate(180 ${y})"><rect x="-90" y="-16" width="180" height="32" rx="16" fill="#fff"/><text y="6" text-anchor="middle" font-size="13" font-weight="700" font-family="Inter" fill="#1c1424">♫ ${X(t)}</text></g>`,
 countdown:(y,t)=>`<g transform="translate(180 ${y})"><rect x="-120" y="-44" width="240" height="96" rx="18" fill="#fff"/><text y="-14" text-anchor="middle" font-size="14" font-weight="700" font-family="Inter" fill="#1c1424">${X(t)}</text><text y="30" text-anchor="middle" font-size="30" font-weight="800" font-family="Inter" fill="#e1306c">05 : 14 : 22</text></g>`,
 /* Santosh's Building Daily checklist layout */
 checklist:(y,items,line,label,words)=>`<g>${items.map((t,i)=>`<text x="28" y="${y+i*34}" font-size="19" font-weight="700" font-family="Inter" fill="#fff" style="paint-order:stroke" stroke="rgba(0,0,0,.35)" stroke-width="3">${X(t)} ✅</text>`).join('')}<text x="28" y="${y+items.length*34+24}" font-size="15" font-style="italic" font-family="Inter" fill="#fff" style="paint-order:stroke" stroke="rgba(0,0,0,.35)" stroke-width="3">${X(line)}</text><g transform="translate(206 ${y+items.length*34+70})"><rect x="0" y="0" width="5" height="96" fill="#f2be28"/>${words.map((w,i)=>`<text x="16" y="${26+i*32}" font-size="20" font-family="Inter" fill="#fff" style="paint-order:stroke" stroke="rgba(0,0,0,.35)" stroke-width="3">${X(w)}</text>`).join('')}<text x="-14" y="56" text-anchor="end" font-size="21" font-family="Inter" fill="#fff" style="paint-order:stroke" stroke="rgba(0,0,0,.35)" stroke-width="3">${X(label)}</text></g></g>`,
 carouselDots:(H,n=5)=>`<g transform="translate(180 ${H-16})">${[...Array(n)].map((_,i)=>`<circle cx="${(i-(n-1)/2)*12}" r="3.5" fill="${i?'rgba(255,255,255,.55)':'#fff'}"/>`).join('')}</g>`,
 reelUI:(H)=>`<g fill="#fff" opacity=".9" transform="translate(0 -60)"><path d="M330 ${H-170} a12 12 0 1 1 0.1 0Z" fill="none" stroke="#fff" stroke-width="3"/><text x="330" y="${H-140}" font-size="11" text-anchor="middle" font-family="Inter">♥</text><rect x="318" y="${H-120}" width="24" height="20" rx="5" fill="none" stroke="#fff" stroke-width="3"/><path d="M318 ${H-80} l24 -8 l-8 24 l-4 -10Z" fill="none" stroke="#fff" stroke-width="3"/></g>`
};

window.MOCK=function(spec){
  const H=spec.r==='45'?450:640; gid++;
  let s=bg(spec.bg||'cream',H);
  (spec.draw||[]).forEach(d=>{s+=typeof d==='function'?d(H):d});
  if(spec.r!=='45'&&spec.kind==='reel')s+=T.reelUI(H);
  if(spec.r==='45')s+=T.carouselDots(H,spec.dots||5);
  return `<svg viewBox="0 0 360 ${H}" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">${s}</svg>`;
};

/* Overlay-only SVG for real photos: a soft top/bottom shade for legibility, then the Story/Reel UI. */
window.MOCKO=function(spec){
  const H=spec.r==='45'?450:640; gid++; const id='sh'+gid;
  let s=`<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".45"/><stop offset=".28" stop-color="#000" stop-opacity="0"/><stop offset=".7" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></linearGradient></defs><rect width="360" height="${H}" fill="url(#${id})"/>`;
  (spec.o||[]).forEach(d=>{s+=typeof d==='function'?d(H):d});
  if(spec.r!=='45'&&spec.kind==='reel')s+=T.reelUI(H);
  if(spec.r==='45')s+=T.carouselDots(H,spec.dots||5);
  return `<svg class="ov" viewBox="0 0 360 ${H}" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">${s}</svg>`;
};
window.UNS=(id,r)=>`https://images.unsplash.com/${id}?w=540&h=${r==='45'?675:960}&fit=crop&auto=format&q=70`;
/* A photo card picture: real photo + overlay, with a drawn fallback if the photo can't load */
window.PHOTOPIC=function(spec){
  const fb=spec.fallback?window.MOCK({r:spec.r,bg:spec.fallback.bg,draw:spec.fallback.draw,kind:spec.kind}):'';
  return `<div class="phx">${fb?`<div class="fb">${fb}</div>`:''}<img loading="lazy" alt="${X(spec.alt||'')}" src="${UNS(spec.photo.id,spec.r)}" onerror="this.remove()">${window.MOCKO(spec)}</div>`;
};

window.MP=P; window.MT=T;
})();

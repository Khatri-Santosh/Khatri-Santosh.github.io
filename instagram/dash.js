/* Insight dashboard for @san_iota.
   FEED = real feed-post history pulled from Instagram (snapshot 15 Dec 2026; comments include Santosh's own replies).
   Story numbers come from the Story log: seeded entries + ones Santosh adds on his phone (saved in this browser). */
(function(){
const FEED_ASOF='15 Dec 2026';
const VIEWS={"p/DfS69x5E5IB": 1100, "reel/Ddql6dMz9Ss": 855, "p/DbK9-H_k9C-": 1152, "p/DaVLYadzoLy": 1891, "p/DZPh1nEE2iF": 1646};
/* Pinned posts Santosh boosted (seen in his grid; which captions they are is not confirmed yet) */
const BOOSTED_PINNED=[{slot:'Pinned #2',views:174000},{slot:'Pinned #3',views:119000}];
const GRID_OTHER=[{what:'Pinned #1 (photo, two people seated)',views:2418},{what:'Summit carousel',views:1731},{what:'"I Love You Forever" Reel',views:1224}];
const FEED=[["2026-11-03","Carousel","Smile is free, confidence is earned.",6,"p/DfS69x5E5IB"],["2026-09-24","Reel","Life when I'm offline 🌅",2,"reel/Ddql6dMz9Ss"],["2026-07-24","Carousel","Standing tall, no matter what's behind me 😎",4,"p/DbK9-H_k9C-"],["2026-07-03","Photo","Wifey ❤️",5,"p/DaVLYadzoLy"],["2026-06-06","Carousel","Shift happens. Better when the sun is out.",21,"p/DZPh1nEE2iF"],["2026-05-10","Reel","Discipline > Motivation 🧠⚡",7,"reel/DYKGGEOzT5Z"],["2026-04-08","Reel","9-5 pays the bills. 5-9 builds the dream.",8,"reel/DW31uEwkxVx"],["2026-02-20","Photo","In love, and working on dreams together",6,"p/DU-NotliUT8"],["2026-01-24","Carousel","Another casual click 📸",8,"p/DT5GdZtkwzL"],["2025-09-29","Carousel","Vision without execution is delusion.",6,"p/DPLw9OyE8-i"],["2025-09-10","Reel","Don't limit yourself ✨",6,"reel/DObNo3Hk0ob"],["2025-08-24","Reel","From different ships to same boat now 📈",4,"reel/DNumOpG5lMH"],["2025-08-17","Reel","The only way to do great work is to love what you do",3,"reel/DNb8e0ETDM8"],["2025-05-17","Carousel","💚 ✨",1,"p/DJwkNLuTk2O"],["2024-08-22","Reel","Blessed 😇",5,"reel/C--Xy1CyVFm"],["2024-08-18","Reel","Retirement is a choice ✨",0,"reel/C-zJtuaSSZF"],["2023-11-23","Reel","Everyday Everywhere a little bit better",8,"reel/Cz-mkGwLxyh"],["2023-10-29","Photo","💫✨",3,"p/Cy-Fg1eL9QS"],["2023-07-16","Reel","✅ Got ✍️",4,"reel/Cuvzg6LOWtI"],["2023-03-25","Reel","Tick Tick BOOM 💥",2,"reel/CqM0lPQs5A8"],["2023-02-23","Reel","Consistency is the key!",5,"reel/CpBhVajtb0X"],["2022-07-03","Photo","🕴😇😉",6,"p/Cfib_BiLjX-"],["2022-06-30","Carousel","❄️ ⛄️",3,"p/CfbgZJeJxWo"],["2022-06-01","Carousel","(no caption)",3,"p/CeP5zrdL1Ms"],["2022-05-09","Carousel","To travel is to take a journey into yourself 🍀",0,"p/CdVQKJSLLQE"]]
 .map(([d,t,c,n,u])=>({d,t,c,n,u:'https://www.instagram.com/'+u+'/',v:VIEWS[u]??null})).sort((a,b)=>a.d<b.d?-1:1);
const SEED_STORIES=[{id:'seed1',d:'2026-12-14',time:'19:13',title:'Coffee at Oliver Brown: "9-5 done / 5-9 starts now"',views:49,likes:8,likesPlus:true,replies:null,sticker:'none',mention:false,location:true,music:true},
 {id:'seed2',d:'2026-12-15',time:'21:40',title:'EW seminar: "Thinking is the hardest work. Learning is the best investment." (crowd shot, text + hashtags)',views:null,likes:null,replies:null,sticker:'none',mention:false,location:false,music:true},
 {id:'seed3',d:'2026-12-17',time:'01:15',title:'Legacy book: "Champions do the small things right." (book photo card, text)',views:null,likes:null,replies:null,sticker:'none',mention:false,location:false,music:false}];

const C={ink:'#1c1424',muted:'#6a6172',grid:'#ece6ef',bar:'#b9a6c9',accent:'#e1306c',plum:'#4b1f5e',good:'#1f7a4d',warn:'#b45309'};
const E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const day=s=>new Date(s+'T12:00:00');
const daysBetween=(a,b)=>Math.round((day(b)-day(a))/864e5);
const iso=d=>d.toISOString().slice(0,10);
const mean=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:0;
const median=a=>{if(!a.length)return 0;const s=[...a].sort((x,y)=>x-y),m=s.length>>1;return s.length%2?s[m]:(s[m-1]+s[m])/2};
const org=a=>a.filter(p=>!isB(p));
const fmt1=x=>(Math.round(x*10)/10).toString();

function stories(){const own=(S.slog||[]);const hidden=S.slogHide||{};return [...SEED_STORIES.filter(s=>!hidden[s.id]),...own].sort((a,b)=>(a.d+a.time)<(b.d+b.time)?-1:1)}
function storiesV(){return stories().filter(s=>s.views!=null)}
function isB(p){return !!(S.boost||{})[p.u||p.id]}
function feedAll(){return [...FEED,...(S.flog||[]).map(p=>({d:p.d,t:p.t,c:p.title,n:+p.comments||0,u:'',mine:true,id:p.id}))].sort((a,b)=>a.d<b.d?-1:1)}

/* ---------- KPI tiles ---------- */
function kpis(){
 const today=iso(new Date()), F=feedAll(), last=F[F.length-1], since=daysBetween(last.d,today);
 const y=+today.slice(0,4), thisY=org(F).filter(p=>+p.d.slice(0,4)===y), prevY=org(F).filter(p=>+p.d.slice(0,4)===y-1);
 const avgY=mean(thisY.map(p=>p.n)), avgP=mean(prevY.map(p=>p.n));
 const st=stories(), sv=storiesV(), lastS=sv[sv.length-1], prevS=sv[sv.length-2];
 const wkStart=new Date();wkStart.setDate(wkStart.getDate()-((wkStart.getDay()+6)%7));const ws=iso(wkStart);
 const wkPosts=F.filter(p=>p.d>=ws).length, wkStories=st.filter(s=>s.d>=ws).length;
 const tile=(label,val,sub,tone)=>`<div class="kt"><span class="kl">${label}</span><b class="kv">${val}</b><span class="ks ${tone||''}">${sub}</span></div>`;
 return `<div class="kgrid">
  ${tile('Latest Story views',lastS?lastS.views:'–',lastS?(prevS&&prevS.views!=null?`${lastS.views>=prevS.views?'▲':'▼'} ${Math.abs(lastS.views-prevS.views)} vs previous`:'Baseline set '+lastS.d.slice(8)+' Dec'):'Log a Story below','')}
  ${tile('Days since last feed post',since,since>7?'⚠ Plan: max 3 days':'✓ On track',since>7?'bad':'good')}
  ${tile(`Avg comments / organic post (${y})`,fmt1(avgY),avgP?`${avgY>=avgP?'▲':'▼'} from ${fmt1(avgP)} in ${y-1}`:'',avgY>=avgP?'good':'bad')}
  ${tile('This week',`${wkPosts}/3`,`feed posts · ${wkStories} Stories`,wkPosts>=3?'good':'')}
 </div>`;
}

/* ---------- Auto insights ---------- */
function insights(){
 const today=iso(new Date()), F=feedAll(), out=[];
 const since=daysBetween(F[F.length-1].d,today);
 const gaps=[];for(let i=1;i<F.length;i++)gaps.push(daysBetween(F[i-1].d,F[i].d));
 const O=org(F), nb=F.length-O.length+BOOSTED_PINNED.length;
 const y=+today.slice(0,4), thisY=O.filter(p=>+p.d.slice(0,4)===y), prevY=O.filter(p=>+p.d.slice(0,4)===y-1);
 const best=[...O].sort((a,b)=>b.n-a.n)[0];
 const yGaps=[];for(let i=1;i<F.length;i++)if(+F[i].d.slice(0,4)===y)yGaps.push(daysBetween(F[i-1].d,F[i].d));
 if(since>7)out.push(['bad','⏳',`<b>${since} days since your last feed post.</b> The algorithm shows new posts mainly to people who engaged recently, so a long gap restarts you from a smaller audience. Your Bali Reel on Sun 20 Dec ends this gap.`]);
 if(prevY.length)out.push([mean(thisY.map(p=>p.n))>=mean(prevY.map(p=>p.n))?'good':'bad','📈',`<b>${y} is your best year so far:</b> ${thisY.length} posts averaging ${fmt1(mean(thisY.map(p=>p.n)))} comments each, vs ${prevY.length} posts and ${fmt1(mean(prevY.map(p=>p.n)))} in ${y-1}. Without the one ${best.n}-comment post it's ${fmt1(mean(thisY.filter(p=>p!==best).map(p=>p.n)))}, still up.`]);
 {const ov=[...O.filter(p=>p.v!=null).map(p=>p.v),...GRID_OTHER.map(g=>g.views)];if(ov.length){
  const md=median(ov),bm=mean(BOOSTED_PINNED.map(b=>b.views));
  out.splice(1,0,['','📊',`<b>Organic posts reach ${Math.min(...ov).toLocaleString()}–${Math.max(...ov).toLocaleString()} views (middle value ${Math.round(md).toLocaleString()}).</b> Your two boosted pinned posts show ${BOOSTED_PINNED.map(b=>Math.round(b.views/1000)+'K').join(' and ')}, about ${Math.round(bm/md)}× more. That's paid reach, so it's left out of every number here. Your real benchmark for a new post is about ${(Math.round(md/100)/10).toFixed(1)}K views.`]);}}
 out.unshift(nb?['','💸',`<b>${nb} boosted post${nb>1?'s':''} left out of the averages.</b> Paid reach isn't organic growth, so these numbers show only what your content earns by itself.`]:['bad','💸','<b>Did you boost any posts?</b> Tick them under "Your posts" below so the averages only count organic engagement.']);
 out.push(['','🗓️',`<b>You usually post about once a month.</b> The middle gap between posts in ${y} is ${median(yGaps)} days; the plan is every 2–3 days. Posting more often is the biggest lever you have.`]);
 out.push(['good','🏆',`<b>Best organic post: "${E(best.c)}"</b> (${best.t}, ${day(best.d).toLocaleDateString('en-AU',{day:'numeric',month:'short',year:'numeric'})}) with ${best.n} comments, ${fmt1(best.n/median(O.map(p=>p.n)))}× your typical organic post. It's bright, outdoors and confident, so make more like it.`]);
 const fm={};O.forEach(p=>{(fm[p.t]=fm[p.t]||[]).push(p.n)});
 const fr=Object.entries(fm).map(([t,v])=>[t,median(v),v.length]).sort((a,b)=>b[1]-a[1]);
 out.push(['','🎞️',`<b>By format, the differences are small:</b> ${fr.map(([t,m,n])=>`${t}s ${fmt1(m)} (n=${n})`).join(', ')} comments per post (median). Comments alone don't separate them yet. Reels are still the format that reaches non-followers, so keep Reels as your Tuesday slot.`]);
 const st=storiesV(), stAll=stories(), pend=stAll.filter(s=>s.views==null);
 if(pend.length){const s=pend[pend.length-1];out.push(['','⏱️',`<b>Waiting on numbers: "${E(s.title.split(':')[0])}" Story</b> (${day(s.d).toLocaleDateString('en-AU',{day:'numeric',month:'short'})}, ${s.time}). Check Activity after 24 hours and add its views. ${s.sticker==='none'?'It has no sticker, so it\'s another no-sticker data point for the test.':''}`]);}
 if(st.length){const s=st[st.length-1];out.push(['good','👀',`<b>Your latest Story reached ${s.views} people</b>${s.likes?`, and at least ${s.likes} liked it`:''}. ${!s.mention?'It had no @mention, so the café couldn\'t reshare it. ':''}${s.sticker==='none'?'It had no sticker to tap. Add a poll or Add Yours next time and compare the views.':''}`]);}
 if(st.length>=2){const w=st.filter(s=>s.sticker&&s.sticker!=='none'),wo=st.filter(s=>!s.sticker||s.sticker==='none');
  if(w.length&&wo.length)out.push(['','🧪',`<b>Stickers test:</b> Stories with a sticker average ${Math.round(mean(w.map(s=>s.views)))} views (${w.length}) vs ${Math.round(mean(wo.map(s=>s.views)))} without (${wo.length}).`]);}
 return `<ul class="ins">${out.map(([tone,ic,t])=>`<li class="${tone}"><span class="ic">${ic}</span><span>${t}</span></li>`).join('')}</ul>`;
}

/* ---------- Charts (single hue, best mark highlighted, hover via <title>) ---------- */
function chartEngagement(W){
 W=W||680;const F=feedAll(),H=Math.round(Math.max(200,W*.42)),L=30,R=10,T=18,B=30;
 const t0=day('2022-01-01').getTime(), t1=Date.now(), X=d=>L+(day(d).getTime()-t0)/(t1-t0)*(W-L-R);
 const max=Math.max(...F.map(p=>p.n)), Y=v=>T+(H-T-B)*(1-v/Math.ceil(max/5)/5);
 const ticks=[0,5,10,15,20,25].filter(v=>v<=Math.ceil(max/5)*5);
 const best=[...org(F)].sort((a,b)=>b.n-a.n)[0];
 const yrs=[2022,2023,2024,2025,2026];
 const yAvg=yrs.map(y=>{const v=org(F).filter(p=>+p.d.slice(0,4)===y).map(p=>p.n);return v.length?[y,mean(v)]:null}).filter(Boolean);
 return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Comments per feed post, 2022 to now">
  ${ticks.map(v=>`<line x1="${L}" x2="${W-R}" y1="${Y(v)}" y2="${Y(v)}" stroke="${C.grid}"/><text x="${L-6}" y="${Y(v)+4}" text-anchor="end" font-size="11" fill="${C.muted}">${v}</text>`).join('')}
  ${yrs.map(y=>`<text x="${X(y+'-07-01')}" y="${H-10}" text-anchor="middle" font-size="11" fill="${C.muted}">${y}</text>`).join('')}
  ${yAvg.map(([y,a])=>{const x1=Math.max(L,X(y+'-01-01')),x2=Math.min(W-R,X(y+'-12-31'));return `<line x1="${x1}" x2="${x2}" y1="${Y(a)}" y2="${Y(a)}" stroke="${C.plum}" stroke-width="2" stroke-dasharray="5 4" opacity=".55"><title>${y} average: ${fmt1(a)} comments/post</title></line>`}).join('')}
  ${F.map(p=>{const isBest=p===best;return `<g><line x1="${X(p.d)}" x2="${X(p.d)}" y1="${Y(0)}" y2="${Y(p.n)}" stroke="${isBest?C.accent:C.bar}" stroke-width="2"/>${isB(p)?`<circle cx="${X(p.d)}" cy="${Y(p.n)}" r="4.5" fill="#fff" stroke="${C.warn}" stroke-width="2.5"/>`:`<circle cx="${X(p.d)}" cy="${Y(p.n)}" r="${isBest?6:4.5}" fill="${isBest?C.accent:C.plum}" stroke="#fff" stroke-width="2"/>`}<circle cx="${X(p.d)}" cy="${Y(p.n)}" r="12" fill="transparent"><title>${p.d} · ${p.t}${isB(p)?' · BOOSTED':''} · ${p.n} comments\n${p.c}</title></circle></g>`}).join('')}
  <text x="${X(best.d)-8}" y="${Y(best.n)+4}" text-anchor="end" font-size="12" font-weight="700" fill="${C.ink}">${best.n} · best post</text>
 </svg><div class="leg"><span><i style="background:${C.plum}"></i>Each post (hover for details)</span><span><i style="background:#fff;border:2px solid ${C.warn};border-radius:50%"></i>Boosted (not in averages)</span><span><i class="dash"></i>Year average (organic)</span></div>`;
}
function chartGaps(W){W=W||680;
 const F=feedAll(), y=new Date().getFullYear(), rows=[];
 for(let i=1;i<F.length;i++)if(+F[i].d.slice(0,4)===y)rows.push([F[i].d,daysBetween(F[i-1].d,F[i].d)]);
 rows.push(['now',daysBetween(F[F.length-1].d,iso(new Date()))]);
 const H=Math.round(Math.max(190,W*.4)),L=30,R=10,T=18,B=30,max=Math.max(...rows.map(r=>r[1]),10),bw=(W-L-R)/rows.length;
 const Y=v=>T+(H-T-B)*(1-v/max);
 return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Days between feed posts this year">
  ${[0,30,60,90,120].filter(v=>v<=max).map(v=>`<line x1="${L}" x2="${W-R}" y1="${Y(v)}" y2="${Y(v)}" stroke="${C.grid}"/><text x="${L-6}" y="${Y(v)+4}" text-anchor="end" font-size="11" fill="${C.muted}">${v}</text>`).join('')}
  ${rows.map(([d,g],i)=>{const x=L+i*bw+bw*.2,w=bw*.6,now=d==='now';return `<rect x="${x}" y="${Y(g)}" width="${w}" height="${Y(0)-Y(g)}" rx="4" fill="${now?C.accent:C.bar}"><title>${now?'Since last post':'Gap before '+d}: ${g} days</title></rect><text x="${x+w/2}" y="${Y(g)-5}" text-anchor="middle" font-size="11" font-weight="600" fill="${C.ink}">${g}</text><text x="${x+w/2}" y="${H-12}" text-anchor="middle" font-size="10" fill="${C.muted}">${now?'now':(W<520?(+d.slice(8))+'/'+(+d.slice(5,7)):day(d).toLocaleDateString('en-AU',{day:'numeric',month:'short'}))}</text>`}).join('')}
  <line x1="${L}" x2="${W-R}" y1="${Y(3)}" y2="${Y(3)}" stroke="${C.good}" stroke-width="2"/><text x="${L+4}" y="${Y(3)-6}" font-size="11" font-weight="700" fill="${C.good}">Target: 3 days</text>
 </svg>`;
}
function heatmap(){
 const weeks=16, end=new Date(); end.setHours(12); const start=new Date(end); start.setDate(end.getDate()-((end.getDay()+6)%7)-7*(weeks-1));
 const F=feedAll(), st=stories(), cnt={};
 F.forEach(p=>{cnt[p.d]=(cnt[p.d]||0)+2}); st.forEach(s=>{cnt[s.d]=(cnt[s.d]||0)+1});
 const cs=14,gap=3,L=26,T=16;let cells='',months='';let lastM=-1,lw=-9;
 for(let w=0;w<weeks;w++)for(let d=0;d<7;d++){const dt=new Date(start);dt.setDate(start.getDate()+w*7+d);if(dt>end)continue;const k=iso(dt),v=cnt[k]||0;
  const fill=v>=2?C.plum:v===1?'#c9a7d9':'#efe8f1';cells+=`<rect x="${L+w*(cs+gap)}" y="${T+d*(cs+gap)}" width="${cs}" height="${cs}" rx="3" fill="${fill}"><title>${k}: ${v>=2?'feed post':v===1?'Story':'nothing posted'}</title></rect>`;
  if(d===0&&dt.getMonth()!==lastM&&(w-lw)>=3){lastM=dt.getMonth();lw=w;months+=`<text x="${L+w*(cs+gap)}" y="10" font-size="10" fill="${C.muted}">${dt.toLocaleDateString('en-AU',{month:'short'})}</text>`}}
 const W=L+weeks*(cs+gap),H=T+7*(cs+gap);
 return `<svg viewBox="0 0 ${W} ${H}" style="max-width:${W*1.6}px" role="img" aria-label="Posting activity, last 16 weeks">${months}${['M','','W','','F','',''].map((l,i)=>`<text x="0" y="${T+i*(cs+gap)+11}" font-size="10" fill="${C.muted}">${l}</text>`).join('')}${cells}</svg>
 <div class="leg"><span><i style="background:#efe8f1"></i>Nothing</span><span><i style="background:#c9a7d9"></i>Story logged</span><span><i style="background:${C.plum}"></i>Feed post</span></div>`;
}
function storyTable(){
 const st=stories().slice().reverse();
 return `<div class="slist">${st.map(s=>`<div class="srow"><div class="sh"><b>${E(s.title)}</b><span class="note">${s.d.slice(8)}/${s.d.slice(5,7)}${s.time?' · '+s.time:''}</span></div>
  <div class="schips"><span class="sc big">👀 ${s.views??'–'} views</span><span class="sc">❤️ ${s.likes==null?'–':s.likes+(s.likesPlus?'+':'')}</span><span class="sc">💬 ${s.replies??'–'}</span><span class="sc">${s.sticker&&s.sticker!=='none'?'🎯 '+E(s.sticker):'No sticker'}</span><span class="sc">${s.mention?'@ ✓':'No @'}</span>${s.location?'<span class="sc">📍 ✓</span>':''}${s.id&&!String(s.id).startsWith('seed')?`<button class="lnk" data-sdel="${s.id}" title="Delete">✕</button>`:''}</div></div>`).join('')}</div>`;
}
function storyForm(){
 const t=iso(new Date());
 return `<details class="addf"><summary>＋ Log a Story's numbers</summary>
 <form id="sform"><div class="fg"><label>Date<input name="d" type="date" value="${t}" required></label><label>What was it<input name="title" placeholder="e.g. Dinner: momo close-up" required></label>
 <label>Views<input name="views" type="number" min="0" inputmode="numeric" required></label><label>Likes<input name="likes" type="number" min="0" inputmode="numeric"></label><label>Replies<input name="replies" type="number" min="0" inputmode="numeric"></label>
 <label>Sticker<select name="sticker"><option value="none">None</option><option>Poll</option><option>Add Yours</option><option>Slider</option><option>Quiz</option><option>Question</option></select></label>
 <label class="ck"><input type="checkbox" name="mention"> @mention</label><label class="ck"><input type="checkbox" name="location"> Location</label></div>
 <button class="btn ig" type="submit">Save</button> <span class="note">Find the numbers: open the Story → swipe up.</span></form></details>`;
}
function postList(){
 const F=feedAll().slice().reverse();
 return `<details class="card plist"><summary><b>Your posts</b> · tick the ones you boosted (${F.filter(isB).length+BOOSTED_PINNED.length} boosted)</summary>
 <div class="pl">${BOOSTED_PINNED.map(b=>`<div class="pr" style="cursor:default"><input type="checkbox" checked disabled><span class="pd">pinned</span><span class="pt reel">Boosted</span><span class="pc">${b.slot}: caption to confirm</span><span class="pn">${Math.round(b.views/1000)}K 👁</span><span></span></div>`).join('')}${F.map(p=>`<label class="pr"><input type="checkbox" data-boost="${E(p.u||p.id)}" ${isB(p)?'checked':''}><span class="pd">${p.d.slice(8)}/${p.d.slice(5,7)}/${p.d.slice(2,4)}</span><span class="pt ${p.t.toLowerCase()}">${p.t}</span><span class="pc">${E(p.c)}</span><span class="pn">${p.n} 💬${p.v!=null?`<br><span class="note">${p.v.toLocaleString()} 👁</span>`:''}</span>${p.u?`<a href="${p.u}" target="_blank" rel="noopener" title="Open on Instagram">↗</a>`:''}</label>`).join('')}</div>
 <p class="note">Ticked = paid boost. It's left out of the averages and shown as a hollow dot on the chart. Saved on this device.</p></details>`;
}
const CHANGES=[
 ['17 Dec','Redesign + daily tracking: new Overview with KPI row, a 30-second daily check-in, follower and Story-view trends, a consistency calendar with a daily score, and a Daily log tab with export/import and "Copy for Claude".'],
 ['15 Dec','All 18 Bali shot cards now show a real photo: added Gate of Heaven, Tirta Gangga, Bali Swing, ATV, zipline, parasailing, GWK and Mount Batur.'],
 ['15 Dec','FF events: content kit on the Stories & reach tab (6 formats + captions). EW/FNH/NBH capture tasks added to the daily plan, with a reminder before each function.'],
 ['15 Dec','Today\'s action plan at the top of the Dashboard: a day-by-day checklist (pre-trip, Bali, then a weekly routine), with ‹ › to look ahead and a streak counter. Daily 9pm reminder in Google Calendar.'],
 ['17 Dec','Legacy book Story logged (posted 1:15am). Views to be added after 24 hours.'],
 ['15 Dec','Tonight\'s EW seminar Story logged (posted 9:40pm with music, text and hashtags). Views to be added after 24 hours.'],
 ['15 Dec','Views added from your grid (5 posts + 3 others). Pinned #2 and #3 marked as boosted (174K and 119K views) and left out of the benchmarks.'],
 ['15 Dec','Boosted posts: tick them under "Your posts" so averages and insights count only organic engagement.'],
 ['15 Dec','Dashboard redesigned around your real Instagram data: KPI tiles, automatic insights, an engagement chart, posting gaps, an activity heatmap and a Story log (first entry: 49 views).'],
 ['14 Dec','Stories & reach tab: tonight\'s coffee → food plan, reach and hashtag rules, settings, caption templates, a Story log + review.'],
 ['14 Dec','Real-photo idea cards: 6 coffee, 6 food, all 24 idea-bank posts, and 9 Bali shots, each with text, sticker placement and a caption in your style.'],
 ['14 Dec','Captions rewritten in your style (long / medium / short + Building Daily).'],
 ['14 Dec','App launched: next-post countdown, Bali shot list, post schedule, 6-month plan, idea bank, tracker.']
];
window.renderDash=function(){
 const host=document.getElementById('dashInsights');if(!host)return;const CW=Math.max(320,Math.min(680,(host.clientWidth||680)-34));
 host.innerHTML=`
 <h3 class="sub">What the data says</h3><div class="card">${insights()}</div>
 <h3 class="sub">Comments per feed post since 2022</h3><div class="card chart">${chartEngagement(CW)}<p class="note">Comments include your own replies. Data from Instagram, ${FEED_ASOF}. Ask Claude to refresh it.</p></div>
${postList()}
 <h3 class="sub">Days between posts this year</h3><div class="card chart">${chartGaps(CW)}</div>
 <h3 class="sub">Activity: last 16 weeks</h3><div class="card chart">${heatmap()}</div>
 <h3 class="sub">Story log</h3><div class="card">${storyTable()}${storyForm()}</div>
 <details class="card whatsnew"><summary><b>What's new in this app</b></summary><ul>${CHANGES.map(([d,t])=>`<li><b>${d}</b> · ${E(t)}</li>`).join('')}</ul></details>`;
 const f=document.getElementById('sform');
 if(f)f.addEventListener('submit',e=>{e.preventDefault();const fd=new FormData(f);
  const n=k=>fd.get(k)===''||fd.get(k)==null?null:+fd.get(k);
  (S.slog=S.slog||[]).push({id:'s'+Date.now(),d:fd.get('d'),time:new Date().toTimeString().slice(0,5),title:fd.get('title'),views:n('views'),likes:n('likes'),replies:n('replies'),sticker:fd.get('sticker'),mention:!!fd.get('mention'),location:!!fd.get('location')});
  save();render();toast('Story logged ✓')});
};
document.addEventListener('change',e=>{const c=e.target.closest('[data-boost]');if(!c)return;S.boost=S.boost||{};if(c.checked)S.boost[c.dataset.boost]=1;else delete S.boost[c.dataset.boost];save();const op=document.querySelector('details.plist')?.open;render();if(op)document.querySelector('details.plist').open=true;});
document.addEventListener('click',e=>{const b=e.target.closest('[data-sdel]');if(!b)return;S.slog=(S.slog||[]).filter(s=>s.id!==b.dataset.sdel);save();render();});
/* hero stats */
window.storyList=()=>stories();window.feedList=()=>feedAll();
window.heroStats=function(){const st=stories(),F=feedAll(),since=daysBetween(F[F.length-1].d,iso(new Date()));
 const sv=storiesV(), y=new Date().getFullYear();return {views:sv.length?sv[sv.length-1].views:'–',since,avg:fmt1(mean(org(F).filter(p=>+p.d.slice(0,4)===y).map(p=>p.n)))}};
})();
/* redraw charts at the new width when the screen size changes */
(function(){let t;window.addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(()=>{if(window.renderDash)window.renderDash()},200)})})();

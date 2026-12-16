/* Daily tracking for @san_iota.
   Two sources, merged per day and per field:
   1. data/daily.json in this repo: numbers Santosh sends to Claude (shows on every device).
   2. Check-ins saved on this device (S.daily); these win for any field they fill.
   Stories and feed posts are also counted from the Story log and the feed history. */
(function(){
const E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const iso=d=>{const z=new Date(d.getTime()-d.getTimezoneOffset()*6e4);return z.toISOString().slice(0,10)};
const addD=(k,n)=>{const d=new Date(k+'T12:00:00');d.setDate(d.getDate()+n);return iso(d)};
const fmtD=(k,o)=>new Date(k+'T12:00:00').toLocaleDateString('en-AU',o||{weekday:'short',day:'numeric',month:'short'});
const START='2026-12-14';
const FIELDS=[
 ['f','Followers','From your profile',1],
 ['sv','Story views','Total across today\'s Stories',1],
 ['stories','Stories posted','',1],
 ['posts','Feed posts / Reels','',1],
 ['reach','Accounts reached','Insights · last 7 days',0],
 ['pv','Profile visits','Insights · last 7 days',0],
 ['eng','Minutes engaging','Replying and commenting',0]
];
let SEED={updated:null,days:{}};
const C={ink:'#111827',muted:'#6b7280',grid:'#eef0f3',accent:'#5b2a86',soft:'#d9cdea',good:'#15803d',bad:'#b91c1c'};

function local(){return (S.daily=S.daily||{})}
function autoCounts(k){
 const st=(window.storyList?storyList():[]).filter(s=>s.d===k);
 const fp=(window.feedList?feedList():[]).filter(p=>p.d===k);
 const sv=st.filter(s=>s.views!=null);
 return {stories:st.length||null,posts:fp.length||null,sv:sv.length?sv.reduce((a,s)=>a+s.views,0):null};
}
function day(k){
 const a=autoCounts(k), s=SEED.days[k]||{}, l=local()[k]||{}, o={k};
 FIELDS.forEach(([f])=>{o[f]=l[f]!=null&&l[f]!==''?+l[f]:s[f]!=null?+s[f]:a[f]!=null?a[f]:null});
 o.note=l.note||s.note||'';o.checked=!!(local()[k]||SEED.days[k]);
 o.plan=window.planProgress?planProgress(k):{pct:0,done:0,tot:0};
 o.active=(o.stories||0)+(o.posts||0)>0;
 o.score=Math.round((o.checked?30:0)+(o.active?30:0)+o.plan.pct*.4);
 return o;
}
function range(n){const t=iso(new Date()),out=[];for(let i=n-1;i>=0;i--){const k=addD(t,-i);if(k>=START)out.push(day(k))}return out}
function lastVal(days,f){for(let i=days.length-1;i>=0;i--)if(days[i][f]!=null)return days[i];return null}
function checkStreak(){let n=0,k=iso(new Date());if(!day(k).checked)k=addD(k,-1);while(k>=START&&day(k).checked){n++;k=addD(k,-1)}return n}

/* ---------- KPI row ---------- */
function kpis(){
 const D=range(60), t=iso(new Date()), w7=D.filter(d=>d.k>addD(t,-7));
 const lf=lastVal(D,'f'), pf=lf?[...D].reverse().find(d=>d.f!=null&&d.k<=addD(lf.k,-7))||D.find(d=>d.f!=null&&d.k<lf.k):null;
 const svs=w7.filter(d=>d.sv!=null), svAvg=svs.length?Math.round(svs.reduce((a,d)=>a+d.sv,0)/svs.length):null;
 const pw=D.filter(d=>d.k>addD(t,-14)&&d.k<=addD(t,-7)&&d.sv!=null), pAvg=pw.length?Math.round(pw.reduce((a,d)=>a+d.sv,0)/pw.length):null;
 const act=w7.filter(d=>d.active).length, cs=checkStreak();
 const tile=(l,v,s,tone)=>`<div class="k2"><span class="k2l">${l}</span><b class="k2v">${v}</b><span class="k2s ${tone||''}">${s}</span></div>`;
 return `<div class="k2row">
 ${tile('Followers',lf?lf.f.toLocaleString():'—',lf&&pf?`${lf.f-pf.f>=0?'▲':'▼'} ${Math.abs(lf.f-pf.f)} since ${fmtD(pf.k,{day:'numeric',month:'short'})}`:lf?'Baseline '+fmtD(lf.k,{day:'numeric',month:'short'}):'Add in today\'s check-in',lf&&pf?(lf.f>=pf.f?'good':'bad'):'')}
 ${tile('Avg Story views · 7d',svAvg??'—',svAvg!=null&&pAvg!=null?`${svAvg>=pAvg?'▲':'▼'} vs ${pAvg} the week before`:`${svs.length} day${svs.length===1?'':'s'} with numbers`,svAvg!=null&&pAvg!=null?(svAvg>=pAvg?'good':'bad'):'')}
 ${tile('Active days · 7d',`${act}/7`,act>=5?'On target (5+)':'Target: 5 of 7',act>=5?'good':'')}
 ${tile('Check-in streak',cs,cs?`day${cs===1?'':'s'} in a row`:'Check in today',cs?'good':'')}
 </div>`;
}

/* ---------- Today's check-in ---------- */
let editK=null;
function checkin(){
 const t=iso(new Date()), k=editK||t, d=day(k), l=local()[k]||{}, a=autoCounts(k);
 const done=d.checked;
 return `<div class="ci-head"><div><div class="eyebrow2">${k===t?'Today':fmtD(k)}</div><b class="ci-title">Daily check-in</b></div>
  <span class="badge2 ${done?'ok':''}">${done?'Done':'30 sec'}</span></div>
 <form id="ciForm" data-k="${k}"><div class="ci-grid">
 ${(()=>{const fld=([f,lbl,hint,main])=>{const v=l[f]!=null?l[f]:(SEED.days[k]||{})[f]!=null?SEED.days[k][f]:'';const ph=a[f]!=null?a[f]:'';
  return `<label class="${main?'':'opt'}"><span>${lbl}</span><input name="${f}" type="number" min="0" inputmode="numeric" value="${E(v)}" placeholder="${E(ph)}">${hint?`<small>${hint}</small>`:''}</label>`};return FIELDS.filter(x=>x[3]).map(fld).join('')+`<details class="ci-more wide" ${FIELDS.some(([f,,,m])=>!m&&(l[f]!=null||(SEED.days[k]||{})[f]!=null))?'open':''}><summary>More numbers (optional)</summary><div class="ci-grid">${FIELDS.filter(x=>!x[3]).map(fld).join('')}</div></details>`})()}
 <label class="wide"><span>Note</span><input name="note" type="text" value="${E(l.note||'')}" placeholder="What worked today?"></label>
 </div>
 <div class="row"><button class="btn primary" type="submit">${done?'Update':'Save check-in'}</button><button class="btn ghost" type="button" data-cicopy="${k}">Copy for Claude</button>${k!==t?'<button class="btn ghost" type="button" data-ciedit="">Back to today</button>':''}</div>
 <p class="note" style="margin-top:8px">Greyed numbers come from your Story log and posts. Saved on this device; tap <b>Copy for Claude</b> and send it so it shows on every device.</p></form>`;
}

/* ---------- charts ---------- */
function lineChart(D,f,W,label){
 const pts=D.filter(d=>d[f]!=null);const H=170,L=40,R=12,T=14,B=26;
 if(pts.length<2)return `<div class="empty">${pts.length?`1 day logged (${pts[0][f].toLocaleString()}). The line appears from the second day.`:`No ${label.toLowerCase()} logged yet. Add it in today's check-in.`}</div>`;
 const xs=D.map(d=>d.k),X=k=>L+xs.indexOf(k)/(xs.length-1)*(W-L-R);
 let lo=Math.min(...pts.map(d=>d[f])),hi=Math.max(...pts.map(d=>d[f]));if(hi===lo){hi+=5;lo=Math.max(0,lo-5)}const pad=(hi-lo)*.15;lo=Math.max(0,lo-pad);hi+=pad;
 const Y=v=>T+(H-T-B)*(1-(v-lo)/(hi-lo)), tk=[lo,(lo+hi)/2,hi].map(Math.round);
 const path=pts.map((d,i)=>`${i?'L':'M'}${X(d.k).toFixed(1)} ${Y(d[f]).toFixed(1)}`).join(' ');
 const lab=xs.filter((_,i)=>i===0||i===xs.length-1||i===Math.floor(xs.length/2));
 return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${label} per day">
 ${tk.map(v=>`<line x1="${L}" x2="${W-R}" y1="${Y(v)}" y2="${Y(v)}" stroke="${C.grid}"/><text x="${L-6}" y="${Y(v)+4}" text-anchor="end" font-size="11" fill="${C.muted}">${v.toLocaleString()}</text>`).join('')}
 ${lab.map(k=>`<text x="${X(k)}" y="${H-8}" text-anchor="middle" font-size="11" fill="${C.muted}">${fmtD(k,{day:'numeric',month:'short'})}</text>`).join('')}
 <path d="${path}" fill="none" stroke="${C.accent}" stroke-width="2.5" stroke-linejoin="round"/>
 ${pts.map((d,i)=>`<circle cx="${X(d.k)}" cy="${Y(d[f])}" r="${i===pts.length-1?5:3.5}" fill="${i===pts.length-1?C.accent:'#fff'}" stroke="${C.accent}" stroke-width="2"><title>${fmtD(d.k)}: ${d[f].toLocaleString()}</title></circle>`).join('')}
 </svg>`;
}
function barChart(D,f,W,label){
 const H=170,L=34,R=8,T=18,B=26,max=Math.max(10,...D.map(d=>d[f]||0)),bw=(W-L-R)/D.length,Y=v=>T+(H-T-B)*(1-v/max);
 if(!D.some(d=>d[f]!=null))return `<div class="empty">No ${label.toLowerCase()} logged yet.</div>`;
 const best=D.reduce((b,d)=>d[f]!=null&&(b==null||d[f]>b[f])?d:b,null);
 return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${label} per day">
 ${[0,Math.round(max/2),max].map(v=>`<line x1="${L}" x2="${W-R}" y1="${Y(v)}" y2="${Y(v)}" stroke="${C.grid}"/><text x="${L-6}" y="${Y(v)+4}" text-anchor="end" font-size="11" fill="${C.muted}">${v}</text>`).join('')}
 ${D.map((d,i)=>{const x=L+i*bw+bw*.18,w=Math.max(3,bw*.64),v=d[f];const lbl=(i===0||i===D.length-1||i%7===0)?`<text x="${x+w/2}" y="${H-8}" text-anchor="middle" font-size="11" fill="${C.muted}">${fmtD(d.k,{day:'numeric',month:'short'})}</text>`:'';
  return v==null?`<rect x="${x}" y="${Y(0)-2}" width="${w}" height="2" fill="${C.grid}"><title>${fmtD(d.k)}: no data</title></rect>${lbl}`:`<rect x="${x}" y="${Y(v)}" width="${w}" height="${Y(0)-Y(v)}" rx="3" fill="${d===best?C.accent:C.soft}"><title>${fmtD(d.k)}: ${v}</title></rect>${d===best?`<text x="${x+w/2}" y="${Y(v)-5}" text-anchor="middle" font-size="11" font-weight="700" fill="${C.ink}">${v}</text>`:''}${lbl}`}).join('')}
 </svg>`;
}
function calendar(){
 const t=iso(new Date()), end=new Date(t+'T12:00:00'), first=new Date(end);first.setDate(end.getDate()-((end.getDay()+6)%7)-28);
 const sd=new Date(START+'T12:00:00');sd.setDate(sd.getDate()-((sd.getDay()+6)%7));if(sd>first)first.setTime(sd.getTime());
 const nd=Math.round((end-first)/864e5)+1, ncell=Math.ceil(nd/7)*7;
 let cells='';for(let i=0;i<ncell;i++){const dt=new Date(first);dt.setDate(first.getDate()+i);const k=iso(dt);
  if(k>t||k<START){cells+=`<div class="cday ${k>t?'fut':'pre'}"><span>${dt.getDate()}</span></div>`;continue}
  const d=day(k),lv=d.score>=75?4:d.score>=50?3:d.score>=25?2:d.score>0?1:0;
  cells+=`<button class="cday l${lv} ${k===t?'today':''}" data-ciedit="${k}" title="${fmtD(k)} · score ${d.score} · plan ${d.plan.pct}%${d.checked?' · checked in':''}${d.active?' · posted':''}"><span>${dt.getDate()}</span>${d.checked?'<i></i>':''}</button>`}
 return `<div class="cal-h">${['M','T','W','T','F','S','S'].map(x=>`<span>${x}</span>`).join('')}</div><div class="cal">${cells}</div>
 <div class="leg2"><span><i class="l0"></i>Nothing</span><span><i class="l2"></i>Some</span><span><i class="l4"></i>Full day</span><span><i class="dot"></i>Checked in</span></div>
 <p class="note" style="margin-top:6px">Daily score = check-in 30 + posted something 30 + plan ticks 40. Tap a day to edit it.</p>`;
}

/* ---------- Daily log table ---------- */
function logTable(){
 const D=range(400).reverse();
 return `<div class="tbl"><table class="dl"><thead><tr><th>Date</th><th class="n">Followers</th><th class="n">Story views</th><th class="n">Stories</th><th class="n">Posts</th><th class="n">Reach 7d</th><th class="n">Plan</th><th class="n">Score</th></tr></thead><tbody>
 ${D.map((d,i)=>{const prev=D[i+1];const df=d.f!=null&&prev&&prev.f!=null?d.f-prev.f:null;
  return `<tr data-ciedit="${d.k}"><td>${fmtD(d.k)}${d.note?`<div class="note">${E(d.note)}</div>`:''}</td><td class="n">${d.f!=null?d.f.toLocaleString():'—'}${df?`<small class="${df>0?'up':'down'}"> ${df>0?'+':''}${df}</small>`:''}</td><td class="n">${d.sv??'—'}</td><td class="n">${d.stories??'—'}</td><td class="n">${d.posts??'—'}</td><td class="n">${d.reach??'—'}</td><td class="n">${d.plan.pct}%</td><td class="n"><span class="sc2 l${d.score>=75?4:d.score>=50?3:d.score>=25?2:d.score>0?1:0}">${d.score}</span></td></tr>`}).join('')}
 </tbody></table></div>
 <div class="row"><button class="btn ghost" data-dexport>Export backup</button><label class="btn ghost" style="cursor:pointer">Import backup<input type="file" accept="application/json" data-dimport hidden></label><button class="btn ghost" data-dcopyall>Copy last 7 days for Claude</button></div>
 <p class="note" style="margin-top:8px">${SEED.updated?`Numbers sent to Claude last synced ${fmtD(SEED.updated)}. `:''}Tap a row to edit that day.</p>`;
}

function textFor(k){const d=day(k);return `Daily check-in ${fmtD(k)} (${k}): `+FIELDS.filter(([f])=>d[f]!=null).map(([f,l])=>`${l} ${d[f]}`).join(', ')+`, plan ${d.plan.pct}%`+(d.note?`. Note: ${d.note}`:'')}

window.renderTrack=function(){
 const W=Math.max(300,Math.min(700,((document.getElementById('trTrends')||{}).clientWidth||700)-34));
 const D30=range(30), D14=range(14);
 const set=(id,h)=>{const el=document.getElementById(id);if(el)el.innerHTML=h};
 set('trKpis',kpis());
 set('trCheckin',checkin());
 set('trFollow',lineChart(D30,'f',W,'Followers'));
 set('trViews',barChart(D14,'sv',W,'Story views'));
 set('trCal',calendar());
 set('trLog',logTable());
 const hd=document.getElementById('hdrStreak');if(hd){const cs=checkStreak();hd.textContent=cs?`${cs}-day check-in streak`:'No check-in yet today'}
};

document.addEventListener('submit',e=>{if(e.target.id!=='ciForm')return;e.preventDefault();const f=e.target,k=f.dataset.k,fd=new FormData(f),o={};
 FIELDS.forEach(([x])=>{const v=fd.get(x);if(v!==''&&v!=null)o[x]=+v});const n=(fd.get('note')||'').trim();if(n)o.note=n;o.ts=Date.now();
 local()[k]=o;save();editK=null;render();toast('Check-in saved ✓')});
document.addEventListener('click',e=>{
 const ed=e.target.closest('[data-ciedit]');if(ed){editK=ed.dataset.ciedit||null;renderTrack();const c=document.getElementById('trCheckin');if(c&&editK!==null){document.querySelector('nav.views button[data-v="dash"]').click();setTimeout(()=>c.scrollIntoView({behavior:'smooth',block:'start'}),250)}return}
 const cp=e.target.closest('[data-cicopy]');if(cp){const f=document.getElementById('ciForm');if(f)f.requestSubmit();setTimeout(()=>copy(textFor(cp.dataset.cicopy)),60);return}
 if(e.target.closest('[data-dcopyall]')){copy(range(7).map(d=>textFor(d.k)).join('\n'));return}
 if(e.target.closest('[data-dexport]')){const b=new Blob([JSON.stringify({exported:new Date().toISOString(),state:S},null,1)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='san_iota-backup-'+iso(new Date())+'.json';a.click();return}
});
document.addEventListener('change',e=>{const inp=e.target.closest('[data-dimport]');if(!inp||!inp.files[0])return;inp.files[0].text().then(t=>{const j=JSON.parse(t);const st=j.state||j;
 S.daily=Object.assign({},st.daily||{},S.daily||{});S.done=Object.assign({},st.done||{},S.done||{});S.slog=[...(S.slog||[]),...(st.slog||[]).filter(x=>!(S.slog||[]).some(y=>y.id===x.id))];S.trk=Object.assign({},st.trk||{},S.trk||{});save();render();toast('Backup imported ✓')}).catch(()=>toast('That file didn\'t work'))});

fetch('data/daily.json?t='+Date.now()).then(r=>r.ok?r.json():null).then(j=>{if(j&&j.days){SEED=j;if(window.render)render()}}).catch(()=>{});
})();

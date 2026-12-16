/* Daily action plan for @san_iota: a dated plan for 15–31 Dec, then a weekly routine from January.
   Ticks are saved per day in this browser (S.done['d:YYYY-MM-DD:i']). */
(function(){
const E=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const EVERY=['2–4 Stories with a sticker (poll, slider, question or Add Yours)','Reply to every DM, Story reply and comment','Leave 10 real comments on accounts you like','Log your Story numbers on the Dashboard'];
const DATED={
 '2026-12-15':{t:'Fix and set up',a:['Before 7pm: tap Mention on last night\'s coffee Story and add Oliver Brown','Open pinned posts #2 and #3 and send Claude their captions or dates','Story: Building Daily checklist (9–5 ✅ / gym ✅ / plan ✅)','8pm EW: capture 1 Story (stage or crowd) + write down 1 line from the speaker (tonight: "Thinking is the hardest work")','EW seminar Story posted 9:40pm ✓ ("Thinking is the hardest work. Learning is the best investment.")','Reply to every Story reply tonight; check its views tomorrow night']},
 '2026-12-16':{t:'Profile day',a:['Name field: "Santosh | Sydney life + 9–5 / 5–9"','Rewrite bio: who you are · what you post · a call to action','Make a "Bali 2026" Highlight cover','Story teaser: poll "Guess where we\'re going for Christmas? ✈️"']},
 '2026-12-17':{t:'Legacy post + countdown',a:['Save the 7 Legacy slides + Story image (Post schedule tab)','7:30pm: post the "5 lessons from Legacy" carousel','Legacy Story posted 1:15am ✓ ("Champions do the small things right.")','8pm: reshare the carousel to Stories with Add Yours "What book are you reading? 📚"','Reply to comments for 15 min after posting','Story with a Countdown sticker: "Bali trip" (followers can set a reminder)','Charge the power bank; buy a waterproof phone pouch for the ATV and boat','Free up phone storage: you\'ll film a lot'],post:'pL1'},
 '2026-12-18':{t:'Food post + ready to go',a:['6:30pm: post the food carousel (5 photos, caption ready below)','7pm: post the 2 food Stories ("This or that?" poll + "How spicy?" slider)','Story: "1 day to go" (reshare your countdown)','Early night: leave home about 5:30am for Sydney T2 (VA816 at 8:00am)','Make a blank "6 days in Bali" carousel template in Canva','Download offline maps and music','Re-read the Bali shot list (Bali shots tab)','8pm FNH: team photo + 1 Story; tag the leaders so they can reshare'],post:'pF1'},
 '2026-12-19':{t:'Bali · Arrive',a:['8:00am VA816 → Melbourne; 2-hr transfer T3 → T2 (bags checked through); VA91 lands Bali 2:45pm','Layover Story: "Sydney → Melbourne → Bali ✈️" + a quiz "Guess where we\'re going?"','Story: plane window + location sticker','Story: Building Daily checklist (Landed ✅ Checked in ✅ Sunset ✅)','Film a 3–5 sec sunset clip at Soleil / Suvaya / FINNS'],post:'p1'},
 '2026-12-20':{t:'Bali · Ubud adventure',a:['Film: ATV splash (slow-mo), zipline (buy the video), Cretya pool, Ulun Danu','5:30pm Bali: post the Ubud Reel from the car','Reply to comments for 15 min after posting'],post:'p2'},
 '2026-12-21':{t:'Bali · Gate of Heaven',a:['Film the mirror trick at Lempuyang for Stories','4pm Bali: post the Gate of Heaven carousel','Night Owl session: Story with the group (tag them)'],post:'p3'},
 '2026-12-22':{t:'Bali · Culture day',a:['Stories: water sports, GWK from low, Uluwatu cliff','Record the Kecak chant with sound on (for the 27 Dec Reel)','Story: Building Daily checklist (Water sports ✅ GWK ✅ Kecak ✅)'],post:'p4'},
 '2026-12-23':{t:'Bali · Nusa Penida',a:['Film the Kelingking reveal before 10am','5pm Bali: post the Nusa Penida Reel and invite 1–2 friends as collaborators','Group shot on 2–3 phones'],post:'p5'},
 '2026-12-24':{t:'Bali · Batur + fly home (VA66 10:30pm)',a:['Plan 2–3 poses for the sunrise photographer','3:30pm Bali: post the Batur carousel','Airport Story: "Bye Bali" + question box "Where should we go next?"'],post:'p6'},
 '2026-12-25':{t:'Christmas',a:['6:30pm: post "Merry Christmas from us" and tag your partner','Story: Christmas wishes in your style'],post:'p7'},
 '2026-12-26':{t:'Rest + reply',a:['Reply to every Bali comment and DM','Pick the 10 best Bali photos for the guide carousel']},
 '2026-12-27':{t:'Kecak Reel',a:['7:30pm: post the Kecak fire dance Reel (original audio)','8pm NBH: 15-sec "what I learned tonight" Story'],post:'p8'},
 '2026-12-28':{t:'Make the guide',a:['Build the "6 days in Bali" carousel in Canva (one slide a day)','Story: "Bali guide coming Tuesday 📌" teaser']},
 '2026-12-29':{t:'Growth post',a:['7:30pm: post the "6 days in Bali" guide carousel','Reshare it to Stories with "Save this for your trip 📌"','8pm EW: speaker quote → quote card for Thursday\'s carousel'],post:'p9'},
 '2026-12-30':{t:'Results check',a:['Log views of every Bali post in the Story log / Your posts','Note which Bali post got the most saves and shares']},
 '2026-12-31':{t:'New Year',a:['6:30pm: post 2026 highlights → 2027 goals','Write your baseline row in the Tracker tab (followers, reach)'],post:'p10'}
};
const WEEK={ /* 0=Sun … 6=Sat, from January */
 1:{t:'Monday · plan + Story',a:['Check this week\'s 3 posts are drafted','Story: Building Daily checklist for the week ahead']},
 2:{t:'Tuesday · Reel day + EW',a:['7:30pm: post your Reel (Grow pillar), then head to EW','8pm EW: 1 Story + write down the best line from the speaker','Reply to every comment for 15 min after posting','Share the Reel to Stories with a poll']},
 3:{t:'Wednesday · engage',a:['Story with a question box: ask your followers something','Spend 15 min commenting on Sydney and Nepali-in-Australia accounts']},
 4:{t:'Thursday · carousel day',a:['7:30pm: post your carousel (tips, a guide or lessons)','Reply for 15 min; reshare it to Stories with "Save this 📌"']},
 5:{t:'Friday · FNH night',a:['8pm FNH: team photo + Story, tag the leaders','Story: what\'s on this weekend (poll)','Catch up on all DMs']},
 6:{t:'Saturday · create',a:['Film outdoors: 5–10 clips for next week\'s posts','Story from wherever you are, with a location sticker']},
 0:{t:'Sunday · batch + post + NBH',a:['8pm NBH: 15-sec "what I learned tonight" Story','10am: 1-hour batch session (pick 3 ideas, film, edit, captions, drafts)','7:30pm: post your Reel or photo (Explore or Life)','Last Sunday of the month: Insights review + Tracker']}
};
const iso=d=>{const z=new Date(d.getTime()-d.getTimezoneOffset()*6e4);return z.toISOString().slice(0,10)};
let off=0;
function planFor(d){const k=iso(d);if(DATED[k])return {k,...DATED[k]};if(k<'2026-12-15')return {k,t:'Before the plan',a:[]};
 const w=WEEK[d.getDay()];return {k,t:w.t,a:w.a};}
function streak(){let n=0;const d=new Date();for(let i=0;i<120;i++){const x=new Date(d);x.setDate(d.getDate()-i);const k=iso(x);const p=planFor(x);const tot=p.a.length+EVERY.length;const done=[...Array(tot)].filter((_,j)=>S.done['d:'+k+':'+j]).length;
  if(done>=Math.ceil(tot/2))n++;else if(i>0)break;}return n}
window.planProgress=function(k){const d=new Date(k+'T12:00:00');const p=planFor(d);const tot=p.a.length+EVERY.length;const done=[...Array(tot)].filter((_,j)=>S.done['d:'+k+':'+j]).length;return {done,tot,pct:tot?Math.round(done/tot*100):0}};
window.planStreak=()=>streak();
window.renderDaily=function(){const host=document.getElementById('dailyPlan');if(!host)return;
 const d=new Date();d.setDate(d.getDate()+off);const p=planFor(d);const items=[...p.a.map(x=>[x,'today']),...EVERY.map(x=>[x,'every'])];
 const done=items.filter((_,j)=>S.done['d:'+p.k+':'+j]).length;const pct=Math.round(done/items.length*100);
 const post=p.post&&typeof POSTS!=='undefined'?POSTS.find(x=>x.id===p.post):null;
 const label=off===0?'Today':off===1?'Tomorrow':off===-1?'Yesterday':d.toLocaleDateString('en-AU',{weekday:'long'});
 host.innerHTML=`<div class="dp-head"><button class="btn ghost dp-nav" data-dnav="-1" aria-label="Previous day">‹</button>
  <div><div class="dp-day">${label} · ${d.toLocaleDateString('en-AU',{day:'numeric',month:'short'})}</div><div class="dp-title">${E(p.t)}</div></div>
  <button class="btn ghost dp-nav" data-dnav="1" aria-label="Next day">›</button></div>
  <div class="meter"><i style="width:${pct}%"></i></div><div class="note">${done}/${items.length} done${off===0&&streak()>0?` · 🔥 ${streak()}-day streak`:''}</div>
  <ul class="todo" style="margin-top:8px">${items.map(([x,kind],j)=>{const id='d:'+p.k+':'+j;return `${j===p.a.length&&p.a.length?'<li class="dp-sep">Every day</li>':''}<li class="${S.done[id]?'isdone':''}">${chk(id)}<span>${E(x)}</span></li>`}).join('')}</ul>
  ${post&&post.cap?`<div class="row"><button class="btn ig" data-copy="${post.id}">Copy today's caption</button></div>`:''}
  ${off!==0?'<div class="row"><button class="btn ghost" data-dnav="0">Back to today</button></div>':''}`;
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-dnav]');if(!b)return;const v=+b.dataset.dnav;off=v===0?0:off+v;renderDaily();});
})();

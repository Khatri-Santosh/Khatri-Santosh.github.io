# Calendar (.ics) files with a 45-minute reminder, for the GitHub app
import re,datetime as dt,os
def tms(s):
    out=[]
    for h,m,ap in re.findall(r'(\d{1,2})(?::(\d{2}))?\s*(am|pm)',s or '',re.I):
        H=int(h)%12+(12 if ap.lower()=='pm' else 0); out.append(H*60+int(m or 0))
    return out
def esc(s): return (s or '').replace('\\','\\\\').replace(';','\\;').replace(',','\\,').replace('\n','\\n')
def fold(line):
    b=line.encode(); out=[]
    while len(b)>73:
        cut=73
        while (b[cut]&0xC0)==0x80: cut-=1
        out.append(b[:cut].decode()); b=b[cut:]
    out.append(b.decode()); return '\r\n '.join(out)
def stamp(d,mins): return (dt.datetime.combine(d,dt.time())+dt.timedelta(minutes=mins)).strftime('%Y%m%dT%H%M%S')
def vevent(uid,title,start,end_date,time,place,desc,url='',rrule='',exdates=()):
    t=tms(time); L=['BEGIN:VEVENT',f'UID:{uid}@freedom-fighters',f'DTSTAMP:{dt.datetime.utcnow().strftime("%Y%m%dT%H%M%SZ")}',f'SUMMARY:{esc(title)}']
    if t:
        st=t[0]; en=t[1] if len(t)>1 and t[1]>st else st+120
        L+= [f'DTSTART:{stamp(start,st)}',f'DTEND:{stamp(start,en)}']
        trig='-PT45M'; msg=f'{title} starts in 45 minutes'
    else:
        L+= [f'DTSTART;VALUE=DATE:{start:%Y%m%d}',f'DTEND;VALUE=DATE:{(end_date or start)+dt.timedelta(days=1):%Y%m%d}']
        trig='-PT15H'; msg=f'{title} is tomorrow'
    if rrule: L.append('RRULE:'+rrule)
    if rrule and t:
        for x in exdates: L.append('EXDATE:'+stamp(dt.date.fromisoformat(x),t[0]))
    if place: L.append('LOCATION:'+esc(place))
    if desc: L.append('DESCRIPTION:'+esc(desc))
    if url: L.append('URL:'+url)
    L+=['BEGIN:VALARM','ACTION:DISPLAY',f'DESCRIPTION:{esc(msg)}',f'TRIGGER:{trig}','END:VALARM','END:VEVENT']
    return L
def cal(evs,name):
    L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Freedom Fighters//Upcoming Events//EN','CALSCALE:GREGORIAN','METHOD:PUBLISH',f'X-WR-CALNAME:{esc(name)}']
    for e in evs: L+=e
    L.append('END:VCALENDAR'); return '\r\n'.join(fold(x) for x in L)+'\r\n'
DAYS=['MO','TU','WE','TH','FR','SA','SU']
def build(S,out,site):
    os.makedirs(out,exist_ok=True); today=dt.date.today(); allv=[]
    pd=lambda s:dt.date.fromisoformat(s)
    for w in S.get('weekly',[]):
        dow=(int(w['dow'])+6)%7  # JS Sunday=0 -> Python Monday=0
        d=today
        while True:
            last=(d+dt.timedelta(days=7)).month!=d.month
            if d.weekday()==dow and not (w.get('skipLast') and last) and d.isoformat() not in w.get('skip',[]): break
            d+=dt.timedelta(days=1)
        rr=f'FREQ=MONTHLY;BYDAY={DAYS[dow]};BYSETPOS=1,2,3,-2' if w.get('skipLast') else f'FREQ=WEEKLY;BYDAY={DAYS[dow]}'
        desc='\n'.join(filter(None,[('Dress: '+w['dress']) if w.get('dress') else '',*w.get('about',[]),('Zoom: '+w['zoom']) if w.get('zoom') else '','More: '+site]))
        v=vevent('w-'+w['id'],w['title'],d,None,w['time'],w.get('place',''),desc,w.get('zoom') or site,rr,w.get('skip',[]))
        open(out+w['id']+'.ics','w',newline='').write(cal([v],w['title'])); allv.append(v)
    for e in S['events']:
        if e.get('span'): continue
        v=vevent('e-'+e['id'],e['title'],pd(e['date']),pd(e['end']) if e.get('end') else None,e.get('time',''),e.get('place',''),'\n'.join(filter(None,[e.get('note',''),'More: '+site])),site)
        open(out+e['id']+'.ics','w',newline='').write(cal([v],e['title']))
        if (e.get('end') or e['date'])>=today.isoformat(): allv.append(v)
    allv+=kianniny(S,out,site)
    open(out+'all.ics','w',newline='').write(cal(allv,'Freedom Fighters events'))

def kianniny(S,out,site):
    p=S.get('promo') or {}
    if not p.get('qStart'): return []
    qs=dt.date.fromisoformat(p['qStart']); qe=dt.date.fromisoformat(p['qEnd']); today=dt.date.today()
    start=max(qs,today); crit=' | '.join(p.get('criteria',[]))
    vs=[]
    for hh,title,msg in [(7,'🔥 Good morning, fighter — Fight for Kianniny!','Today counts. Lock in your PV + 2MG1 and get one step closer to Kianniny.')]:
        L=['BEGIN:VEVENT',f'UID:kian-daily-{hh}@freedom-fighters',f'DTSTAMP:{dt.datetime.utcnow().strftime("%Y%m%dT%H%M%SZ")}',f'SUMMARY:{esc(title)}',
           f'DTSTART:{start:%Y%m%d}T{hh:02d}0000',f'DTEND:{start:%Y%m%d}T{hh:02d}1000',f'RRULE:FREQ=DAILY;UNTIL={qe:%Y%m%d}T235959',
           'DESCRIPTION:'+esc(msg+'\n'+crit+'\n'+site),'URL:'+site,
           'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+esc(title),'TRIGGER:PT0M','END:VALARM','END:VEVENT']
        vs.append(L)
    open(out+'kianniny.ics','w',newline='').write(cal(vs,'Fight for Kianniny'))
    return vs

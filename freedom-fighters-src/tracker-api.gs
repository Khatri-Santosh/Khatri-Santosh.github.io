/**
 * Kianniny tracker — backend for the Freedom Fighters app
 * Paste into: Kianniny tracker sheet → Extensions → Apps Script.
 * Deploy → New deployment → Web app → Execute as: Me · Who has access: Anyone → copy the URL.
 *
 * Members add/update their own row from the app. Only someone with the PIN can mark "Verified".
 * CHANGE THE PIN BELOW before deploying, and share it only with uplines.
 */
const SHEET_ID = '182a3W2WIBLTMVn9cq2-9g_5mN5w9NMcp883oHCyBEOs';
const PIN = 'CHANGE-ME';            // ← set your own upline PIN
const FIRST = 6, LAST = 105;        // data rows on the Tracker tab
const OK = ['✅', '❌', ''];

function sheet_() { return SpreadsheetApp.openById(SHEET_ID).getSheetByName('Tracker'); }
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function isExample_(n) { return /^example/i.test(String(n)); }

// GET → current list for the app
function doGet() {
  const v = sheet_().getRange(FIRST, 1, LAST - FIRST + 1, 13).getDisplayValues();
  const rows = v.filter(r => r[0] && !isExample_(r[0])).map(r => ({
    n: r[0], t: r[1], m: [r[3], r[4], r[5], r[6], r[7], r[8]],
    d: Number(r[9]) || 0, v: r[10] === 'Verified', s: r[11]
  }));
  return out_({ rows: rows, at: new Date().toISOString() });
}

// POST {a:'save', n, t, m:[6]}  or  {a:'verify', n, pin, v:true/false}
function doPost(e) {
  const lock = LockService.getScriptLock(); lock.tryLock(8000);
  try {
    const d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const name = String(d.n || '').trim().slice(0, 60);
    if (!name || isExample_(name)) return out_({ ok: false });
    const sh = sheet_();
    const names = sh.getRange(FIRST, 1, LAST - FIRST + 1, 1).getValues().map(r => String(r[0]).trim().toLowerCase());
    let idx = names.indexOf(name.toLowerCase());

    if (d.a === 'verify') {
      if (String(d.pin) !== PIN || idx < 0) return out_({ ok: false });
      sh.getRange(FIRST + idx, 11).setValue(d.v ? 'Verified' : 'Not yet');
      return out_({ ok: true });
    }
    if (d.a === 'save') {
      if (idx < 0) {                                   // new member → first empty row (or replace the example)
        idx = names.findIndex((n, i) => !n || isExample_(sh.getRange(FIRST + i, 1).getValue()));
        if (idx < 0) return out_({ ok: false, full: true });
        sh.getRange(FIRST + idx, 1).setValue(name);
        sh.getRange(FIRST + idx, 11).setValue('');
        sh.getRange(FIRST + idx, 13).setValue('');
      }
      const t = d.t === 'Couple' ? 'Couple' : 'Single';
      const m = (d.m || []).slice(0, 6).map(x => OK.indexOf(x) >= 0 ? x : '');
      while (m.length < 6) m.push('');
      sh.getRange(FIRST + idx, 2).setValue(t);
      sh.getRange(FIRST + idx, 4, 1, 6).setValues([m]);
      return out_({ ok: true });
    }
    return out_({ ok: false });
  } finally { lock.releaseLock(); }
}

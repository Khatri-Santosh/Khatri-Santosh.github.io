/**
 * Eagle (FF Objection Coach) — learning inbox
 * Paste into: Q&A sheet → Extensions → Apps Script. Deploy → Web app (Execute as: Me, Access: Anyone).
 *
 * Creates three tabs (added after your Q&A tab, which must stay first):
 *  - "New questions"  every question typed into Eagle; NEEDS ANSWER = Eagle had no answer
 *  - "Feedback"       👍 / 👎 on each answer
 *  - "Learned links"  when Eagle missed a question and the member then picked the right topic
 *                     → add the question's words to that topic's Keywords so everyone benefits
 */
const SHEET_ID = '1_2XqvnYJD_7UI-DZlvpvNKl_gQ9JexwpM2d_TuoIhz4';

const TABS = {
  q:     ['New questions', ['Time', 'Question asked', 'Eagle answered with', 'Status']],
  fb:    ['Feedback',      ['Time', 'Question', 'Topic shown', 'Rating']],
  learn: ['Learned links', ['Time', 'Question typed', 'Topic the member chose', 'Added to keywords?']],
};

function tab_(ss, type) {
  const [name, header] = TABS[type];
  let sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name, ss.getSheets().length);   // always after the Q&A tab
    sh.appendRow(header);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, header.length).setFontWeight('bold');
  }
  return sh;
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.tryLock(5000);
  try {
    const d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const type = TABS[d.t] ? d.t : 'q';
    const q = String(d.q || '').trim().slice(0, 300);
    const m = String(d.m || '').slice(0, 150);
    if (!q) return ContentService.createTextOutput('empty');
    const sh = tab_(SpreadsheetApp.openById(SHEET_ID), type);
    if (type === 'q')     sh.appendRow([new Date(), q, m || '— no match —', m ? 'Answered' : 'NEEDS ANSWER']);
    if (type === 'fb')    sh.appendRow([new Date(), q, m, d.v === 'up' ? '👍 Helpful' : '👎 Not helpful']);
    if (type === 'learn') sh.appendRow([new Date(), q, m, 'No']);
    return ContentService.createTextOutput('ok');
  } finally {
    lock.releaseLock();
  }
}

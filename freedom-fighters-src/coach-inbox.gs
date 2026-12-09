/**
 * FF Objection Coach — "New questions" inbox
 * Paste into: Q&A sheet → Extensions → Apps Script. Deploy as Web app.
 * Every question a member asks in the Coach is added to the "New questions" tab.
 * Questions the Coach couldn't answer are marked NEEDS ANSWER.
 */
const SHEET_ID = '1_2XqvnYJD_7UI-DZlvpvNKl_gQ9JexwpM2d_TuoIhz4';
const TAB = 'New questions';

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.tryLock(5000);
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const question = String(data.q || '').trim().slice(0, 300);
    if (!question) return ContentService.createTextOutput('empty');
    const matched = String(data.m || '').slice(0, 150);

    const ss = SpreadsheetApp.openById(SHEET_ID);
    let sh = ss.getSheetByName(TAB);
    if (!sh) {
      sh = ss.insertSheet(TAB);                       // added at the end, so the Q&A tab stays first
      sh.appendRow(['Time', 'Question asked', 'Coach answered with', 'Status']);
      sh.setFrozenRows(1);
      sh.getRange('A1:D1').setFontWeight('bold');
    }
    sh.appendRow([new Date(), question, matched || '— no match —', matched ? 'Answered' : 'NEEDS ANSWER']);
    return ContentService.createTextOutput('ok');
  } finally {
    lock.releaseLock();
  }
}

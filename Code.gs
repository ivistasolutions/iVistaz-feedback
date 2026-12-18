/**
 * iVistaz AI Creative Cup – feedback backend (Google Apps Script).
 * The survey and dashboard pages are hosted elsewhere (e.g. DigitalOcean).
 * This script only:
 *   - doPost: receives a survey submission and adds it as a row in the Google Doc table
 *   - doGet:  returns all rows as JSON for the dashboard (needs ?key=DASHBOARD_KEY)
 */

// ===== SETTINGS =====
const DOC_ID = '1ZbfHG5nbZcwPj5q6odghF8Wvy26R2i-y0dR6j6vjUB8';   // "iVistaz Feedback" Google Doc
const DASHBOARD_KEY = 'change-me-ivistaz-2026';                    // password for the dashboard – change this!
const COLUMNS = ['submittedAt','name','team','q1','q2','q3','q4','q5','q6','q7','q8','q9'];
const HEADINGS = ['Submitted at','Name','Team',
  'Q1 Enjoyment','Q2 Theme landed','Q3 In control','Q4 AI confidence','Q5 Clarity','Q6 Do it again',
  'Q7 What I learned','Q8 Improvements','Q9 Other suggestions'];
const SCORE_COLS = /^q[1-6]$/;
const TIMEZONE = 'Asia/Kolkata';

// ===== DOC TABLE =====
/** Finds the responses table in the Doc (first cell = "Submitted at"), or creates it. */
function table_(doc) {
  const body = doc.getBody();
  const tables = body.getTables();
  for (let i = 0; i < tables.length; i++) {
    const t = tables[i];
    if (t.getNumRows() > 0 && t.getCell(0, 0).getText().trim() === HEADINGS[0]) return t;
  }
  body.appendParagraph('Feedback responses').setHeading(DocumentApp.ParagraphHeading.HEADING2);
  const t = body.appendTable([HEADINGS]);
  for (let c = 0; c < HEADINGS.length; c++) {
    const cell = t.getRow(0).getCell(c);
    cell.editAsText().setBold(true);
    cell.setBackgroundColor('#F7B5B6');
  }
  return t;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// ===== SURVEY POSTS HERE =====
function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return json_({ ok: false, error: 'Bad data' }); }

  const row = [];
  for (const c of COLUMNS) {
    let v = d[c];
    if (c === 'submittedAt') { row.push(Utilities.formatDate(new Date(), TIMEZONE, 'yyyy-MM-dd HH:mm')); continue; }
    if (SCORE_COLS.test(c)) {
      if (v === '' || v == null || isNaN(Number(v))) return json_({ ok: false, error: 'Missing score ' + c });
      row.push(String(Math.max(0, Math.min(10, Math.round(Number(v))))));
      continue;
    }
    row.push((v == null ? '' : String(v)).trim().slice(0, 2000));
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const doc = DocumentApp.openById(DOC_ID);
    const tr = table_(doc).appendTableRow();
    row.forEach(v => tr.appendTableCell(v));
    doc.saveAndClose();
  } finally {
    lock.releaseLock();
  }
  return json_({ ok: true });
}

// ===== DASHBOARD READS HERE (?key=...) =====
function doGet(e) {
  if (!e || !e.parameter || e.parameter.key !== DASHBOARD_KEY) return json_({ error: 'Not authorised' });
  const t = table_(DocumentApp.openById(DOC_ID));
  const rows = [];
  for (let r = 1; r < t.getNumRows(); r++) {
    const tr = t.getRow(r), o = {};
    for (let c = 0; c < COLUMNS.length && c < tr.getNumCells(); c++) o[COLUMNS[c]] = tr.getCell(c).getText();
    rows.push(o);
  }
  return json_(rows);
}

/** Run once from the editor: approves permissions and creates the table in the Doc. */
function setup() {
  const doc = DocumentApp.openById(DOC_ID);
  table_(doc);
  doc.saveAndClose();
  Logger.log('Ready: ' + doc.getUrl());
}

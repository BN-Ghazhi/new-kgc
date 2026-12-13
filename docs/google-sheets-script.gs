/**
 * Kingdom Grace Chapel: website form submissions to Google Sheets.
 *
 * SETUP (about 5 minutes, done once by whoever owns the church's Google account)
 * -----------------------------------------------------------------------------
 * 1. Create a new Google Sheet, e.g. "KGC Website Submissions".
 * 2. In the sheet: Extensions > Apps Script. Delete the sample code and paste
 *    this whole file in.
 * 3. Change SECRET below to a long random phrase. Use the SAME value for
 *    GOOGLE_SHEETS_WEBHOOK_SECRET in the website's environment variables.
 * 4. Click Deploy > New deployment > Select type: Web app.
 *      Execute as:     Me
 *      Who has access: Anyone
 *    Click Deploy and approve the permissions it asks for.
 * 5. Copy the Web app URL (ends in /exec). That is GOOGLE_SHEETS_WEBHOOK_URL.
 *
 * Each form gets its own tab ("Event Registrations", "Membership",
 * "Contact Messages", "Testimonies", "Ministry Sign-ups"), created
 * automatically with a header row on the first submission.
 *
 * If you edit this script later, use Deploy > Manage deployments > Edit >
 * Version: New version, so the URL stays the same.
 */

const SECRET = "CHANGE-ME-to-a-long-random-phrase";

const ALLOWED_TABS = ["Event Registrations", "Membership", "Contact Messages", "Testimonies", "Ministry Sign-ups"];

function doPost(e) {
  try {
    const payload = JSON.parse(e.postData.contents);
    if (payload.secret !== SECRET) return json({ ok: false, error: "unauthorised" });
    if (ALLOWED_TABS.indexOf(payload.tab) === -1) return json({ ok: false, error: "unknown tab" });

    const row = payload.row || {};
    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const ss = SpreadsheetApp.getActiveSpreadsheet();
      let sheet = ss.getSheetByName(payload.tab);
      if (!sheet) {
        sheet = ss.insertSheet(payload.tab);
        sheet.appendRow(Object.keys(row));
        sheet.setFrozenRows(1);
        sheet.getRange(1, 1, 1, Object.keys(row).length).setFontWeight("bold");
      }

      // Match values to the existing header row; add columns for new fields.
      const lastCol = Math.max(sheet.getLastColumn(), 1);
      const headers = sheet.getRange(1, 1, 1, lastCol).getValues()[0].filter(String);
      Object.keys(row).forEach(function (key) {
        if (headers.indexOf(key) === -1) {
          headers.push(key);
          sheet.getRange(1, headers.length).setValue(key).setFontWeight("bold");
        }
      });
      sheet.appendRow(headers.map(function (h) { return row[h] == null ? "" : String(row[h]); }));
    } finally {
      lock.releaseLock();
    }
    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  }
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

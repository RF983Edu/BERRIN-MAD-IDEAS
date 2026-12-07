/**
 * Berrin Mad Ideas — enquiry receiver
 * Deploy as a Google Apps Script Web App connected to a private Google Sheet.
 * Do not publish the spreadsheet or place credentials in the website.
 */
const SHEET_NAME = "Enquiries";

function doPost(e) {
  try {
    const p = (e && e.parameter) || {};
    // Quietly ignore bot submissions that fill the hidden honeypot.
    if (String(p.website || "").trim()) {
      return output_("ok");
    }

    const name = clean_(p.name, 80);
    const email = clean_(p.email, 120);
    const business = clean_(p.business, 100);
    const service = clean_(p.service, 80);
    const timeline = clean_(p.timeline, 60);
    const details = clean_(p.details, 1500);

    if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !service || details.length < 10) {
      return output_("invalid");
    }

    // Basic per-email daily limit to reduce accidental repeats and simple spam.
    const cache = CacheService.getScriptCache();
    const key = "daily_" + Utilities.base64EncodeWebSafe(email.toLowerCase()).slice(0, 80);
    const count = Number(cache.get(key) || 0);
    if (count >= 3) return output_("limit");
    cache.put(key, String(count + 1), 86400);

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME)
        || SpreadsheetApp.getActiveSpreadsheet().insertSheet(SHEET_NAME);
      if (sheet.getLastRow() === 0) {
        sheet.appendRow(["Received at", "Name", "Email", "Business / project", "Service", "Timeline", "Project details"]);
        sheet.setFrozenRows(1);
      }
      sheet.appendRow([new Date(), safeCell_(name), safeCell_(email), safeCell_(business), safeCell_(service), safeCell_(timeline), safeCell_(details)]);
    } finally {
      lock.releaseLock();
    }
    return output_("ok");
  } catch (err) {
    console.error(err);
    return output_("error");
  }
}

function safeCell_(value) {\n  const text = String(value || "");\n  return /^[=+\\-@\\t\\r]/.test(text) ? "'"+text : text;\n}\n\nfunction clean_(value, maxLength) {
  return String(value || "").replace(/[\u0000-\u001F\u007F]/g, " ").trim().slice(0, maxLength);
}

function output_(status) {
  return ContentService.createTextOutput(status).setMimeType(ContentService.MimeType.TEXT);
}

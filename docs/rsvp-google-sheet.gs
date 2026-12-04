/**
 * Google Apps Script: receives RSVPs from api/rsvp.js and appends them to the Sheet.
 * Paste this into the Sheet "RSVP · Urielle & Christel" via Extensions > Apps Script.
 *
 * Security: the web app URL must be public ("Anyone") so Vercel can reach it.
 * To stop strangers who find the URL from writing rows, every request must carry
 * a shared secret that only Vercel and this script know:
 *   Apps Script: Project Settings (gear) > Script properties > RSVP_SECRET = <long random string>
 *   Vercel:      Settings > Environment Variables > RSVP_SECRET = <the same string>
 */
const HEADERS = ["Reçu le", "Nom", "Email", "Présence", "Personnes", "Restrictions alimentaires", "Message"];

function doPost(e) {
  const data = JSON.parse(e.postData.contents);

  const secret = PropertiesService.getScriptProperties().getProperty("RSVP_SECRET");
  if (!secret || data.secret !== secret) {
    return json({ ok: false, error: "unauthorized" });
  }

  // Two guests submitting at the same second must not overwrite each other's row.
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);
    sheet.appendRow([
      new Date(data.receivedAt),
      data.name,
      data.email,
      data.attending === "yes" ? "Oui" : "Non",
      data.guests,
      data.dietary || "",
      data.message || "",
    ]);
  } finally {
    lock.releaseLock();
  }
  return json({ ok: true });
}

// Lets you open the URL in a browser to check the deployment is alive.
function doGet() {
  return json({ ok: true, service: "rsvp" });
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

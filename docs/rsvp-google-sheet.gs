/**
 * Google Apps Script that receives RSVPs and appends them to a Google Sheet.
 *
 * Setup (5 minutes):
 * 1. Create a Google Sheet. Row 1 headers:
 *    receivedAt | name | email | attending | guests | dietary | message
 * 2. Extensions > Apps Script. Paste this file, save.
 * 3. Deploy > New deployment > type "Web app".
 *    Execute as: Me. Who has access: Anyone.
 * 4. Copy the Web app URL (https://script.google.com/macros/s/.../exec).
 * 5. In Vercel: Project > Settings > Environment Variables
 *    Name: RSVP_WEBHOOK_URL   Value: that URL   Environments: Production + Preview
 * 6. Redeploy (env vars only apply to NEW deployments).
 */
function doPost(e) {
  const data = JSON.parse(e.postData.contents);
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  sheet.appendRow([
    data.receivedAt,
    data.name,
    data.email,
    data.attending,
    data.guests,
    data.dietary,
    data.message,
  ]);
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}

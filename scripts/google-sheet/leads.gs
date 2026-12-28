/**
 * Atmosfere website enquiries -> this Google Sheet.
 *
 * Every time the consultation form on atmosfere.in is submitted, the website
 * sends the same details here and this script adds them as one new row.
 *
 * Where this goes: open the Google Sheet, then Extensions > Apps Script,
 * replace whatever is there with this file, and deploy it as a Web app
 * (Execute as: Me, Who has access: Anyone). The Web app URL is then saved in
 * Vercel as LEAD_SHEET_URL.
 */

var HEADERS = [
  "Date & Time",
  "Enquiry For",
  "Name",
  "Number",
  "Area",
  "Location",
  "Project Type",
  "Photos",
  "Photo Links",
  "Page",
];
var WIDTHS = [170, 170, 180, 150, 150, 220, 120, 190, 420, 260];

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var data = JSON.parse(e.postData.contents);
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    setUpSheet_(sheet);

    var photos = data.photos || [];
    var values = [
      new Date(),
      data.vertical,
      data.name,
      data.phone,
      data.area,
      data.location,
      data.type,
      data.photoNote || (photos.length ? String(photos.length) : "None"),
      photos.join("\n"),
      data.page,
    ].map(asText_);

    // Each cell is plain text, so numbers, "+91" and anything typed into the
    // form stay exactly as written and are never read as a formula.
    var row = sheet.getLastRow() + 1;
    var range = sheet.getRange(row, 1, 1, HEADERS.length);
    range.setNumberFormat("@");
    sheet.getRange(row, 1).setNumberFormat("dd mmm yyyy, hh:mm am/pm");
    range.setValues([values]);
    range.setVerticalAlignment("top").setWrap(true);

    return reply_({ ok: true, row: row });
  } catch (error) {
    return reply_({ ok: false, error: String(error) });
  } finally {
    lock.releaseLock();
  }
}

// Opening the Web app URL in a browser shows this, to confirm it is live.
function doGet() {
  return reply_({ ok: true, message: "Atmosfere lead sheet is connected." });
}

// Writes the heading row once, on the first enquiry.
function setUpSheet_(sheet) {
  if (sheet.getRange(1, 1).getValue() === HEADERS[0]) return;
  sheet.getParent().setSpreadsheetTimeZone("Asia/Kolkata");
  if (sheet.getLastRow() > 0) sheet.insertRowBefore(1);
  sheet
    .getRange(1, 1, 1, HEADERS.length)
    .setNumberFormat("@")
    .setValues([HEADERS])
    .setFontWeight("bold")
    .setBackground("#2b2825")
    .setFontColor("#f7f4ef")
    .setVerticalAlignment("middle");
  sheet.setFrozenRows(1);
  sheet.setRowHeight(1, 34);
  for (var i = 0; i < WIDTHS.length; i++) sheet.setColumnWidth(i + 1, WIDTHS[i]);
}

function asText_(value) {
  if (value instanceof Date) return value;
  var text = value == null ? "" : String(value);
  return text.charAt(0) === "=" ? " " + text : text;
}

function reply_(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(
    ContentService.MimeType.JSON
  );
}

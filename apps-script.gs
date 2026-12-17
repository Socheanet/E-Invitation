// Google Apps Script for the wedding RSVP  (paste into: your Google Sheet -> Extensions -> Apps Script)
// Deploy -> New deployment -> Web app -> Execute as: Me, Who has access: Anyone -> copy the /exec URL into config.js (RSVP_URL)
function doGet(e) {
  var p = e.parameter || {};
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName('RSVP') || ss.getSheets()[0];
  var map = {name:['ឈ្មោះ','name'], guests:['ចំនួនភ្ញៀវ','guests'], attend:['ការចូលរួម','attendance','status'],
             msg:['សារជូនពរ','wishes','message'], time:['ពេលវេលា','time','timestamp','date']};
  function safe(v){ v = String(v||'').slice(0,300); return /^[=+\-@]/.test(v) ? "'" + v : v; }

  // 1) Public wishes wall: returns only name + wish text
  if (p.action === 'wishes') {
    var out = [];
    if (sh.getLastRow() > 1) {
      var H = sh.getRange(1,1,1,sh.getLastColumn()).getValues()[0].map(function(h){return String(h).trim().toLowerCase();});
      var iN = -1, iM = -1;
      H.forEach(function(h,i){ if (map.name.indexOf(h) > -1) iN = i; if (map.msg.indexOf(h) > -1) iM = i; });
      if (iM > -1) {
        var n = Math.min(sh.getLastRow()-1, 200);
        var vals = sh.getRange(sh.getLastRow()-n+1, 1, n, sh.getLastColumn()).getValues().reverse();
        vals.forEach(function(r){ var m = String(r[iM]||'').trim(); if (m) out.push({name: iN > -1 ? String(r[iN]) : '', msg: m}); });
      }
    }
    return ContentService.createTextOutput(JSON.stringify({wishes: out.slice(0,60)})).setMimeType(ContentService.MimeType.JSON);
  }

  // 2) Save an RSVP row
  var lock = LockService.getScriptLock(); lock.waitLock(10000);
  if (sh.getLastRow() === 0) sh.appendRow(['ឈ្មោះ','ចំនួនភ្ញៀវ','ការចូលរួម','សារជូនពរ','ពេលវេលា']);
  var H2 = sh.getRange(1,1,1,Math.max(1,sh.getLastColumn())).getValues()[0];
  var hit = false;
  var row = H2.map(function(h){
    var k = String(h).trim().toLowerCase();
    for (var key in map) if (map[key].indexOf(k) > -1) { hit = true; return key === 'time' ? new Date() : safe(p[key]); }
    return '';
  });
  if (!hit) row = [safe(p.name), safe(p.guests), safe(p.attend), safe(p.msg), new Date()];
  if (p.name) sh.appendRow(row);
  lock.releaseLock();
  return HtmlService.createHtmlOutput('<meta name="viewport" content="width=device-width,initial-scale=1"><body style="font-family:serif;text-align:center;padding:48px;background:#f3e8fa;color:#5a3a82"><h2>អរគុណ / Thank you!</h2><p>Your RSVP has been received.</p></body>');
}

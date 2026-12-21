// Recebe o briefing do formulário e grava uma linha por envio na planilha ativa.
// Cole em Extensões > Apps Script da planilha e implante como "App da Web" (acesso: Qualquer pessoa).
function doPost(e) {
  const aba = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  const dados = e.parameter || {};
  delete dados._subject;
  let cab = aba.getLastRow() ? aba.getRange(1, 1, 1, aba.getLastColumn()).getValues()[0] : [];
  if (!cab.length || cab[0] === '') { cab = Object.keys(dados); aba.appendRow(cab); }
  Object.keys(dados).forEach(k => { if (cab.indexOf(k) === -1) { cab.push(k); aba.getRange(1, cab.length).setValue(k); } });
  aba.appendRow(cab.map(k => dados[k] || ''));
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}

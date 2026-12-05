/** Optional Google Form for exit tickets (students who cannot use the website). Responses land in the Exit Tickets tab. */

function createExitForm() {
  var form = FormApp.create('CME392 Exit ticket');
  form.setDescription('Two minutes at the end of the class. Tell me what was clear and what was not. You may write in English, Tamil or Thanglish. தமிழிலும் எழுதலாம்.');
  form.addTextItem().setTitle('Register number').setRequired(true)
    .setValidation(FormApp.createTextValidation().setHelpText('Digits only').requireTextMatchesPattern('[0-9]{8,14}').build());
  form.addTextItem().setTitle('Session number').setRequired(true)
    .setValidation(FormApp.createTextValidation().setHelpText('A number from 1 to 99').requireNumberBetween(1, 99).build());
  form.addScaleItem().setTitle('How well did you understand today? (1 = not at all, 5 = very well)').setBounds(1, 5).setRequired(true);
  form.addParagraphTextItem().setTitle('The muddiest point: what is still unclear?');
  form.addParagraphTextItem().setTitle('Any other comment');
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'onExitFormSubmit') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('onExitFormSubmit').forForm(form).onFormSubmit().create();
  var url = form.getPublishedUrl();
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(TAB.SETTINGS), vals = sh.getRange(1, 1, sh.getLastRow(), 1).getValues();
  for (var i = 0; i < vals.length; i++) if (String(vals[i][0]).trim() === 'Exit form link') sh.getRange(i + 1, 2).setValue(url);
  SpreadsheetApp.getUi().alert('Exit ticket form created. Share this link with students:\n\n' + url + '\n\nThe first time, Google asks you to authorise the script.');
}

/** Installable form-submit trigger: copies one response into the Exit Tickets tab. */
function onExitFormSubmit(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    var a = {};
    e.response.getItemResponses().forEach(function (r) { a[r.getItem().getTitle().slice(0, 12)] = String(r.getResponse()); });
    var ss = SpreadsheetApp.getActiveSpreadsheet(), reg = String(a['Register num'] || '').trim();
    var raw = rosterRaw_(ss, reg), note = '';
    if (raw === null) { raw = reg; note = '[not on Roster] '; }
    var sh = ss.getSheetByName(TAB.EXIT), row = nextRow_(sh, 1);
    sh.getRange(row, 1, 1, 6).setValues([[stamp_(), raw, clampInt_(a['Session num'], 1, 99), clampInt_(a['How well did'], 1, 5),
      cleanText_(a['The muddiest'], 300), note + cleanText_(a['Any other co'], 500)].map(plain_)]);
  } finally {
    lock.releaseLock();
  }
}

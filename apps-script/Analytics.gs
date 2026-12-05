/** Question analysis and the weekly summary e-mail to the faculty. */

function toDate_(v) {
  if (v instanceof Date) return v;
  var d = new Date(String(v).replace(' ', 'T'));
  return isNaN(d) ? null : d;
}

/** Item Analysis tab: how often each question was answered correctly. IDs match the quiz data files on the website. */
function refreshItemAnalysis() {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), it = ss.getSheetByName(TAB.ITEM);
  if (!it || it.getLastRow() < 2) { SpreadsheetApp.getUi().alert('No question results yet. Students must play quizzes with the web connection on.'); return; }
  var rows = analyseItems_(it.getRange(2, 1, it.getLastRow() - 1, 4).getValues());
  var an = ensureTab_(ss, TAB.ITEM_AN, ['Question ID', 'Attempts', 'Correct', '% correct', 'Flag']);
  an.getRange(2, 1, Math.max(an.getLastRow(), 2), 5).clearContent();
  if (rows.length) an.getRange(2, 1, rows.length, 5).setValues(rows);
  an.getRange(2, 4, Math.max(rows.length, 1), 1).setNumberFormat('0%');
  SpreadsheetApp.getUi().alert('Question analysis updated for ' + rows.length + ' question(s). Hardest are at the top.');
}

/** Pure function: rows of [timestamp, quizId, questionId, correct] to sorted [id, attempts, correct, share, flag]. */
function analyseItems_(vals) {
  var by = {};
  vals.forEach(function (r) {
    var id = Number(r[2]); if (!id) return;
    if (!by[id]) by[id] = {n: 0, c: 0};
    by[id].n++; if (Number(r[3]) === 1) by[id].c++;
  });
  return Object.keys(by).map(function (k) {
    var o = by[k], share = o.c / o.n, flag = '';
    if (o.n < 5) flag = 'Too few attempts';
    else if (share < 0.3) flag = 'Check the answer key, or teach again';
    else if (share < 0.5) flag = 'Hard';
    else if (share > 0.9) flag = 'Easy';
    return [Number(k), o.n, o.c, share, flag];
  }).sort(function (a, b) { return (a[4] === 'Too few attempts') - (b[4] === 'Too few attempts') || a[3] - b[3]; });
}

function buildDigest_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), now = new Date(), since = new Date(now.getTime() - 7 * 864e5), L = [];
  var roster = ss.getSheetByName(TAB.ROSTER).getRange(FIRST_ROW, 1, ROSTER_LAST - FIRST_ROW + 1, 1).getValues()
    .filter(function (r) { return String(r[0]).trim(); }).length;
  // quizzes
  var q = ss.getSheetByName(TAB.QUIZ), nq = Math.max(0, q.getLastRow() - FIRST_ROW + 1), weekN = 0, weekWho = {}, everWho = {};
  if (nq) q.getRange(FIRST_ROW, 1, nq, 8).getValues().forEach(function (r) {
    if (!r[1]) return;
    everWho[String(r[1])] = 1;
    var d = toDate_(r[0]); if (d && d >= since) { weekN++; weekWho[String(r[1])] = 1; }
  });
  L.push('CME392 weekly summary, ' + Utilities.formatDate(now, Session.getScriptTimeZone() || 'Asia/Kolkata', 'dd MMM yyyy'));
  L.push('');
  L.push('PRACTICE AND GAME');
  L.push('This week: ' + weekN + ' attempt(s) by ' + Object.keys(weekWho).length + ' of ' + roster + ' students.');
  L.push('Ever used: ' + Object.keys(everWho).length + ' of ' + roster + ' students.');
  var top = leaderboard_('').rows.slice(0, 3).map(function (r) { return r.n + ' (' + r.p + ')'; });
  if (top.length) L.push('Leaderboard top: ' + top.join(', '));
  // hardest questions
  var it = ss.getSheetByName(TAB.ITEM);
  if (it && it.getLastRow() > 1) {
    var hard = analyseItems_(it.getRange(2, 1, it.getLastRow() - 1, 4).getValues()).filter(function (r) { return r[1] >= 5; }).slice(0, 3);
    if (hard.length) L.push('Hardest questions (ID, % correct): ' + hard.map(function (r) { return r[0] + ' (' + Math.round(r[3] * 100) + '%)'; }).join(', '));
  }
  // exit tickets
  var e = ss.getSheetByName(TAB.EXIT), ne = Math.max(0, e.getLastRow() - FIRST_ROW + 1), bySes = {}, muddy = [], sum = 0, cnt = 0;
  if (ne) e.getRange(FIRST_ROW, 1, ne, 6).getValues().forEach(function (r) {
    var d = toDate_(r[0]); if (!d || d < since) return;
    var rt = Number(r[3]); if (rt) { sum += rt; cnt++; var s = String(r[2]); bySes[s] = bySes[s] || {n: 0, t: 0}; bySes[s].n++; bySes[s].t += rt; }
    if (String(r[4]).trim()) muddy.push('Session ' + r[2] + ': ' + String(r[4]).trim());
  });
  L.push(''); L.push('EXIT TICKETS (last 7 days)');
  if (cnt) {
    L.push(cnt + ' ticket(s), average understanding ' + (sum / cnt).toFixed(1) + ' of 5.');
    var low = Object.keys(bySes).map(function (s) { return [s, bySes[s].t / bySes[s].n, bySes[s].n]; })
      .filter(function (x) { return x[2] >= 3; }).sort(function (a, b) { return a[1] - b[1]; }).slice(0, 3);
    if (low.length) L.push('Lowest sessions: ' + low.map(function (x) { return 'S' + x[0] + ' (' + x[1].toFixed(1) + ')'; }).join(', '));
    if (muddy.length) { L.push('Muddiest points to revisit:'); muddy.slice(-8).forEach(function (m) { L.push('  - ' + m); }); }
  } else L.push('No exit tickets this week.');
  // attendance
  var min = Number(getSetting_('Minimum attendance')) || 0.75, ca = ss.getSheetByName(TAB.CA), risk = [];
  if (ca) ca.getRange(FIRST_ROW, 1, ROSTER_LAST - FIRST_ROW + 1, 13).getValues().forEach(function (r) {
    if (r[0] !== '' && r[12] !== '' && Number(r[12]) < min) risk.push(r[1] + ' ' + Math.round(Number(r[12]) * 100) + '%');
  });
  L.push(''); L.push('ATTENDANCE BELOW ' + Math.round(min * 100) + '%');
  L.push(risk.length ? risk.join(', ') : 'None, or attendance not entered yet.');
  L.push(''); L.push('This message goes only to you. Student names appear above for follow-up; do not forward it.');
  return {subject: 'CME392 weekly summary', body: L.join('\n')};
}

function sendDigest() {
  var d = buildDigest_(), to = String(getSetting_('Digest email') || Session.getEffectiveUser().getEmail());
  MailApp.sendEmail(to, d.subject, d.body);
  try { SpreadsheetApp.getUi().alert('Summary sent to ' + to); } catch (e) {}
}
function scheduleDigest() {
  unscheduleDigest(true);
  ScriptApp.newTrigger('sendDigest').timeBased().onWeekDay(ScriptApp.WeekDay.MONDAY).atHour(7).create();
  SpreadsheetApp.getUi().alert('The weekly summary will be e-mailed every Monday around 7 am.');
}
function unscheduleDigest(quiet) {
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'sendDigest') ScriptApp.deleteTrigger(t); });
  if (!quiet) SpreadsheetApp.getUi().alert('The weekly summary is stopped.');
}

# CME392 register: Apps Script setup (about 15 minutes)

What it does: receives quiz results and exit tickets from the website, keeps the class leaderboard (nicknames only), analyses which questions are hardest, and e-mails you a weekly summary.

## Steps
1. Upload `CME392_PGED_Course_Register_2026-27.xlsx` to Google Drive, open it, and choose File > Save as Google Sheets.
2. In the Google Sheet choose Extensions > Apps Script. Delete the sample code. Make four files and paste the matching text from this folder: `Code.gs`, `Setup.gs`, `Analytics.gs`, `ExitForm.gs`. Click Save.
3. Reload the Sheet. A **CME392** menu appears. Choose **1. Add web connection settings**, then authorise when Google asks. Note the Class code in the Settings tab (change it if you like).
4. Fill the Roster tab (register number, name, optional nickname) from row 5. Only rostered register numbers are accepted.
5. In Apps Script choose Deploy > New deployment > Web app. Execute as: **Me**. Who has access: **Anyone**. Deploy and copy the web app URL.
6. In the website file `site-config.js` set `analytics: { endpoint: "PASTE_URL_HERE", showCounter:false }` and commit. The quiz page then shows "Send my result" and the Unit I page shows "Send to my faculty".
7. Choose **2. Check setup** from the CME392 menu. Every line should say OK.
8. Optional: CME392 > Create exit ticket form (for students who prefer a form), and Schedule weekly summary.

## Attendance (added 6 Dec 2026)
1. Paste `Attendance.gs` as a new script file and replace `Setup.gs` with the new one. Save and reload the Sheet.
2. CME392 > **Attendance: set up grid and sessions**. This fills the Class Log with the 79 planned sessions plus 8 IAT periods and 10 extra periods, and builds the **Attendance** tab (the old list is renamed and hidden).
3. Edit the date or period (1 to 8) of any session in the **Class Log** (blue cells). The Attendance headings follow.
4. To take attendance: open **Attendance**, click any cell in the session column, then CME392 > **Attendance: mark all present in this column**. Change absentees to A and on-duty students to OD.
5. A session counts once any entry is made in its column and "Counts for attendance" is Yes (support sessions are No). OD counts as present. A blank in a counted session counts as absent and shows in the Unmarked column.

## Teams (added 8 Dec 2026)
1. Paste `Teams.gs` as a new script file, and replace `Code.gs` and `Setup.gs` with the new ones. Save and reload the Sheet.
2. CME392 > **Teams: add Team column and suggest mixed teams**. It adds a **Team** header in Roster column E (column D stays Remarks) and fills only empty cells with mixed-ability teams of about 4 to 5. Edit any team name by hand afterwards.
3. Deploy > Manage deployments > Edit > Version: New version > Deploy (the URL stays the same).
4. Read the team names out in class. Students type their team name once on the Team arena page (team.html).
5. Scoring: a student's points are the sum of best Game scores over the quiz sets played. Team points are the average over all members, with a non-player counting as zero, plus 10% when every member has played. Most improved compares a student's first attempt with the average of the latest two (at least 3 attempts).

## What goes where
| Website action | Sheet tab |
|---|---|
| Send my result (quiz) | Quiz Log (one row), Item Log (one row per question) |
| Send to my faculty (exit ticket) | Exit Tickets |
| Exit form (Google Form) | Exit Tickets |
| CME392 > Refresh question analysis | Item Analysis (hardest questions first) |

## Privacy and safety
- Classmates see only nicknames. Register numbers stay in the Sheet.
- A student must give the Class code and a register number that is on the Roster. Change the code to cut off old copies.
- Text is cleaned before it is written, so nothing can run as a formula. Each register number can send up to 40 times an hour.
- Question IDs in Item Analysis match the `id` values in `quiz-data-*.js` on the website.

## After a change to the script
Deploy > Manage deployments > Edit (pencil) > Version: New version > Deploy. The URL stays the same.

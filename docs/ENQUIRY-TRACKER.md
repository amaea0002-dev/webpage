# Enquiry tracker

Optional. Each registration can also be added as a row in a Google Sheet, so
the team can follow up from one list. The email to the team stays the main
record: if the sheet is down or not set up, the visitor still gets through and
the email still arrives.

It is off until both settings below are added to the website's hosting.

## Set it up

1. Create a Google Sheet in the Amaea Google Workspace account. Share it only
   with the people who handle enquiries.
2. In the sheet, choose **Extensions > Apps Script**. Replace everything in the
   editor with the script below and save.
3. Choose **Project Settings > Script Properties** and add a property named
   `SECRET`. Use a long random value from your password manager.
4. Choose **Deploy > New deployment > Web app**. Set **Execute as** to *Me* and
   **Who has access** to *Anyone*. The secret is what keeps strangers out, so
   treat it like a password. Approve Google's prompt and copy the web app
   address, which ends in `/exec`.
5. In Vercel, project `amaea.ai`, add these for Production, then redeploy:
   - `ENQUIRY_TRACKER_URL`: the web app address
   - `ENQUIRY_TRACKER_SECRET`: the same value as `SECRET`

After changing the script, use **Deploy > Manage deployments > Edit > New
version**. The address stays the same.

## The script

```javascript
const HEADINGS = ['Date', 'Source', 'Name', 'Role', 'Firm', 'Email', 'Clients', 'CRM', 'Start', 'Heard from', 'Needs', 'Message', 'Marketing consent', 'Reference', 'Status']
const FIELDS = ['date', 'source', 'name', 'role', 'firm', 'email', 'clients', 'crm', 'start', 'heard', 'needs', 'message', 'consent', 'reference', 'status']
const REFERENCE_COLUMN = FIELDS.indexOf('reference') + 1
const EMAIL_COLUMN = FIELDS.indexOf('email') + 1
const CONSENT_COLUMN = FIELDS.indexOf('consent') + 1

function doPost(event) {
  let body
  try { body = JSON.parse(event.postData.contents) } catch (error) { return answer({ ok: false, error: 'unreadable' }) }
  const secret = PropertiesService.getScriptProperties().getProperty('SECRET')
  if (!secret || !body || body.secret !== secret) return answer({ ok: false, error: 'refused' })
  if (body.unsubscribe) return unsubscribe(String(body.unsubscribe))
  const row = body.row || {}
  if (!/^AM-[A-F0-9]{12}$/.test(row.reference)) return answer({ ok: false, error: 'reference' })

  // One at a time, so two copies of the same enquiry cannot both be added.
  const lock = LockService.getScriptLock()
  if (!lock.tryLock(8000)) return answer({ ok: false, error: 'busy' })
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0]
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADINGS)
      sheet.setFrozenRows(1)
    }
    const rows = sheet.getLastRow() - 1
    const known = rows > 0 ? sheet.getRange(2, REFERENCE_COLUMN, rows, 1).getValues() : []
    if (known.some(cells => cells[0] === row.reference)) return answer({ ok: true, repeated: true })
    sheet.appendRow(FIELDS.map(field => plainText(row[field])))
    SpreadsheetApp.flush()
    return answer({ ok: true })
  } finally {
    lock.releaseLock()
  }
}

// Somebody used the unsubscribe link: mark every row with their address.
function unsubscribe(email) {
  const lock = LockService.getScriptLock()
  if (!lock.tryLock(8000)) return answer({ ok: false, error: 'busy' })
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0]
    const rows = sheet.getLastRow() - 1
    const known = rows > 0 ? sheet.getRange(2, EMAIL_COLUMN, rows, 1).getValues() : []
    let found = 0
    known.forEach((cells, index) => {
      if (String(cells[0]).trim().toLowerCase() !== email.trim().toLowerCase()) return
      sheet.getRange(index + 2, CONSENT_COLUMN, 1, 1).setValue('Unsubscribed')
      found += 1
    })
    SpreadsheetApp.flush()
    return answer(found ? { ok: true, found: found } : { ok: false, error: 'not found' })
  } finally {
    lock.releaseLock()
  }
}

// A visitor's answer must never run as a formula. A leading apostrophe tells
// Sheets to keep the value as text, and it is not shown in the cell.
function plainText(value) {
  const text = String(value === undefined || value === null ? '' : value)
  return /^[\s'"]*[=+\-@]/.test(text) ? "'" + text : text
}

function answer(result) {
  return ContentService.createTextOutput(JSON.stringify(result)).setMimeType(ContentService.MimeType.JSON)
}
```

## Good to know

- The script checks the secret before it reads or writes anything.
- A repeated reference is ignored, so a visitor who presses the button twice
  appears once.
- **Status** starts as `New`. Change it by hand as you follow up. The website
  never changes it.
- **Marketing consent** changes to `Unsubscribed` by itself when somebody uses the
  unsubscribe link. Only email people whose newest row says `Yes`. If you don't
  have the version of the script above, the website emails founders@ and asks you
  to change it by hand.
- The sheet holds personal information. The deletion rules in
  [Website operations](WEBSITE-OPERATIONS.md#data-retention-and-rights) apply
  to its rows too, including the sheet's version history.
- If rows stop arriving, look for `enquiry.tracker_failed` or
  `enquiry.tracker_misconfigured` in the website logs. They show the reference
  only, which you can match to the email.

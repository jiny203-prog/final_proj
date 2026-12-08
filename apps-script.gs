// REDUCED — "Reduce Yours" mail sender (Google Apps Script)
// Paste this whole file into a new Apps Script project, then Deploy → New deployment → Web app,
// Execute as: Me, Who has access: Anyone. Copy the Web app URL into SCRIPT_URL in about.html.

const TO = 'jiny203@newschool.edu';   // where submissions are sent

function doPost(e) {
  const p = e.parameter;
  const image = Utilities.newBlob(Utilities.base64Decode(p.data), p.type || 'image/jpeg', p.filename || 'image.jpg');
  MailApp.sendEmail({
    to: TO,
    replyTo: p.email,
    subject: 'REDUCED — new image from ' + (p.name || 'someone'),
    body: 'Name: ' + p.name + '\nEmail: ' + p.email + '\nNote: ' + (p.note || '—') + '\n\nThe image is attached.',
    attachments: [image]
  });
  return ContentService.createTextOutput('ok');
}

// Run this once from the editor to give the script permission to send email.
function authorize() {
  MailApp.getRemainingDailyQuota();
}

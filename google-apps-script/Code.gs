/**
 * Motion Muse inquiry mailer.
 * Paste this into script.google.com while signed in to the Gmail account
 * that should send and receive the inquiry notifications.
 */
const INQUIRY_TO_EMAIL = 'motionmuse.co@gmail.com';

function doPost(e) {
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    // Quietly accept the hidden honeypot field to deter basic form spam.
    if (String(data.website || '').trim()) return output_('ok');

    const name = clean_(data.name, 120);
    const email = clean_(data.email, 254);
    const brand = clean_(data.brand, 120);
    const service = clean_(data.service, 100);
    const details = clean_(data.details, 5000);
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !brand || !service || !details) {
      return output_('invalid');
    }

    MailApp.sendEmail({
      to: INQUIRY_TO_EMAIL,
      replyTo: email,
      subject: `New Motion Muse inquiry from ${name}`,
      body: [
        'New Motion Muse inquiry',
        '',
        `Name: ${name}`,
        `Email: ${email}`,
        `Brand: ${brand}`,
        `Service: ${service}`,
        '',
        'Project details:',
        details,
      ].join('\n'),
    });
    return output_('ok');
  } catch (error) {
    console.error(error);
    return output_('error');
  }
}

function clean_(value, maxLength) {
  return String(value || '').trim().slice(0, maxLength);
}

function output_(message) {
  return ContentService.createTextOutput(message).setMimeType(ContentService.MimeType.TEXT);
}

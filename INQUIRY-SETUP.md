# Set up inquiry emails with Google Apps Script

This version sends form submissions through Google Apps Script and delivers them with Gmail. It does not need a custom domain. The script currently sends to `motionmuse.co@gmail.com`; change `INQUIRY_TO_EMAIL` in `google-apps-script/Code.gs` if you want a different inbox.

## One-time setup

1. Sign in to the Google account that should send the notifications, then open [script.google.com](https://script.google.com) and create a new project.
2. Replace the editor contents with `google-apps-script/Code.gs` from this project and save.
3. Choose **Deploy → New deployment**, select the gear beside **Select type**, and choose **Web app**.
4. Set **Execute as** to **Me** and **Who has access** to **Anyone**, then deploy and approve Google’s authorization prompt. This lets the public form call the script; the script sends mail using your Google account.
5. Copy the deployed Web app URL. It should end in `/exec`.
6. Paste that URL into `appsScriptUrl` in `src/config.js`, replacing the empty string.
7. Redeploy the website to Vercel.

The form uses a cross-origin no-cors request because Google Apps Script does not provide the CORS response headers needed for a normal browser fetch. It will show a submitted message after the request is handed to Google; verify delivery by submitting a test inquiry and checking the inbox and spam folder. Gmail and Google Apps Script still enforce their own daily sending quotas. If you change the Apps Script code later, create a new deployment version or update the existing deployment.

For local end-to-end testing, use the deployed Apps Script URL in `src/config.js`; the normal Vite dev server is sufficient because Apps Script is hosted by Google.

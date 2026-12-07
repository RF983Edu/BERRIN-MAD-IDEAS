# Berrin Mad Ideas — enquiry backend setup

This folder contains a Google Apps Script receiver for the website's project enquiry form.

## What it does
- Receives name, email, optional business name, requested service, timeline and project details.
- Saves submissions in a Google Sheet named **Enquiries**.
- Includes basic field validation, a hidden honeypot field, and a small per-email daily submission limit.
- Does not send marketing emails or process payments.

## Setup (with a parent/guardian)
1. Sign in to the Google account that should own the enquiry spreadsheet.
2. Create a new Google Sheet. Keep its sharing setting restricted; do not publish it.
3. In that Sheet, open **Extensions → Apps Script**.
4. Replace the starter code with the contents of `Code.gs` from this folder.
5. Save the project. In Apps Script, choose **Deploy → New deployment → Web app**.
6. Set **Execute as** to your account. For a public website form, Google may require access to be set to **Anyone**. Discuss this with a parent/guardian before enabling it: the endpoint is public and can receive spam even with basic safeguards.
7. Deploy and complete Google's authorisation prompts. Copy the Web app URL ending in `/exec`.
8. Do not share the Sheet itself or its edit link. Only the Web app URL is needed for the website integration.

## Important
- The live website form is not connected yet. Do not paste the deployment URL into a public GitHub issue or chat.
- After deployment, provide the Web app URL in the project conversation so it can be added to the form. Treat it as a public endpoint, not as a password.
- Only collect details needed to respond to a project enquiry. Do not ask visitors for passwords, payment card details, or sensitive customer information.
- Check enquiries with a parent/guardian. Agree scope, deadlines and any payment arrangements with their supervision.
- Google Apps Script quotas and availability apply. This is a lightweight starter, not a guaranteed commercial CRM or spam-proof service.

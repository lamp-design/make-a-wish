# Birthday wish app (Vercel)

Files: `index.html` (the app), `api/send-wish.js` (emails each wish via Resend).

## Deploy
1. Upload this folder to a GitHub repo (or run `npx vercel` inside it).
2. In Vercel: Add New Project -> import the repo. Framework Preset: **Other**. Leave build settings empty.
3. Before deploying, add Environment Variables:
   - `RESEND_API_KEY` = your Resend API key
   - `TO_EMAIL` = where wishes should arrive (use the email you signed up to Resend with, until you verify a domain)
4. Deploy. Open the Vercel URL and send a test wish.

If a send fails, the app falls back to opening a prefilled email draft.

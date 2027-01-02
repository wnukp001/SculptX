# Sculpt X website

Static HTML, CSS and JavaScript, plus one Vercel function that emails enquiries.

- `npm run build` writes the pages in `public/`. Vercel runs this itself.
- `npm run preview` writes a stand-alone copy in `preview/`. Its form sends nothing.
- Copy and page structure: `_src/build.mjs`. Styles: `public/assets/css/site.css`. Behaviour: `public/assets/js/site.js`.

## Before launch

1. **Acumin Pro Wide**: create an Adobe Fonts web project with Light and Bold, then put its ID in `site.adobeFontsKit` in `_src/build.mjs`. Until then the site uses a close fallback.
2. **Enquiry emails**: sent through Sculpt X's own Google Workspace. Create an app password for the mailbox (2-Step Verification must be on), then set `GMAIL_USER` and `GMAIL_APP_PASSWORD` in Vercel and redeploy. `ENQUIRY_TO` defaults to info@sculptx.co.uk. Send a real test.
3. **Privacy Policy**: the page is built from `_src/policy.mjs`. Its wording still names Squarespace as the website and forms host. Have it updated for the real hosts (Vercel, and Google for form emails) before the domain switches over.
   **Terms & conditions**: fill in the fees, cancellation, redress scheme and date in `_src/terms.mjs`. The live site leaves out the page and its footer link until every [placeholder] is gone.
4. **Analytics**: add the snippet to `analytics()` in `site.js`. It only runs after a visitor accepts.

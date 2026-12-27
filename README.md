# Sculpt X website

Static HTML, CSS and JavaScript, plus one Vercel function that emails enquiries.

- `npm run build` writes the pages in `public/`. Vercel runs this itself.
- `npm run preview` writes a stand-alone copy in `preview/`. Its form sends nothing.
- Copy and page structure: `_src/build.mjs`. Styles: `public/assets/css/site.css`. Behaviour: `public/assets/js/site.js`.

## Before launch

1. **Acumin Pro Wide**: create an Adobe Fonts web project with Light and Bold, then put its ID in `site.adobeFontsKit` in `_src/build.mjs`. Until then the site uses a close fallback.
2. **Enquiry emails**: in Vercel, set `RESEND_API_KEY` and `ENQUIRY_FROM` (an address on a domain verified in Resend). `ENQUIRY_TO` defaults to info@sculptx.co.uk. Send a real test.
3. **Privacy Policy**: links point at https://sculptx.co.uk/privacy-policy, a page on the current site. Move that page into this project before the domain switches over.
4. **Analytics**: add the snippet to `analytics()` in `site.js`. It only runs after a visitor accepts.

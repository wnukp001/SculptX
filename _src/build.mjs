// Builds the Sculpt X site. Run: node _src/build.mjs            -> public/ (for Vercel)
//                              node _src/build.mjs --preview  -> preview/ (stand-alone, no email sending)
import { mkdirSync, writeFileSync, cpSync, rmSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as policy from './policy.mjs';
import * as terms from './terms.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const preview = process.argv.includes('--preview');
const out = join(root, preview ? 'preview' : 'public');

const site = {
  url: 'https://sculptx.co.uk',
  // Adobe Fonts web project ID that contains Acumin Pro Wide (Light + Bold).
  // Leave empty to use the built-in fallback font.
  adobeFontsKit: '',
  instagram: 'https://www.instagram.com/sculptx.property',
  email: 'info@sculptx.co.uk',
};

const A = preview ? 'assets' : '/assets';
// The address changes whenever the file does, so browsers never show an old copy.
const v = (file) => (preview ? '' : `?v=${createHash('sha256').update(readFileSync(join(root, 'public/assets', file))).digest('hex').slice(0, 8)}`);
const link = (page) => (preview ? `${page || 'index'}.html` : `/${page}`);
const ext = 'target="_blank" rel="noopener"';

const logo = (w, h) => `<img src="${A}/img/logo.svg" width="${w}" height="${h}" alt="Sculpt X">`;

const igIcon = (n) => `<svg width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.4"/><circle cx="17.4" cy="6.6" r=".7" fill="currentColor"/></svg>`;

const header = (current) => `
<header class="bar wrap">
  <a class="logo" href="${link('')}" aria-label="Sculpt X, home">${logo(140, 66)}</a>
  <nav class="nav" aria-label="Main">
    <a class="tl" href="${link('how-we-can-help')}"${current === 'help' ? ' aria-current="page"' : ''}>How we can help</a>
    <a class="btn sage" href="${link('contact')}"${current === 'contact' ? ' aria-current="page"' : ''}>Talk to us</a>
    <a class="ig" href="${site.instagram}" ${ext} aria-label="Sculpt X on Instagram">${igIcon(26)}</a>
  </nav>
  <button class="burger" type="button" aria-label="Open menu" aria-haspopup="dialog" data-open-menu><i></i><i></i></button>
</header>`;

const menu = `
<dialog class="menu" aria-label="Menu" data-menu>
  <div class="menu-top">
    <a class="logo" href="${link('')}" aria-label="Sculpt X, home">${logo(140, 66)}</a>
    <button class="close" type="button" aria-label="Close menu" data-close-menu><svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 4l20 20M24 4L4 24"/></svg></button>
  </div>
  <nav aria-label="Mobile">
    <a href="${link('')}">Home</a>
    <a href="${link('how-we-can-help')}">How we can help</a>
    <a href="${link('contact')}">Contact</a>
    <a href="${site.instagram}" ${ext}>Instagram</a>
  </nav>
  <div class="menu-foot"><p class="private">What you tell us stays private.</p><a class="btn sage" href="${link('contact')}">Talk to us</a></div>
</dialog>`;

const footer = (current) => {
  const item = (page, name) => `<li><a class="tl" href="${link(page)}"${current === page ? ' aria-current="page"' : ''}>${name}</a></li>`;
  return `
<footer class="foot wrap">
  <div class="foot-top">
    <a class="logo" href="${link('')}" aria-label="Sculpt X, home"><img src="${A}/img/logo-sage.svg" width="200" height="94" alt="Sculpt X"></a>
    <div class="foot-act"><a class="btn sage" href="${link('contact')}">Talk to us</a><a class="btn line sq" href="${site.instagram}" ${ext} aria-label="Sculpt X on Instagram">${igIcon(24)}</a></div>
  </div>
  <div class="foot-mid">
    <div class="foot-mail"><h2>Email us</h2><a href="mailto:${site.email}">${site.email}</a></div>
    <nav aria-labelledby="foot-pages"><h2 id="foot-pages">Pages</h2><ul>${item('', 'Home')}${item('how-we-can-help', 'How we can help')}</ul></nav>
    <nav aria-labelledby="foot-legal"><h2 id="foot-legal">Legal</h2><ul>${item('privacy-policy', 'Privacy Policy')}${hideTerms ? '' : item('terms-and-conditions', 'Terms &amp; conditions')}<li><button class="tl" type="button" data-cookie-settings>Cookie settings</button></li></ul></nav>
  </div>
  <div class="foot-end">
    <p>© 2026 Sculpt X Limited. Registered in England and Wales, company number 16788512. Registered office: 34 West Drive, Sonning, Reading RG4 6GD.</p>
    <a class="tl" href="#top">Back to top <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><path d="M7 13.5V1M1.5 6.5L7 1l5.5 5.5"/></svg></a>
  </div>
</footer>`;
};

const cookies = `
<section class="cookie" aria-label="Cookies" data-cookie hidden>
  <p>We’d like to use analytics cookies to see how the site is used. It’s your choice.</p>
  <div><button class="btn dark" type="button" data-consent="declined">Decline</button><button class="btn dark" type="button" data-consent="accepted">Accept</button></div>
</section>`;

const form = `
<form class="form" method="post" action="/api/enquiry" data-enquiry>
  <label>Name<input id="name" name="name" type="text" autocomplete="name" maxlength="120" required></label>
  <label>Phone<input id="phone" name="phone" type="tel" autocomplete="tel" maxlength="40" required></label>
  <label>Email (optional)<input id="email" name="email" type="email" autocomplete="email" maxlength="200"></label>
  <label>How can we help?<textarea id="message" name="message" maxlength="4000" required></textarea></label>
  <div class="trap" aria-hidden="true"><label>Website<input name="website" type="text" tabindex="-1" autocomplete="off"></label></div>
  <button class="btn sage" type="submit">Send message</button>
  <p class="form-error" role="alert" hidden>Your message didn’t send. Please email <a href="mailto:${site.email}">${site.email}</a> instead.</p>
  <p class="small">We only use your details to reply to you. See our <a href="${link('privacy-policy')}">Privacy Policy</a>.</p>
</form>`;

const enquiry = (h, contact) => `
<section class="sage-bg" id="enquiry">
  <div class="wrap pad enquiry">
    <div class="stack">
      <${h} class="h2">Start with a<br>conversation.</${h}>
      <p class="body narrow">Tell us roughly what you have in mind. You don’t need a finished brief.</p>
      <div class="insta"><p class="body">Prefer Instagram? Message us privately.</p><a class="btn dark" href="${site.instagram}" ${ext}>Message @sculptx.property</a></div>
      ${contact ? `<div class="mail"><p class="body">Or email us.</p><a href="mailto:${site.email}">${site.email}</a></div>
      <p class="private ink">What you tell us stays private.</p>` : ''}
    </div>
    ${form}
  </div>
</section>`;

const card = (label, title, text) => `<li class="card"><div class="card-top"><span>${label}</span><i aria-hidden="true"><svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M10 2.5v15M3.5 11l6.5 6.5 6.5-6.5"/></svg></i></div><h3>${title}</h3><p>${text}</p></li>`;

const row = (title, text, h = 'h3') => `<div class="row"><${h} class="h4">${title}</${h}><p>${text}</p></div>`;

const home = `
<div class="hero">
  <picture class="hero-pic"><source media="(max-width:760px)" srcset="${A}/img/hero-mobile.webp"><img src="${A}/img/hero.webp" width="1536" height="1024" alt="Brick and timber country house lit up at dusk" fetchpriority="high"></picture>
  ${header('home')}
  <div class="wrap hero-copy stack">
    <h1>Property for<br>sport, media and<br>entertainment.</h1>
    <p class="lead">Residential and commercial property, handled from the first search to long-term management. You concentrate on your career.</p>
    <p class="private">What you tell us stays private.</p>
    <div class="actions"><a class="btn sage" href="#enquiry">Talk to us</a><a class="btn line" href="#case-study">See our work</a></div>
  </div>
</div>
<main>
<section class="sage-bg" id="case-study">
  <div class="wrap pad">
    <p class="case-tag"><span>Case study</span> Premier League footballer</p>
    <div class="case">
      <div class="stack">
        <h2 class="h2 h2-l">Several<br>properties.<br>One negotiation.</h2>
        <p class="lead">We handled the purchase of several rental properties for a Premier League footballer as a single deal. We manage them for him now.</p>
        <div class="actions"><a class="btn dark" href="#enquiry">Talk to us</a></div>
      </div>
      <div class="shot"><img src="${A}/img/mansion.webp" srcset="${A}/img/mansion-700.webp 700w, ${A}/img/mansion.webp 1000w" sizes="(max-width:900px) 92vw, 596px" width="1000" height="1000" loading="lazy" alt="Red-brick mansion block with white balconies on a London street corner"></div>
    </div>
    <ul class="cards">
      ${card('Price', 'Below asking', 'We negotiated the price down before terms were agreed.')}
      ${card('Valuation', 'Below valuation', 'The lender valued the properties above the price he paid.')}
      ${card('Total cost', 'Under forecast', 'The total cost to complete finished below our first estimate.')}
    </ul>
    <figure class="quote"><blockquote>The process is completely <span class="nb">stress-free</span> and handled by the team.”</blockquote><figcaption>Premier League footballer, Sculpt X client</figcaption></figure>
  </div>
</section>

<section class="wrap pad handle">
  <div class="shot tall"><img src="${A}/img/hall.webp" srcset="${A}/img/hall-700.webp 700w, ${A}/img/hall.webp 1024w" sizes="(max-width:900px) 100vw, 560px" width="1024" height="1280" loading="lazy" alt="Open front door with a travel bag and keys left in the hallway"></div>
  <div>
    <h2 class="h2 h2-xs">What we handle.</h2>
    <div class="rows">
      ${row('A home', 'To buy or rent, wherever the next move takes you. That includes short-notice moves and arrivals from overseas.')}
      ${row('Residential and commercial', 'Property to rent out, chosen around your plans, including mixed-use buildings. Mainly in the UK, with selected overseas locations.')}
      ${row('Management', 'Tenants, maintenance, compliance and refurbishments, looked after once you own it.')}
    </div>
    <a class="btn line" href="${link('how-we-can-help')}">How we can help</a>
  </div>
</section>

<section class="glow" data-x-section>
  <div class="wrap pad all">
    <div class="stack all-copy">
      <h2 class="h2">We do it all<br>for you.</h2>
      <p class="body">Finding it, negotiating it, buying it and looking after it. You make the key decisions and we take care of the rest.</p>
    </div>
    <div class="x" data-x data-frames="${A}/x/">
      <img class="x-art" src="${A}/x/still.webp" width="1000" height="1000" alt="" loading="lazy">
      <canvas class="x-art" aria-hidden="true"></canvas>
      <ul>
        <li style="--x:50%;--y:17.2%;--mx:50%;--my:21.1%"><span>Search</span></li>
        <li style="--x:85.4%;--y:50%;--mx:83.3%;--my:50%"><span>Purchase</span></li>
        <li style="--x:50%;--y:85.4%;--mx:50%;--my:81.9%"><span>Tenants</span></li>
        <li style="--x:14.6%;--y:50%;--mx:16.7%;--my:50%"><span>Maintenance</span></li>
      </ul>
    </div>
    <ul class="trust">
      <li>Member of The Property Ombudsman</li>
      <li>Client money protection in place</li>
      <li>Supervised by HMRC for anti-money laundering</li>
    </ul>
  </div>
</section>

<section class="deep">
  <div class="wrap agent">
    <div><h2>Agent or adviser?</h2><p class="body">We look after your client’s property and keep you in the loop, with their agreement.</p></div>
    <a class="btn line" href="${link('contact')}">Talk to us</a>
  </div>
</section>
${enquiry('h2', false)}
</main>`;

const service = (o) => `
<section class="${o.sage ? 'sage-bg' : ''}">
  <div class="wrap svc${o.flip ? ' flip' : ''}">
    <h2 class="h2">${o.title}</h2>
    <div class="shot"><picture>${o.mobile ? `<source media="(max-width:900px)" srcset="${A}/img/${o.mobile}.webp">` : ''}<img src="${A}/img/${o.img}.webp" width="1280" height="${o.h || 960}" loading="lazy" alt="${o.alt}"></picture></div>
    <div class="svc-detail"><p class="sub">${o.sub}</p><ul class="lines${o.sage ? ' ink' : ''}">${o.items.map((i) => `<li>${i}</li>`).join('')}</ul></div>
  </div>
</section>`;

const step = (t, p) => `<li><img src="${A}/img/x-mark.svg" width="30" height="30" alt=""><div><h3>${t}</h3><p>${p}</p></div></li>`;

const help = `
<div class="glow help-hero" data-x-section>
  <div class="motif" data-x data-frames="${A}/x/" aria-hidden="true"><img class="x-art" src="${A}/x/still.webp" width="1000" height="1000" alt=""><canvas class="x-art" width="1000" height="1000"></canvas></div>
  ${header('help')}
  <div class="wrap help-copy stack"><h1 class="h1-l">How we <br class="m">can help.</h1><p class="lead">Start with the part you need now. The rest is there when you want it.</p></div>
</div>
<main>
${service({ title: 'Finding<br>a home.', img: 'home', alt: 'Living room with moving boxes stacked beside the fireplace', sub: 'For you or your family, bought or rented.', items: ['Moves within the UK or from overseas, including at short notice', 'Shortlists and viewings planned around your schedule', 'One person to call, before and after you move in'] })}
${service({ sage: 1, flip: 1, title: 'Residential and<br>commercial.', img: 'shop', alt: 'Brick corner building with a lit shop below and flats above, at dusk', sub: 'Property to rent out, chosen around your plans.', items: ['A clear brief: location, type, size and budget', 'A single property, a mixed-use building or several at once', 'Trusted mortgage, tax and legal partners, all coordinated for you', 'Selected overseas locations, with local professionals on the ground'] })}
${service({ title: 'Buying it.', img: 'buying', mobile: 'buying-mobile', h: 1067, alt: 'Brick and timber country house lit up at dusk', sub: 'You see the full cash figure before you commit.', items: ['Deposit, stamp duty, legal, survey and broker costs in one place', 'Any estimates clearly marked', 'Price and terms negotiated for you', 'Solicitors, brokers and surveyors coordinated through to completion'] })}
${service({ flip: 1, title: 'Looking<br>after it.', img: 'hall', h: 1600, alt: 'Open front door with a travel bag and keys left in the hallway', sub: 'Owning property shouldn’t become a second job.', items: ['Tenants, maintenance and compliance', 'Refurbishments, planned and overseen', 'Clear updates, with key decisions left to you', 'Regular reviews of what you own and what comes next'] })}
<section class="glow">
  <div class="wrap pad">
    <h2 class="h2 h2-xs">Five steps. <br class="m">One point <br class="m">of contact.</h2>
    <ol class="steps">
      ${step('Brief', 'Your plans, your timescales and what you need.')}
      ${step('Assess', 'We search, check each option and tell you which we recommend.')}
      ${step('Negotiate', 'We negotiate the price and terms on your behalf.')}
      ${step('Purchase', 'You see the full cost first. We coordinate everyone through to completion.')}
      ${step('Manage', 'Tenants, maintenance and upkeep, all looked after.')}
    </ol>
  </div>
</section>
<section class="sage-bg">
  <div class="wrap next">
    <h2 class="h2">Start with a<br>conversation.</h2>
    <div class="actions"><a class="btn dark" href="${link('contact')}">Talk to us</a><a class="btn dark" href="${site.instagram}" ${ext}>Message @sculptx.property</a></div>
  </div>
</section>
</main>`;

const contact = `${header('contact')}
<main>
${enquiry('h1', true)}
<section class="deep"><div class="wrap agent"><div><h2>Agent or adviser?</h2><p class="body">Use the same form and tell us who you represent. We look after your client’s property and keep you in the loop, with their agreement.</p></div></div></section>
</main>`;

const message = (title, text, actions) => `${header('')}
<main class="sage-bg"><div class="wrap thanks stack"><h1 class="h1-l">${title}</h1><p>${text}</p><div class="actions">${actions}</div></div></main>`;

// Privacy policy and terms share one layout.
const home_ = `<a href="${link('')}">sculptx.co.uk</a>`;
const mail_ = `<a href="mailto:${site.email}">${site.email}</a>`;
const no = (i) => String(i + 1).padStart(2, '0');
const legal = ({ title, long, lead, updated: [iso, date], parts, ask }) => `
${header('')}
<main>
<div class="wrap policy-top">
  <h1${long ? ' class="long"' : ''}>${title}</h1>
  <div class="policy-intro"><p class="lead">${lead}</p><p class="updated">Last updated: ${iso ? `<time datetime="${iso}">${date}</time>` : date}</p></div>
</div>
<div class="sage-bg">
  <div class="wrap policy">
    <nav class="toc" aria-labelledby="toc"><h2 id="toc">On this page</h2><ol>${parts.map(([id, name], i) => `<li><a href="#${id}"><span aria-hidden="true">${no(i)}</span>${name}</a></li>`).join('')}</ol></nav>
    <div class="policy-body">
      ${parts.map(([id, name, body], i) => `<section id="${id}"><h2><span aria-hidden="true">${no(i)}</span>${name}</h2>${body}</section>`).join('\n      ')}
      <div class="ask"><div><h2>${ask[0]}</h2><p>${ask[1]}</p></div><a class="btn sage" href="mailto:${site.email}">${site.email}</a></div>
    </div>
  </div>
</div>
</main>`;
const privacyPage = legal({
  title: 'Privacy<br>policy.',
  lead: `This policy explains how Sculpt X Ltd collects and uses your personal information when you visit ${home_}, contact us, request our ebook or become a client.`,
  updated: policy.updated,
  parts: policy.sections({ home: home_, mail: mail_ }),
  ask: ['Questions about your data?', 'Email us and we will reply within one month.'],
});
const termsPage = legal({
  title: 'Terms &amp;<br>conditions.',
  long: 1,
  lead: `These terms explain the rules for using ${home_} and how we work with you. Please read them before using our website or our services.`,
  updated: terms.updated,
  parts: terms.sections({ home: home_, mail: mail_, privacy: `<a href="${link('privacy-policy')}">privacy policy</a>` }),
  ask: ['Questions about these terms?', 'Email us and we will be happy to help.'],
});
const termsDraft = /\[(ANSWER|DATE)/.test(termsPage);
// Until every blank is filled in, the live site leaves out the page and its footer link. The preview keeps both.
const hideTerms = termsDraft && !preview;
if (termsDraft) console.log('Terms and conditions still has [placeholders], so the live site leaves it out.');

const pages = [
  { file: 'index', path: '', title: 'Sculpt X | Property for sport, media and entertainment', desc: 'Residential and commercial property for people in sport, media and entertainment, handled from the first search to long-term management.', body: home },
  { file: 'how-we-can-help', path: 'how-we-can-help', title: 'How we can help | Sculpt X', desc: 'Finding a home, residential and commercial property to rent out, buying it and looking after it. Five steps, one point of contact.', body: help },
  { file: 'contact', path: 'contact', title: 'Contact | Sculpt X', desc: 'Tell us roughly what you have in mind. You don’t need a finished brief. What you tell us stays private.', body: contact },
  { file: 'privacy-policy', path: 'privacy-policy', title: 'Privacy Policy | Sculpt X', desc: 'How Sculpt X Ltd collects and uses your personal information when you visit our website, contact us, request our ebook or become a client.', body: privacyPage },
  { file: 'terms-and-conditions', path: 'terms-and-conditions', noindex: termsDraft, title: 'Terms &amp; conditions | Sculpt X', desc: 'The rules for using sculptx.co.uk and how Sculpt X Ltd works with you.', body: termsPage },
  { file: 'thank-you', path: 'thank-you', noindex: 1, title: 'Thank you | Sculpt X', desc: 'We’ve got your message.', body: message('Thank you.', 'We’ve got your message. We’ll call you on the number you gave us.', `<a class="btn dark" href="${site.instagram}" ${ext}>Follow @sculptx.property</a><a class="btn dark" href="${link('')}">Back to the homepage</a>`) },
  { file: '404', path: '404', noindex: 1, title: 'Page not found | Sculpt X', desc: 'This page doesn’t exist.', body: message('Page not found.', 'This page doesn’t exist or has moved.', `<a class="btn dark" href="${link('')}">Back to the homepage</a>`) },
];

const kit = site.adobeFontsKit ? `<link rel="stylesheet" href="https://use.typekit.net/${site.adobeFontsKit}.css">\n` : '';
const doc = (p) => `<!DOCTYPE html>
<html lang="en-GB"${preview ? ' data-preview' : ''}>
<head>
<meta charset="utf-8">
<title>${p.title}</title>
${preview ? `<meta name="claude:search" content="Preview of the Sculpt X property website: a homepage, a How we can help page and a contact page. Black and sage green, condensed capitals and black and white photography, with a turning 3D metal X whose labels glow under the pointer.">\n` : ''}<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="${p.desc}">
<meta name="theme-color" content="#000000">
${p.noindex || preview ? '<meta name="robots" content="noindex">\n' : `<link rel="canonical" href="${site.url}/${p.path}">
<meta property="og:type" content="website"><meta property="og:title" content="${p.title}"><meta property="og:description" content="${p.desc}"><meta property="og:url" content="${site.url}/${p.path}"><meta property="og:site_name" content="Sculpt X"><meta property="og:image" content="${site.url}/assets/img/share.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Sculpt X: property for sport, media and entertainment"><meta name="twitter:card" content="summary_large_image">
`}<link rel="icon" href="${A}/img/favicon.svg" type="image/svg+xml">
<link rel="preload" href="${A}/fonts/anton.woff2" as="font" type="font/woff2" crossorigin>
${kit}<link rel="stylesheet" href="${A}/css/site.css${v('css/site.css')}">
<script src="${A}/js/site.js${v('js/site.js')}" defer></script>
</head>
<body>
<a class="skip" href="#content">Skip to content</a>
${p.body.replace('<main', '<main id="content" tabindex="-1"')}
${footer(p.path)}
${menu}
${cookies}
</body>
</html>
`;

if (preview) { rmSync(out, { recursive: true, force: true }); mkdirSync(out); cpSync(join(root, 'public/assets'), join(out, 'assets'), { recursive: true }); }
for (const p of pages) {
  const file = join(out, `${p.file}.html`);
  if (hideTerms && p.file === 'terms-and-conditions') rmSync(file, { force: true });
  else writeFileSync(file, doc(p));
}
if (!preview) {
  const listed = pages.filter((p) => !p.noindex);
  writeFileSync(join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${listed.map((p) => `<url><loc>${site.url}/${p.path}</loc></url>`).join('')}</urlset>\n`);
  writeFileSync(join(out, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${site.url}/sitemap.xml\n`);
}
console.log(`Built ${pages.length} pages into ${out}`);

// Privacy policy text. Update `updated` whenever the wording changes.
export const updated = ['2027-01-02', '2 January 2027'];

const defs = (rows) => `<dl class="defs">${rows.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`;

export const sections = ({ home, mail }) => [
  ['who-we-are', 'Who we are', `<p>Sculpt X Ltd is the data controller for the personal information described here. Sculpt X Ltd is a company registered in England and Wales (company number 16788512), registered office 34 West Drive, Sonning, Reading RG4 6GD. We are registered with the Information Commissioner’s Office. Contact: ${mail}.</p>`],
  ['what-we-collect', 'What we collect', `<p>We collect only what we need to respond to you, provide our services and, if you agree, keep in touch.</p>
${defs([
    [`Enquiry form on ${home}`, 'Your name, phone number, email address (optional) and your message.'],
    ['Instagram messages and comments', 'Your username and what you send us, including requests for our ebook.'],
    ['Ebook requests', 'Your email address and your choice about receiving property updates.'],
    ['Clients', 'Information needed to advise you and to buy and manage property for you, such as your circumstances, budget, property requirements, identity documents for anti-money-laundering checks, and tenancy and property records.'],
    ['Website use', 'Basic technical information that your browser sends, such as your IP address, device and browser type and the pages requested. Our hosting provider uses it to deliver the website and keep it secure.'],
  ])}
<p class="notice">Please don’t send us sensitive information (such as health details) unless we ask for it and explain why.</p>`],
  ['how-we-use-it', 'How we use it and why', `<p>We use your information only for the purposes below, each with a lawful basis under UK data protection law.</p>
<table class="basis" role="table"><thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">What we use it for</th><th role="columnheader" scope="col">Lawful basis</th></tr></thead><tbody role="rowgroup">${[
    ['Replying to your enquiry or message', 'Legitimate interests'],
    ['Sending the ebook you asked for, and following up once about it', 'Legitimate interests'],
    ['Sending property updates and marketing emails', 'Consent, which you can withdraw at any time'],
    ['Advising clients and buying and managing property for them', 'Contract, or steps before entering one'],
    ['Identity and anti-money-laundering checks, and keeping business and tax records', 'Legal obligation'],
    ['Running and improving our website', 'Legitimate interests, and consent for <span class="nb">non-essential</span> cookies'],
  ].map(([a, b]) => `<tr role="row"><td role="cell">${a}</td><td role="cell"><span>${b}</span></td></tr>`).join('')}</tbody></table>
<p>Where we rely on legitimate interests, those interests are replying to people who contact us, running our business, and keeping our website working and secure.</p>
<p>We do not sell your information, and we do not use it for automated decisions about you.</p>`],
  ['who-we-share-it-with', 'Who we share it with', `<ul class="share"><li>Professionals working on your purchase or property, such as solicitors, mortgage brokers, surveyors, accountants, letting and maintenance contractors, with your knowledge.</li><li>Service providers acting on our instructions: Vercel, which hosts our website and processes the enquiry form, and Google, which provides our email.</li><li>Meta, which runs Instagram, if you contact us there. We reply to messages personally. Meta also uses your information under its own privacy policy.</li><li>Regulators, law enforcement or courts where the law requires it.</li></ul>`],
  ['how-long-we-keep-it', 'How long we keep it', defs([
    ['Enquiries and ebook requests that don’t lead to work', 'Up to 2 years from our last contact, then deleted.'],
    ['Website technical information', 'Held by our hosting provider for its own limited retention periods. We do not keep a separate copy.'],
    ['Marketing consent', 'Until you unsubscribe or withdraw consent.'],
    ['Client records', '6 years after our work for you ends, as required for tax, legal and anti-money-laundering purposes.'],
  ])],
  ['international-transfers', 'International transfers', '<p>Vercel, Google and Meta are US companies and may process information outside the UK, including in the United States. Where they do, we rely on safeguards recognised under UK law, such as the UK-US data bridge or the UK International Data Transfer Agreement or Addendum.</p>'],
  ['cookies', 'Cookies', '<p>Our website does not currently use analytics, advertising or tracking cookies. When you accept or decline in the cookie banner, we save that choice in your browser so that we don’t ask you again. It stays there until you clear your browser data.</p><p>If we add analytics, analytics cookies will be set only if you have accepted them. You can change your choice at any time using “Cookie settings” at the bottom of any page.</p>'],
  ['your-rights', 'Your rights', `<p>You have the right to ask for a copy of the information we hold about you; ask us to correct it, or delete it where we no longer need it; object to or restrict how we use it; ask us to transfer it to you or someone else; and withdraw any consent you have given, including for marketing, at any time. To use any of these rights, email ${mail}. We will reply within one month.</p>`],
  ['complaints', 'Complaints', `<p>If you are unhappy with how we handle your information, please email ${mail}. We will acknowledge your complaint within 30 days, look into it and tell you the outcome without undue delay.</p><p>You can also complain to the Information Commissioner’s Office at <a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noopener">ico.org.uk</a> or on <a class="nb plain" href="tel:03031231113">0303 123 1113</a>.</p>`],
  ['changes', 'Changes to this policy', '<p>We may update this policy from time to time. The latest version will always be on this page, with the date it was last updated.</p>'],
];

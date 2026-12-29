// Terms and conditions text.
// Anything in [square brackets] is still to be supplied. While any is left, the page is kept out of
// search engines and the sitemap; that lifts by itself once they are all filled in.
// `updated` is ['2027-01-31', '31 January 2027'] style, the same as in policy.mjs.
export const updated = ['', '[DATE]'];

const list = (items) => `<ul class="share">${items.map((t) => `<li>${t}</li>`).join('')}</ul>`;

export const sections = ({ home, mail, privacy }) => [
  ['about-these-terms', 'About these terms', `<p>These terms apply when you use ${home} and when you work with Sculpt X Ltd. By using our website, you accept them. If you don’t agree, please don’t use the website.</p><p>If you become a client, we will also agree a written client agreement with you. If anything in that agreement differs from these terms, the client agreement applies.</p>`],
  ['who-we-are', 'Who we are', `<p>Sculpt X Ltd is a company registered in England and Wales (company number 16788512), registered office 34 West Drive, Sonning, Reading RG4 6GD. Contact: ${mail}.</p>`],
  ['using-our-website', 'Using our website', list(['You may use our website for your own personal, lawful use.', 'You must not copy, reproduce or resell any part of it without our written permission.', 'You must not try to interfere with the website, its security or the systems that host it.', 'We may change, suspend or withdraw any part of the website at any time, without notice.'])],
  ['information-on-our-website', 'Information on our website', '<p>The content on our website, on Instagram and in our ebook is general information only. It is not financial, legal, tax or investment advice, and you should not rely on it to make decisions without advice for your own circumstances.</p><p class="notice">Property values can fall as well as rise. Results described in our case studies are examples of past work and do not guarantee future results.</p>'],
  ['our-services', 'Our services', `<p>We advise clients and buy and manage property on their behalf. Before any work starts, we agree in writing what we will do, our fees and how they are paid, and how either of us can end the agreement.</p>
<dl class="defs">${[
    ['Fees', '[ANSWER: how Sculpt X charges, for example a fixed fee or a percentage, and when it is paid].'],
    ['Cancellation', '[ANSWER: notice period and any fees due if a client ends the agreement].'],
    ['Redress scheme', '[ANSWER: the property redress scheme Sculpt X belongs to, if any].'],
  ].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`],
  ['your-responsibilities', 'Your responsibilities as a client', list(['Give us information that is accurate and complete, and tell us if anything changes.', 'Provide the identity documents we need for anti-money-laundering checks. We cannot act for you until these checks are complete.', 'Make your own decisions about whether to buy, after taking any professional advice you need.'])],
  ['other-professionals', 'Other professionals', '<p>Solicitors, mortgage brokers, surveyors, accountants and contractors who work on your purchase or property are independent of Sculpt X. They are responsible for their own advice and work.</p>'],
  ['our-content-and-ebook', 'Our content and ebook', '<p>All content on our website and in our ebook, including text, images, logos and the Sculpt X name, belongs to Sculpt X Ltd or is used with permission. Our ebook is for your personal use only. Please don’t share, copy or sell it.</p>'],
  ['links-to-other-websites', 'Links to other websites', '<p>Our website may link to other websites, such as Instagram. We are not responsible for their content, and their own terms and privacy policies apply.</p>'],
  ['our-liability', 'Our liability', '<p>Nothing in these terms limits our liability for death or personal injury caused by our negligence, for fraud, or for anything else that cannot be limited by law.</p><p>We are not responsible for any loss arising from your use of our website or reliance on its content. Our responsibility for client services is set out in your client agreement.</p>'],
  ['your-privacy', 'Your privacy', `<p>Our ${privacy} explains how we collect and use your personal information.</p>`],
  ['complaints', 'Complaints', `<p>If you are unhappy with our website or our service, please email ${mail} and we will try to put things right.</p>`],
  ['governing-law', 'Governing law', '<p>These terms are governed by the law of England and Wales, and the courts of England and Wales can deal with any dispute. If you live in Scotland or Northern Ireland, you can also bring proceedings in your local courts.</p>'],
  ['changes', 'Changes to these terms', '<p>We may update these terms from time to time. The latest version will always be on this page, with the date it was last updated.</p>'],
];

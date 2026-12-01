// The title and description of every page, as search engines and browser tabs show them.
// The build writes one HTML file per page from this list. A new page needs a line here, a route in
// App.jsx and, unless it is hidden, a line in public/sitemap.xml.
export const SITE_URL = 'https://stacksynthesis.website';

export const PAGES = {
  '/': { title: 'Stack Synthesis | The Assembly of Solutions', description: 'Stack Synthesis is a solutions architect for companies. We find your software’s limits, then design and build the fix.' },
  '/about': { title: 'About the Architect | Stack Synthesis', description: 'Meet the founder and solutions architect behind Stack Synthesis, and the thinking that goes into every blueprint.' },
  '/contact': { title: 'Contact Us | Stack Synthesis', description: 'Ask Stack Synthesis about your software, systems or data. Send us an inquiry, or email enquiry@stacksynthesis.website.' },
  '/book': { title: 'Book a Consultation | Stack Synthesis', description: 'Book a consultation with a Stack Synthesis architect. Pick a day and time, and tell us where your software holds you back.' },
  '/privacy': { title: 'Privacy Policy | Stack Synthesis', description: 'How Stack Synthesis collects, uses, shares and protects your personal information, and your rights under Botswana law.' },
  '/terms': { title: 'Terms of Service | Stack Synthesis', description: 'The general terms on which Stack Synthesis provides technology consulting, products and services in Botswana.' },
  // Not built yet, so kept out of search results.
  '/services': { title: 'Services | Stack Synthesis', description: 'This page has not been built yet.', hidden: true },
  '/partners': { title: 'Partners | Stack Synthesis', description: 'This page has not been built yet.', hidden: true },
  '/careers': { title: 'Careers | Stack Synthesis', description: 'This page has not been built yet.', hidden: true },
};

const NOT_FOUND = { title: 'Page not found | Stack Synthesis', description: 'Nothing lives at this address.', hidden: true };

export function seoFor(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/';
  const page = Object.hasOwn(PAGES, path) ? PAGES[path] : NOT_FOUND;
  return { ...page, canonical: page.hidden ? null : SITE_URL + path };
}

// Contact details shared by the Contact page (/contact), the footer and the inquiry links.

// Links into the inquiry form on the Contact page. `?request=` pre-fills the form's message
// (see src/scripts/contact-form.js), so "Request this report" etc. lead somewhere real until files/pages exist.
export const requestHref = (subject) => `/contact?request=${encodeURIComponent(subject)}#inquiry`;
// A real file or page URL, i.e. not the '#' placeholder.
export const hasLink = (href) => Boolean(href) && href !== '#';

// Flags (decorative SVG)
const usStars = [1.5, 3.7, 5.9, 8.1].flatMap((cy) => [1.6, 3.8, 6, 8.2, 10.4].map((cx) => `<circle cx="${cx}" cy="${cy}" r=".5" fill="#fff"/>`)).join('');
const usStripes = [1, 3, 5, 7, 9, 11].map((k) => `<rect y="${(k * 18 / 13).toFixed(3)}" width="28" height="${(18 / 13).toFixed(3)}" fill="#fff"/>`).join('');
export const flags = {
  us: { vb: '0 0 28 18', svg: `<rect width="28" height="18" fill="#B22234"/>${usStripes}<rect width="12" height="9.7" fill="#3C3B6E"/>${usStars}` },
  uk: { vb: '0 0 30 18', svg: '<rect width="30" height="18" fill="#012169"/><path d="M0 0L30 18M30 0L0 18" stroke="#fff" stroke-width="3.6"/><path d="M0 0L30 18M30 0L0 18" stroke="#C8102E" stroke-width="1.3"/><path d="M15 0V18M0 9H30" stroke="#fff" stroke-width="5.6"/><path d="M15 0V18M0 9H30" stroke="#C8102E" stroke-width="3.2"/>' },
  in: { vb: '0 0 27 18', svg: '<rect width="27" height="6" fill="#FF9933"/><rect y="6" width="27" height="6" fill="#fff"/><rect y="12" width="27" height="6" fill="#138808"/><circle cx="13.5" cy="9" r="2.3" fill="none" stroke="#000080" stroke-width=".7"/><circle cx="13.5" cy="9" r=".5" fill="#000080"/>' },
};
// Offices: the footer globe and the Contact page. Order must match OFFICES in scripts/footer-globe.js.
// tz: the office's time zone; city + hours (local office hours, Mon–Fri) drive the Contact page's "follow the sun" board.
// DEV NOTE: hours are assumed 9:00–18:00 local; confirm each office's real hours with the stakeholder.
export const offices = [
  { flag: 'us', code: 'US', country: 'United States', tag: 'HQ', addr: '12425 West Airport BLVD, Suite #203, Sugar Land, TX – 77478, United States', tel: '+17147077172', phone: '+1 714-707-7172', tz: 'America/Chicago', city: 'Sugar Land', hours: [9, 18] },
  { flag: 'uk', code: 'UK', country: 'United Kingdom', tag: 'EMEA Office', addr: '25 Arbus Crescent, Harrow, HA2 6DU, United Kingdom', tel: '+447921173131', phone: '+44 7921 173131', tz: 'Europe/London', city: 'London', hours: [9, 18] },
  { flag: 'in', code: 'IN', country: 'India', tag: 'APAC Center', entity: 'Aripa Solutions Private Limited', addr: '1st Floor, ABC R One Towers, Kavuri Hills Rd, RBI Colony, Madhapur, Hyderabad, Telangana 500033', tel: '+917670975205', phone: '+91 7670975205', tz: 'Asia/Kolkata', city: 'Hyderabad', hours: [9, 18] },
];

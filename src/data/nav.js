// This site's navbar (components/Nav.astro), with the words of the original Clinovate navbar (clinovate.zip,
// src/components/Navbar.tsx): its section links, pointed at this page's sections, and its Products list in its order.
// The other apps open their own sites (data/platforms.js) in a new tab. No Login for now.
import { platforms } from './platforms.js';

const link = (id) => platforms.find((x) => x.id === id)?.href;

export const NAV = {
  name: 'Clinovate - Clinical Trial Design & Feasibility Intelligence',  // the logo link's accessible name
  logo: { src: '/brand/clinovate-logo.webp', width: 657, height: 160, alt: 'Clinovate' },
  mark: { src: '/brand/clinovate-mark.webp', width: 164, height: 160 },  // phones: the scrolled bar shows this (nav.css)
  links: [
    { label: 'Platform', href: '#platform' },
    { label: 'Workflow', href: '#how-it-works' },
    { label: 'Six Modules', href: '#six-modules' },
    { label: 'Features', href: '#features' },
    { label: 'QTL', href: '#qtl' },
    { label: 'Insights', href: '#insights' },
    { label: 'Intelligence', href: '#intelligence' },
  ],
  contact: 'Contact',  // a link to this page's Contact form (null: none)
  products: {
    label: 'Products',
    title: 'Aripa Platform Products',  // heading over the list (null: none)
    mobileTitle: 'Aripa Platform Products',  // heading over it in the phone menu (null: the label)
    badge: 'Current',  // tag on this site's own entry (null: none)
    items: [
      { name: 'Clinovate', desc: 'Site feasibility, protocol design & clinical intelligence', current: true },
      { name: 'Moleculens', desc: 'Reformulation intelligence & candidate screening', href: link('moleculens') },
      { name: 'Nexigen', desc: 'Target validation, genomic discovery & pipeline intelligence', href: link('nexigen') },
      { name: 'Heorvia', desc: 'Health economics, outcomes research & HTA dossier engine', href: link('heorvia') },
      { name: 'Bio360', desc: 'Holistic biopharma competitive intelligence & pipeline radar', href: link('bio360') },
      { name: 'Ask Aurion', desc: 'Retrieval-backed question interface & evidence synthesis', href: link('aurion') },
    ],
  },
  mobileTitle: 'Navigation',  // heading over the phone menu's links (null: none)
  interest: 'Clinovate',  // the Contact form's interest when "Request a Demo" is used
  wide: true,  // true: a row of links too long for 1024px, so the menu button stays up to 1100px
};

// The six Aripa platforms, as this site links to them: the footer's product logos, the "Aripa Products" links at the
// bottom of the Clinovate page, and the Contact form's "Area of interest" list.
// `id` must match the logo symbol in Icons.astro (#logo-<id>).
// Order (not alphabetical), the same as on the main site: B, M, C, N, H, A.
// `href`: where a link to the platform goes. Clinovate is this site. Bio360 (bio360.tech, repo aniruddhhh-05/bio360),
// MolecuLens (moleculens.tech, repo aniruddhhh-05/MolecuLens), Nexigen (nexigen.tech, repo aniruddhhh-05/Nexigen) and
// HEORvia (heorvia.tech, repo aniruddhhh-05/heorvia) have their own sites. Aurion is not built yet, so its links go to the
// main site's home page. When a platform moves to its own domain, put that domain here.
import { ARIPA } from './site.js';

export const platforms = [
  { id: 'bio360', href: 'https://bio360.tech/', name: 'Bio360', tagline: 'Decoding biopharma in real time' },
  { id: 'moleculens', href: 'https://moleculens.tech/', name: 'MolecuLens', tagline: 'Intelligence beyond discovery' },
  { id: 'clinovate', href: '/', name: 'Clinovate', tagline: 'Precision for next-generation clinical trials' },
  { id: 'nexigen', href: 'https://nexigen.tech/', name: 'Nexigen', tagline: 'Connecting molecules, manufacturers and markets' },
  { id: 'heorvia', href: 'https://heorvia.tech/', name: 'HEORvia', tagline: 'Decision pathway for HEOR and value realisation' },
  { id: 'aurion', href: ARIPA, name: 'Aurion', tagline: 'AI-powered intelligence for modern biopharma' },
];

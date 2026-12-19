// A Clinovate dashboard goes in public/clinovate/dashboard/ (its built files) and is kept on the dev branch only, so it can be
// tested locally; main is meant for the landing page only. Whatever leads to the dashboard checks this, so the same code
// builds with or without it. There is no dashboard yet, and the site has no Login button (not even in the menu, Nav.astro).
// Read at build time.
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

export const hasDashboard = existsSync(resolve(process.cwd(), 'public/clinovate/dashboard/index.html'));

// Contact section "reach us" (components/sections/Contact.astro, .cv-reach): each office card shows its live local time
// and lights its dot while the office is open: office hours, Monday to Friday, in its own time zone (data/contact.js;
// the same rule as the Contact page's "follow the sun" board). The card's accessible name says whether it is open.
// Updated once the page has been painted (time zone formatting is slow to set up), then on each new minute while the tab is visible.

const cards = [...document.querySelectorAll('.cv-office[data-tz]')];

if (cards.length) {
  const fmts = new Map();
  const fmt = (tz, o) => { const k = tz + JSON.stringify(o); if (!fmts.has(k)) fmts.set(k, new Intl.DateTimeFormat('en-US', { timeZone: tz, ...o })); return fmts.get(k); };

  function update() {
    const now = new Date();
    for (const c of cards) {
      const tz = c.dataset.tz, p = {};
      let time = '';
      try {
        fmt(tz, { weekday: 'long', hour: 'numeric', minute: '2-digit', hourCycle: 'h23' }).formatToParts(now).forEach((x) => { p[x.type] = x.value; });
        time = fmt(tz, { hour: 'numeric', minute: '2-digit' }).format(now);
      } catch { continue; }                          // an unknown zone: leave the card as rendered
      const min = (Number(p.hour) % 24) * 60 + Number(p.minute);
      const open = p.weekday !== 'Saturday' && p.weekday !== 'Sunday' && min >= Number(c.dataset.open) * 60 && min < Number(c.dataset.close) * 60;
      c.classList.toggle('is-open', open);
      const t = c.querySelector('[data-office-time]');
      if (t && t.textContent !== time) t.textContent = time;
      c.setAttribute('aria-label', `${c.dataset.office}. ${time} there, ${open ? 'open now' : 'closed now'}.`);
    }
  }

  // run on each new minute (re-armed whenever the tab comes back)
  let timer = 0;
  function arm() {
    clearTimeout(timer);
    if (document.hidden) return;
    update();
    timer = setTimeout(arm, 60000 - (Date.now() % 60000) + 50);
  }
  function begin() { document.addEventListener('visibilitychange', arm); arm(); }
  (window.__sk && window.__sk.idle || setTimeout)(begin);   // after the first paint (BaseLayout)
}

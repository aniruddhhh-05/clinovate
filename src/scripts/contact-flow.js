// Contact flow ([data-cf], src/components/sections/Contact.astro): the three contact steps drawn as one small scene.
//   1 Share your question: the message card's lines fill in, then a paper plane carries it to Aripa.
//   2 We match a specialist: the hub pulses, scans the three specialist areas and picks one.
//   3 We get in touch: a reply travels back to the card, which gets a check.
// A caption names the step and the form's matching step pill (.cx-steps li) lights up. It loops as a demo while on screen;
// once the visitor starts the form, the card's lines follow the form (name, email, company, message) and the demo stops;
// when the inquiry is sent (#form-success shows) the scene plays through and stays on step 3. If the visitor leaves the
// form empty, the demo resumes. Reduced motion: the finished scene, still. Without JS the markup is the finished scene.
const STEPS = ['Share your question', 'We match a specialist', 'We get in touch'];
const STOP = {};   // thrown to end a cancelled sequence

function init(root) {
  const svg = root.querySelector('svg');
  const form = document.getElementById('inquiry');
  const success = document.getElementById('form-success');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const out = svg.querySelector('#cf-out'), back = svg.querySelector('#cf-back');
  const spokes = [...svg.querySelectorAll('.cf-spoke')], sps = [...svg.querySelectorAll('.cf-sp')];
  const fills = [...svg.querySelectorAll('.cf-fill')];
  const plane = svg.querySelector('.cf-plane'), reply = svg.querySelector('.cf-reply');
  const cap = root.querySelector('.cf-cap'), capN = root.querySelector('[data-cf-n]'), capT = root.querySelector('[data-cf-t]');
  const formSteps = form ? [...form.querySelectorAll('.cx-steps li')] : [];
  const fields = form ? ['name', 'email', 'company', 'message'].map((n) => form.elements.namedItem(n)) : [];

  let gen = 0;            // bumped to cancel whatever sequence is running
  let mode = 'demo';      // demo | live (following the form) | sent
  let pick = 1;           // the specialist matched this round
  let visible = false, idle = 0, played = false;

  const wait = (ms, g) => new Promise((res, rej) => setTimeout(() => (g === gen ? res() : rej(STOP)), ms));
  const setFill = (i, f) => fills[i]?.style.setProperty('--f', String(f));

  // Step: data-stage drives the CSS; the caption and the form's step pills follow
  // quiet: at start-up, without restarting the caption's entrance (that needs a layout on the spot)
  function stage(s, quiet) {
    root.dataset.stage = s;
    const n = s === 'match' ? 1 : s === 'touch' || s === 'done' ? 2 : 0;
    formSteps.forEach((li, i) => li.classList.toggle('is-on', i === n));
    if (cap.dataset.n === String(n)) return;
    cap.dataset.n = String(n);
    capN.textContent = String(n + 1);
    capT.textContent = STEPS[n];
    if (quiet) { cap.classList.add('is-in'); return; }
    cap.classList.remove('is-in'); void cap.offsetWidth; cap.classList.add('is-in');
  }
  // first: at start-up. The transitions come back two frames later instead of after a layout forced on the spot, which
  // on a phone meant laying out the whole half-loaded page.
  function reset(first) {
    root.classList.add('cf-snap');           // no transitions while clearing
    fills.forEach((_, i) => setFill(i, 0));
    sps.forEach((s) => s.classList.remove('is-on', 'is-scan'));
    [out, back, ...spokes].forEach((p) => p.classList.remove('is-on'));
    plane.classList.remove('is-on'); reply.classList.remove('is-on');
    if (first) { requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('cf-snap'))); return; }
    void root.offsetWidth;
    root.classList.remove('cf-snap');
  }

  // Move a marker along one or more paths ([path, reversed]) over ms, eased, turned to the direction of travel
  function fly(el, legs, ms, g) {
    const lens = legs.map(([p]) => p.getTotalLength()), total = lens.reduce((a, b) => a + b, 0);
    const at = (p, L, s) => p.getPointAtLength(Math.max(0, Math.min(L, s)));
    el.classList.add('is-on');
    return new Promise((res, rej) => {
      const t0 = performance.now();
      const step = (now) => {
        if (g !== gen) { el.classList.remove('is-on'); rej(STOP); return; }
        const u = Math.min(1, (now - t0) / ms), e = u < 0.5 ? 4 * u * u * u : 1 - (-2 * u + 2) ** 3 / 2;
        let d = e * total, i = 0;
        while (i < legs.length - 1 && d > lens[i]) { d -= lens[i]; i++; }
        const [p, rev] = legs[i], L = lens[i], s = rev ? L - d : d, dir = rev ? -1 : 1;
        const a = at(p, L, s), b0 = at(p, L, s - dir * 0.6), b1 = at(p, L, s + dir * 0.6);
        const ang = (Math.atan2(b1.y - b0.y, b1.x - b0.x) * 180) / Math.PI;
        el.setAttribute('transform', `translate(${a.x.toFixed(1)} ${a.y.toFixed(1)}) rotate(${ang.toFixed(1)})`);
        if (u < 1) requestAnimationFrame(step);
        else { el.classList.remove('is-on'); res(); }
      };
      requestAnimationFrame(step);
    });
  }

  async function send(g) {
    stage('send'); out.classList.add('is-on');
    await fly(plane, [[out, false]], 1100, g);
    out.classList.remove('is-on');
  }
  async function match(g) {
    stage('match');
    await wait(450, g);
    for (const s of sps) { s.classList.add('is-scan'); await wait(230, g); s.classList.remove('is-scan'); }
    spokes[pick].classList.add('is-on'); sps[pick].classList.add('is-on');
    await wait(1100, g);
  }
  async function touch(g) {
    stage('touch'); spokes[pick].classList.remove('is-on'); back.classList.add('is-on');
    await fly(reply, [[spokes[pick], true], [back, false]], 1400, g);
    back.classList.remove('is-on');
    stage('done');
  }
  const caught = (e) => { if (e !== STOP) throw e; };

  // Demo loop: a different specialist each round
  async function demo(g) {
    for (;;) {
      pick = (pick + 1) % sps.length;
      reset(); stage('compose');
      await wait(600, g);
      for (let i = 0; i < fills.length; i++) { setFill(i, 1); await wait(380, g); }
      await wait(500, g);
      await send(g); await match(g); await touch(g);
      await wait(2600, g);
      root.classList.add('is-out'); await wait(450, g); root.classList.remove('is-out');
    }
  }
  const startDemo = () => { const g = ++gen; played = true; demo(g).catch(caught); };
  const finished = (first) => { reset(first); fills.forEach((_, i) => setFill(i, 1)); spokes[pick].classList.add('is-on'); sps[pick].classList.add('is-on'); stage('done', first); };

  // Following the form: one line per field; the message line fills with its length
  const follow = () => fields.forEach((el, i) => setFill(i, !el ? 0 : i === 3 ? Math.min(1, el.value.trim().length / 80) : el.value.trim() ? 1 : 0));
  const empty = () => fields.every((el) => !el || !el.value.trim());

  if (reduce) finished(true); else { reset(true); stage('compose', true); }

  if (form) {
    form.addEventListener('focusin', () => {
      clearTimeout(idle);
      if (mode !== 'demo') return;
      mode = 'live'; gen++;
      reset(); stage('compose'); follow();
    });
    form.addEventListener('input', () => { if (mode === 'live') follow(); });
    form.addEventListener('focusout', () => {
      clearTimeout(idle);
      idle = setTimeout(() => {
        if (mode !== 'live' || form.contains(document.activeElement) || !empty()) return;
        mode = 'demo';
        if (reduce) finished(); else if (visible) startDemo();
      }, 6000);
    });
  }
  // Inquiry sent: play the rest of the flow once and stay on step 3
  if (success) new MutationObserver(() => {
    if (success.hidden || mode === 'sent') return;
    mode = 'sent'; clearTimeout(idle);
    const g = ++gen;
    if (reduce) { finished(); return; }
    fills.forEach((_, i) => setFill(i, 1));
    (async () => { await wait(300, g); await send(g); await match(g); await touch(g); })().catch(caught);
  }).observe(success, { attributes: true, attributeFilter: ['hidden'] });

  // Run the demo only while the scene is on screen
  if (!reduce) new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (mode !== 'demo') return;
    if (visible) startDemo(); else { gen++; if (played) { reset(); stage('compose'); } }   // not yet played: already at the start
  }, { threshold: 0.2 }).observe(root);
}

const cfRoot = document.querySelector('[data-cf]');
if (cfRoot) init(cfRoot);

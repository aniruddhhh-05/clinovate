const root = document.querySelector('[data-chatbot]');

if (root) {
  const log = root.querySelector('.ac-log');
  const input = root.querySelector('input');
  const form = root.querySelector('[data-chat-form]');
  const sheet = root.querySelector('[data-call-sheet]');
  let greeted = false;

  const kb = {
    platform: 'Aripa Connect has six platforms on one intelligence layer: <b>Aurion</b>, <b>Bio360</b>, <b>Clinovate</b>, <b>HEORvia</b>, <b>MolecuLens</b> and <b>Nexigen</b>. Which one would you like to know more about?',
    aurion: '<b>Aurion</b> lets you search scientific, clinical and market evidence in plain language. Every answer comes with links to the trial, filing or paper behind it.',
    bio360: '<b>Bio360</b> gives real-time visibility across companies, assets and deals, so business development and strategy teams see changes the day they land.',
    clinovate: '<b>Clinovate</b> benchmarks eligibility criteria, sites and enrolment against comparable trials before and during your study.',
    heorvia: '<b>HEORvia</b> tracks HTA decisions, pricing and evidence requirements across markets, to plan access with fewer surprises.',
    moleculens: '<b>MolecuLens</b> puts genetics, patents and exclusivities in one timeline, so you can see loss-of-exclusivity and lifecycle opportunities early.',
    nexigen: '<b>Nexigen</b> maps the global API and finished-dose manufacturing ecosystem, with regulatory status for every supplier.',
    demo: 'Happy to set that up. Use the <a href="/#contact">contact form</a> or email <a href="mailto:info@aripaconnect.com">info@aripaconnect.com</a> and a specialist will get back to you.',
    office: 'We have offices in Sugar Land, TX; Harrow, UK; and Hyderabad, India. Tap WhatsApp, Email, or use the contact page to reach the team.',
    career: 'We are hiring. See <a href="https://aripaconnect.com/careers">Careers</a> or write to <a href="mailto:careers@aripaconnect.com">careers@aripaconnect.com</a>.'
  };

  function add(html, who = 'bot') {
    const item = document.createElement('div');
    item.className = `ac-msg ${who === 'me' ? 'ac-me' : 'ac-bot'}`;
    if (who === 'me') item.textContent = html; else item.innerHTML = html;
    log.appendChild(item); log.scrollTop = log.scrollHeight;
  }

  function chips(items) {
    const wrap = document.createElement('div'); wrap.className = 'ac-chips';
    items.forEach((label) => { const button = document.createElement('button'); button.type = 'button'; button.className = 'ac-chip'; button.textContent = label; button.onclick = () => { wrap.remove(); ask(label); }; wrap.appendChild(button); });
    log.appendChild(wrap); log.scrollTop = log.scrollHeight;
  }

  function answer(question) {
    const q = question.toLowerCase();
    for (const key of ['aurion', 'bio360', 'clinovate', 'heorvia', 'moleculens', 'nexigen']) if (q.includes(key) || q.includes(key.replace('360', ' 360'))) return [kb[key], ['Book a demo', 'Other platforms']];
    if (/platform|product|offer|solution/.test(q)) return [kb.platform, ['Aurion', 'Bio360', 'Clinovate', 'HEORvia', 'MolecuLens', 'Nexigen']];
    if (/demo|pricing|price|trial|meeting|talk to/.test(q)) return [kb.demo, ['Our platforms', 'Our offices']];
    if (/office|where|location|address|call|phone/.test(q)) return [kb.office, ['Book a demo']];
    if (/career|job|hiring|work|role|vacanc/.test(q)) return [kb.career, ['Our platforms']];
    return ['Thanks for your question. A specialist can give you the best answer. Ask me about our platforms, offices, careers or a demo.', ['Our platforms', 'Book a demo', 'Careers']];
  }

  function ask(question) {
    add(question, 'me'); const typing = document.createElement('div'); typing.className = 'ac-msg ac-bot ac-typing'; typing.innerHTML = '<i></i><i></i><i></i>'; log.appendChild(typing); log.scrollTop = log.scrollHeight;
    window.setTimeout(() => { typing.remove(); const [message, suggestions] = answer(question.replace('Other platforms', 'platforms')); add(message); chips(suggestions); }, 650);
  }

  function setOpen(open) { root.classList.toggle('is-open', open); root.querySelector('[data-chat-open]').setAttribute('aria-expanded', String(open)); root.querySelector('.ac-panel').setAttribute('aria-hidden', String(!open)); if (open && !greeted) { greeted = true; window.setTimeout(() => { add("Hi! I'm Aripa, the Aripa Connect assistant. Ask me about our six platforms, a demo, our offices or careers."); chips(['Our platforms', 'Book a demo', 'Our offices', 'Careers']); }, 300); } if (open) window.setTimeout(() => input.focus(), 350); }
  root.querySelector('[data-chat-open]').onclick = () => setOpen(true);
  root.querySelector('[data-chat-close]').onclick = () => { setOpen(false); root.querySelector('[data-chat-open]').focus(); };
  root.querySelector('[data-chat-action="call"]').onclick = () => { setOpen(true); sheet.classList.add('is-on'); sheet.setAttribute('aria-hidden', 'false'); };
  root.querySelector('[data-chat-action="email"]').onclick = () => { window.location.href = 'mailto:info@aripaconnect.com'; };
  root.addEventListener('click', (event) => { if (event.target.closest('[data-call-back]')) { sheet.classList.remove('is-on'); sheet.setAttribute('aria-hidden', 'true'); } });
  form.onsubmit = (event) => { event.preventDefault(); const question = input.value.trim(); if (!question) return; input.value = ''; sheet.classList.remove('is-on'); ask(question); };
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && root.classList.contains('is-open')) setOpen(false); });
}

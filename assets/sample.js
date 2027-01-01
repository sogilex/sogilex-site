// "Get a free sample" (homepage): any business; a menu sample for restaurants, a website sample for everyone else. Saves the request in Supabase (table sample_requests: anyone can add one,
// nobody can read them back through the API), and the database then emails it to hello@sogilex.com.
(() => {
  const URL = 'https://sdltqbctuieyjlujsdhj.supabase.co/rest/v1/sample_requests';
  const KEY = 'sb_publishable_SLyXLfw7hZQTL_xEpofo8g_XgKZZStM'; // public by design
  const form = document.getElementById('sample-form');
  if (!form) return;
  const status = form.querySelector('.form-status');
  const button = form.querySelector('button[type="submit"]');
  const say = (text, err) => { status.textContent = text; status.classList.toggle('err', !!err); };
  const noteText = () => {
    const kind = (form.elements.kind ? form.elements.kind.value.trim() : '').slice(0, 80);
    const needs = [...form.querySelectorAll('input[name="needs"]:checked')].map((c) => c.value).join(', ');
    const lines = [kind && `Kind of business: ${kind}`, needs && `Needs: ${needs}`, form.elements.note.value.trim()].filter(Boolean);
    return lines.length ? lines.join('\n').slice(0, 1000) : null;
  };
  // Coming from the website check (/check/): its result goes into the notes, where the person can read, change or delete it.
  try {
    const check = JSON.parse(sessionStorage.getItem('sogilex:check') || 'null');
    sessionStorage.removeItem('sogilex:check');
    if (check && typeof check.note === 'string' && !form.elements.note.value) {
      form.elements.note.value = check.note.slice(0, 800);
      const need = [...form.querySelectorAll('input[name="needs"]')].find((c) => c.value === check.need);
      if (need) need.checked = true;
    }
  } catch { /* storage blocked: the form just starts empty */ }
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (form.elements.website.value) return; // a bot filled the hidden field
    const v = (n) => form.elements[n].value.trim();
    for (const n of ['restaurant', 'name', 'email']) {
      const el = form.elements[n];
      const bad = !v(n) || !el.checkValidity();
      el.setAttribute('aria-invalid', String(bad));
      if (bad) { say(n === 'email' && v(n) ? 'Please check your email address.' : 'Please fill in your business name, your name and your email.', true); el.focus(); return; }
    }
    button.disabled = true; say('Sending…');
    try {
      const res = await fetch(URL, {
        method: 'POST',
        headers: { apikey: KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        // The table has no columns for the kind of business or what they need: they lead the note (at most 1000 characters).
        body: JSON.stringify({ restaurant: v('restaurant'), name: v('name'), email: v('email'), phone: v('phone') || null, note: noteText() }),
      });
      if (!res.ok) {
        let msg = '';
        try { const j = await res.json(); if (j && j.code === 'P0001') msg = j.message; } catch { /* not JSON */ }
        throw new Error(msg);
      }
      form.classList.add('done');
      say("Thanks! We'll be in touch within one business day.");
      form.reset();
    } catch (err) {
      say((err && err.message) || "That didn't go through. Try again, or email hello@sogilex.com.", true);
    } finally { button.disabled = false; }
  });
})();

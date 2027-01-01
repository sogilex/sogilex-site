// The website check (/check/): five questions, scored here in the browser. Nothing is sent anywhere. Pressing
// "Get a free sample" puts the result in this tab's storage so the homepage form can show it in its notes (sample.js).
(() => {
  const form = document.getElementById('check-form');
  if (!form) return;
  document.documentElement.classList.add('js-check'); // without this script every "How to fix it" is simply shown
  const $ = (id) => document.getElementById(id);
  const qs = [...form.querySelectorAll('.check-q')];
  const status = form.querySelector('.form-status');
  const answer = (q) => { const c = q.querySelector('input:checked'); return c ? c.value : null; };
  const result = $('check-result');
  form.querySelector('.check-go').hidden = false;
  let need = 'Redo my website';
  let note = '';

  form.addEventListener('change', (e) => {
    const q = e.target.closest('.check-q');
    q.classList.remove('missed');
    q.querySelector('.check-tip').classList.toggle('on', answer(q) !== 'yes');
    if (!result.hidden) show(); // changing an answer updates a result already on screen
    const left = qs.filter((x) => !answer(x)).length;
    status.textContent = left ? `${left} to go` : '';
  });

  function show() {
    const yes = qs.filter((q) => answer(q) === 'yes');
    const no = qs.filter((q) => answer(q) === 'no');
    const unsure = qs.filter((q) => answer(q) === 'unsure');
    const n = yes.length;
    $('score').textContent = n;
    const [title, text] = n === 5 ? ['Your website is in good shape.', 'It covers what customers look for first, so you may not need us. Check it again whenever your hours or prices change.']
      : n >= 3 ? ['Close. A few things to sort out.', 'Start at the top of this list. Some of these take minutes.']
        : ['There\'s some work to do.', 'The good news: you now know exactly what. Start at the top of this list.'];
    $('result-title').textContent = title;
    $('result-text').textContent = text;
    $('result-list').replaceChildren(...[...no.map((q) => q.dataset.short), ...unsure.map((q) => `Worth checking: ${q.querySelector('legend').lastChild.textContent}`)].map((t) => {
      const li = document.createElement('li'); li.textContent = t; return li;
    }));
    note = [`Website check: ${n} of 5.`, no.length && `To fix: ${no.map((q) => q.dataset.short).join('; ')}.`, unsure.length && `Not sure: ${unsure.map((q) => q.querySelector('legend').lastChild.textContent).join(' ')}`].filter(Boolean).join('\n');
    $('result-cta').textContent = n === 5 ? 'See a free sample anyway' : 'Get a free sample';
    result.hidden = false;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const missed = qs.filter((q) => !answer(q));
    qs.forEach((q) => q.classList.toggle('missed', missed.includes(q)));
    if (missed.length) {
      status.textContent = missed.length === 1 ? 'One question still needs an answer.' : `${missed.length} questions still need an answer.`;
      missed[0].querySelector('input').focus();
      return;
    }
    status.textContent = '';
    show();
    result.focus();
    result.scrollIntoView({ block: 'start' });
  });

  const keep = (data) => { try { sessionStorage.setItem('sogilex:check', JSON.stringify(data)); } catch { /* the form just starts empty */ } };
  $('result-cta').addEventListener('click', () => keep({ note, need }));
  $('no-site').addEventListener('click', () => keep({ note: "We don't have a website yet.", need: 'New website' }));
  $('again').addEventListener('click', () => {
    form.reset(); result.hidden = true; status.textContent = '';
    qs.forEach((q) => q.querySelector('.check-tip').classList.remove('on'));
    qs[0].querySelector('input').focus();
  });
})();

// Phones: a "Get a free sample" button that stays at the bottom of the screen (styles in site.css, .sticky-cta).
// It shows after scrolling past the top, and steps aside while the form, another "free sample" button or the footer is
// on screen, so it never covers them or doubles up.
(() => {
  if (!('IntersectionObserver' in window)) return;
  const form = document.getElementById('sample-form');
  const bar = document.createElement('div');
  bar.className = 'sticky-cta';
  bar.hidden = true;
  const link = document.createElement('a');
  link.className = 'btn btn-primary';
  link.href = form ? '#sample-form' : '/#sample-form';
  link.textContent = 'Get a free sample';
  bar.append(link);
  const watched = [form, document.querySelector('.site-footer'), ...document.querySelectorAll('main a[href$="#sample-form"]')].filter(Boolean);
  document.querySelector('main').append(bar);
  const onScreen = new Set();
  const update = () => { bar.hidden = scrollY < 500 || onScreen.size > 0; };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => (e.isIntersecting ? onScreen.add(e.target) : onScreen.delete(e.target)));
    update();
  });
  watched.forEach((el) => io.observe(el));
  addEventListener('scroll', update, { passive: true });
})();

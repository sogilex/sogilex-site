// Visitor counts for sogilex.com with Cloudflare Web Analytics: no cookies, no ads. Off until TOKEN is filled in.
// TOKEN: Cloudflare dashboard > Web Analytics > Add a site > sogilex.com > the "token" in the snippet (not a secret).
// Only the live site counts, and browsers that ask not to be tracked are skipped. /privacy/ describes this: keep it true.
(() => {
  const TOKEN = '';
  if (!/^[0-9a-f]{32}$/.test(TOKEN)) return;
  if (location.hostname !== 'sogilex.com') return;
  if (navigator.globalPrivacyControl || navigator.doNotTrack === '1') return;
  const s = document.createElement('script');
  s.defer = true;
  s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  s.setAttribute('data-cf-beacon', JSON.stringify({ token: TOKEN }));
  document.head.append(s);
})();

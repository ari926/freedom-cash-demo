/* Counts visits, screens and clicks with GoatCounter (no cookies, no names).
   Only runs on the public link. Set SITE to the GoatCounter site name. */
(function(){
  const SITE = 'freedomcash';
  if (!SITE || location.hostname !== 'ari926.github.io') return;
  const wait = [];
  let last = '';
  const send = (path, title, event) => {
    const hit = { path, title, event: !!event };
    window.goatcounter && window.goatcounter.count ? window.goatcounter.count(hit) : wait.push(hit);
  };
  const page = (path, title) => { if (path !== last) { last = path; send(path, title); } };
  const wrap = (name, after) => {
    const was = window[name];
    window[name] = function(...a){ const r = was.apply(this, a); after(...a); return r; };
  };
  window.goatcounter = { no_onload: true };
  const s = document.createElement('script');
  s.async = true; s.src = 'https://gc.zgo.at/count.js';
  s.dataset.goatcounter = `https://${SITE}.goatcounter.com/count`;
  s.onload = () => wait.splice(0).forEach(h => window.goatcounter.count(h));
  document.head.append(s);

  if (typeof showStep === 'function') {          /* start screen, app, tutorial, video */
    const cover = () => {
      const es = location.hash === '#video-es';
      if (mode === 'portal') page('/start', 'Start screen');
      if (mode === 'done') page('/tutorial/finished', 'Tutorial: finished');
      if (mode === 'video') page(es ? '/video/spanish' : '/video/english', es ? 'Video page: Spanish' : 'Video page: English');
    };
    const tut = () => page(`/tutorial/step-${String(step+1).padStart(2,'0')}`, `Tutorial step ${step+1}: ${STEPS[step].t}`);
    const app = id => page(`/app/${id}`, `App screen: ${id}`);
    wrap('setMode', cover);
    wrap('showStep', () => { if (mode === 'tutorial') tut(); });
    wrap('go', id => { if (mode === 'app') app(id); });
    if (mode === 'tutorial') tut();
    else if (mode === 'app') app(location.hash === '#machine' ? 'walkup' : location.hash.startsWith('#deposit') ? 'deposit' : 'signin');
    else cover();
  } else {                                       /* website and brand guide */
    const brand = /brand\.html$/.test(location.pathname);
    page(brand ? '/website/brand-guide' : '/website', brand ? 'Brand guide' : 'Website');
    document.addEventListener('click', e => {
      const el = e.target.closest('a,button,summary');
      if (el) send('website-click: ' + el.textContent.trim().replace(/\s+/g,' ').slice(0,60), '', true);
    }, true);
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(list => list.forEach(x => {
        if (!x.isIntersecting) return;
        io.unobserve(x.target); send('website-section: ' + x.target.id, '', true);
      }), { rootMargin: '-45% 0px -45% 0px' });
      document.querySelectorAll('main section[id]').forEach(x => io.observe(x));
    }
  }
  const seen = new Set();
  ['play','ended'].forEach(t => document.addEventListener(t, e => {
    const k = `video-${t === 'play' ? 'played' : 'finished'}: ${/-es\.mp4/.test(e.target.currentSrc) ? 'spanish' : 'english'}`;
    if (!seen.has(k)) { seen.add(k); send(k, '', true); }
  }, true));
})();

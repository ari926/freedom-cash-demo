/* Start screen and step-by-step tutorial. Runs on the same screens as the app (app.js, machine.js). */
const WITH_CASH = { loaded:true, balance:1020 }, AFTER_SEND = { loaded:true, sent:true, balance:635.20 };
/* s: screen, on: [selector, text] to highlight, st: story state the screen starts from */
const CHAPTERS = [
  ['Load cash at a machine', [
    { s:'signin', on:['#screen .btn'], t:'Sign in', d:'Tap Sign in with Face ID.', w:'Luis opens the app. His face is his password.' },
    { s:'home', on:['.qa.primary'], t:'Start a cash load', d:'Tap Load cash.', w:'This is his home screen. He has $120 in his wallet and wants to add $900 in cash.' },
    { s:'machines', on:['#screen .row','Centro Market'], t:'Find a machine', d:'Tap Centro Market.', w:'The map shows the closest machines, which ones are open, and how far the walk is.' },
    { s:'walkup', on:['.walk-cta'], t:'Walk up to the machine', d:'Click Walk up to the machine.', w:'This is what it looks like in the store. The picture is a concept.' },
    { s:'welcome', on:['.k-btn'], t:'Press Start', d:'Click Start on the machine.', w:'The machine and the phone work together from here on.' },
    { s:'qr', on:['.k-qr'], t:'Scan the QR code', d:'Click the QR code to scan it.', w:'The machine makes a new code for every deposit. It works once and expires in 2 minutes.' },
    { s:'scan', on:['#screen .footer-cta .btn'], t:'Open the deposit', d:'Tap Open my deposit.', w:'The phone read the code. It now knows which machine Luis is standing at.' },
    { s:'deposit', on:['#screen .footer-cta .btn'], t:'Check the deposit', d:"Tap Confirm it's me.", w:'The deposit is tied to Luis and his wallet. The cash slot is still locked.' },
    { s:'face', on:['#screen .btn'], t:'Pass the face check', d:'Tap Continue to the machine.', w:"His face matches the ID on his account, so the cash slot unlocks." },
    { s:'insert', on:['button.slot'], t:'Put in the cash', d:'Click the cash slot.', w:'Luis feeds his bills into the machine. It takes $1 to $100 bills.' },
    { s:'counting', on:['#screen .footer-cta .btn'], t:'Watch the count', d:'Wait for $900, then tap Done.', w:'The machine and the phone show the same total, bill by bill.' },
    { s:'loaded', on:['#screen .btn','Send money now'], st:WITH_CASH, t:'The money is in the wallet', d:'Tap Send money now.', w:'Luis can use the $900 right away. NST picks up the cash from the machine later.' }
  ]],
  ['Send money home', [
    { s:'recipients', on:['#screen .row','Maria López'], st:WITH_CASH, t:'Choose who gets it', d:'Tap Maria López.', w:'People he has sent to before are saved here.' },
    { s:'amount', on:['#screen .footer-cta .btn'], st:WITH_CASH, t:'Enter the amount', d:'Tap Continue.', w:'He sees what Maria gets in pesos, the $1 fee, and the 1% federal tax on its own line.' },
    { s:'delivery', on:['#screen .footer-cta .btn'], st:WITH_CASH, t:'Choose how she gets it', d:'Tap Review transfer.', w:'Bank deposit, cash pickup or mobile wallet. This send is paid from the cash he loaded.' },
    { s:'review', on:['#screen .footer-cta .btn'], st:WITH_CASH, t:'Check it and send', d:'Tap Send $384.80.', w:'$380.00 to Maria, a $1.00 fee and $3.80 in tax. The tax goes to the IRS.' },
    { s:'sent', on:['#screen .btn','Track transfer'], st:AFTER_SEND, t:'Money is on its way', d:'Tap Track transfer.', w:'He gets a confirmation number and sees what is left in his wallet.' },
    { s:'txdetail', on:null, st:AFTER_SEND, t:'Track it', d:'Look over the steps.', w:"He can follow the money until it reaches Maria's account." }
  ]],
  ['Pay from a bank instead', [
    { s:'delivery', on:['#screen .opt','Pay from your bank'], st:WITH_CASH, t:'Use a bank account', d:'Tap Pay from your bank.', w:'Here is the same $380 send, paid from a US bank account and not from cash.' },
    { s:'linkbank', on:['#screen .footer-cta .btn'], st:WITH_CASH, t:'Link the bank', d:'Tap Link Chase checking.', w:'He logs in to his bank once. After that it stays linked.' },
    { s:'delivery', on:['#screen .footer-cta .btn'], st:{...WITH_CASH, bankLinked:true, payFrom:'bank'}, t:'Pay from Chase', d:'Tap Review transfer.', w:'Chase is now picked as the way to pay.' },
    { s:'review', on:['#screen .footer-cta .btn'], st:{...WITH_CASH, bankLinked:true, payFrom:'bank'}, t:'No 1% tax', d:'Tap Send $381.00.', w:'The 1% tax is only on sends paid with cash, so the total is $381.00 here and $384.80 with cash.' }
  ]],
  ['Pay a bill', [
    { s:'home', on:['.qa','Pay bills'], st:AFTER_SEND, t:'Pay a bill', d:'Tap Pay bills.', w:'The money left in the wallet can pay bills too.' },
    { s:'bills', on:['#screen .footer-cta .btn'], st:AFTER_SEND, t:'Pay the electric bill', d:'Tap Pay $86.40.', w:'He picks the bill, checks the amount and pays from his wallet.' },
    { s:'billpaid', on:null, st:{...AFTER_SEND, billPaid:true, balance:548.80}, t:'Bill paid', d:"That's the whole app.", w:'He gets a confirmation number for his records.' }
  ]]
];
const STEPS = CHAPTERS.flatMap(([c, list], ci) => list.map((x, i) => ({...x, c, ci, first:i===0})));
const FRESH = { balance:120, loaded:false, sent:false, billPaid:false, delivery:'bank', payFrom:'wallet', bankLinked:false, store:'centro', count:0 };
const $id = x => document.getElementById(x);
let mode = 'portal', step = 0;

function setMode(m){
  mode = m;
  document.body.dataset.mode = m;
  const cover = m === 'portal' || m === 'done' || m === 'video';
  $id('portal').hidden = !cover;
  $id('stage').hidden = cover;
  $id('coach').hidden = m !== 'tutorial';
  $id('ring').hidden = true;
  if (cover) { leaveStep(); m === 'video' ? drawVideo() : drawPortal(m === 'done'); } else $id('portal').innerHTML = '';
  scrollTo(0, 0);
}
/* one player; the buttons swap the language and start it again */
function drawVideo(){
  const es = location.hash === '#video-es', f = es ? 'video-es' : 'video-en';
  $id('portal').innerHTML = `
  <div class="v-in">
    <div class="v-top"><a class="v-back" href="#">${ic('back',20,2)} Start screen</a>
      <nav class="v-lang" aria-label="Video language"><a href="#video"${es?'':' aria-current="true"'}>English</a><a href="#video-es" lang="es"${es?' aria-current="true"':''}>Español</a></nav></div>
    <video class="v-play" src="${f}.mp4" poster="${f}.jpg" controls playsinline preload="metadata" aria-label="Freedom Cash 30 second video, ${es?'Spanish':'English'}"></video>
  </div>`;
  $id('portal').querySelector('video').play().catch(() => {});   /* if the browser blocks it, the play button is there */
}
function drawPortal(done){
  $id('portal').innerHTML = `
  <div class="p-in">
    <div class="brand p-brand"><span class="brand-mark">FC</span>Freedom Cash</div>
    <h1>${done ? "That's the whole app" : 'From the store down the street to family overseas.'}</h1>
    <p class="p-sub">${done ? 'Now try it yourself, or go through the steps again.' : 'New here? Start with the tutorial. Or open the app, the video or the website.'}</p>
    <div class="p-cards">
      <a class="p-card" href="#tutorial">
        <span class="p-pic photo"><img src="walkup.jpg" alt=""></span>
        <span class="p-txt"><b>Tutorial</b><span>${STEPS.length} short steps. We show you where to click on each screen.</span><i>${done ? 'Start over' : 'Start the tutorial'} ${ic('chev',18,2)}</i></span>
      </a>
      <a class="p-card" href="#app">
        <span class="p-pic"><span class="mini" aria-hidden="true" inert></span></span>
        <span class="p-txt"><b>App</b><span>Click anything, in any order. Nothing here is real money.</span><i>Open the app ${ic('chev',18,2)}</i></span>
      </a>
      <a class="p-card" href="#video">
        <span class="p-pic photo vid"><img src="video-card.jpg" alt=""><span class="v-ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="24" height="24"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg></span></span>
        <span class="p-txt"><b>Video</b><span>See how it works in 30 seconds. English or Spanish.</span><i>Watch the video ${ic('chev',18,2)}</i></span>
      </a>
      <a class="p-card" href="site/index.html">
        <span class="p-pic photo web"><img src="site-card.jpg" alt=""></span>
        <span class="p-txt"><b>Website</b><span>What customers would see online. English or Spanish.</span><i>Open the website ${ic('chev',18,2)}</i></span>
      </a>
    </div>
    <p class="p-note">Draft for review. Names, balances and rates are examples, and the machine picture is a concept.</p>
  </div>`;
  /* the app card shows the real home screen */
  const was = {...S}; Object.assign(S, FRESH);
  $id('portal').querySelector('.mini').innerHTML = `<span class="mini-in">${screens.home()}</span>`;
  Object.assign(S, was);
}

function target(){
  const on = STEPS[step].on;
  if (!on) return $id('c-next');
  return [...document.querySelectorAll(on[0])].find(e => !on[1] || e.textContent.includes(on[1]));
}
function showStep(n){
  if (n >= STEPS.length) { location.hash = '#done'; return; }
  step = Math.max(0, n);
  const x = STEPS[step];
  if (mode !== 'tutorial') setMode('tutorial');
  Object.assign(S, FRESH, x.st || {});
  go(x.s);
  history.replaceState(null, '', `#tutorial-${step+1}`);
  $id('coach').innerHTML = `
    <div class="c-top"><span>${x.c}</span><span class="num">Step ${step+1} of ${STEPS.length}</span></div>
    <div class="c-bar"><i style="width:${(step+1)/STEPS.length*100}%"></i></div>
    <div class="c-text" aria-live="polite"><h2>${x.t}</h2><p class="c-do">${x.d}</p><p class="c-why">${x.w}</p></div>
    <div class="c-btns"><button class="btn secondary" ${step?'':'disabled'} aria-label="Back" onclick="showStep(step-1)"><span class="lbl">Back</span>${ic('back',22,2.2)}</button><button class="btn" id="c-next" aria-label="${step===STEPS.length-1?'Finish':'Next'}" onclick="showStep(step+1)"><span class="lbl">${step===STEPS.length-1?'Finish':'Next'}</span>${ic(step===STEPS.length-1?'check':'chev',22,2.2)}</button></div>
    <nav class="c-ch" aria-label="Tutorial parts">${CHAPTERS.map(([c],i) => `<button class="${i===x.ci?'on':''}" onclick="showStep(${STEPS.findIndex(s => s.ci===i)})"><span class="n">${i+1}</span>${c}</button>`).join('')}</nav>
    <div class="c-links"><a href="#">Start screen</a><a href="#app">Open the app</a></div>`;
  $id('tb-step').textContent = `Step ${step+1} of ${STEPS.length}`;
  $id('tb-bar').style.width = `${(step+1)/STEPS.length*100}%`;
  const el = target();
  if (x.on && el && !el.closest('.footer-cta')) {
    const scr = $id('screen'), r = el.getBoundingClientRect(), b = scr.getBoundingClientRect();
    if (scr.contains(el) && r.bottom > b.bottom - 90) scr.scrollTop += r.bottom - b.bottom + 110;
  }
}
/* the ring follows the thing to click, even while the screen scrolls or redraws */
function follow(){
  if (mode === 'tutorial') {
    const el = target(), ring = $id('ring'), r = el && el.getBoundingClientRect();
    const box = el && (el.closest('.screen') || el.closest('.atm') || document.documentElement).getBoundingClientRect();
    const show = r && r.width && !el.disabled && r.top < box.bottom - 8 && r.bottom > box.top + 8;
    ring.hidden = !show;
    if (show) {
      const p = 5;
      ring.style.cssText = `left:${r.left-p}px;top:${r.top-p}px;width:${r.width+2*p}px;height:${r.height+2*p}px;border-radius:${parseFloat(getComputedStyle(el).borderRadius)+p || 12}px`;
    }
  }
  requestAnimationFrame(follow);
}
/* in the tutorial only the highlighted spot moves you forward */
document.addEventListener('click', e => {
  if (mode !== 'tutorial' || !e.target.closest('#device, #atm-wrap')) return;
  e.preventDefault(); e.stopPropagation();
  const el = target();
  if (STEPS[step].on && el && !el.disabled && (el.contains(e.target) || e.target.closest('button')?.contains(el))) { showStep(step+1); return; }
  const c = $id('ring'); c.classList.remove('nudge'); void c.offsetWidth; c.classList.add('nudge');
}, true);
document.addEventListener('keydown', e => {
  if (mode !== 'tutorial' || e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.key === 'ArrowRight') showStep(step+1);
  if (e.key === 'ArrowLeft' && step) showStep(step-1);
});

/* links: # start screen, #tutorial, #tutorial-5, #app, #machine, #video, #video-es, #deposit=XXXX-XXXX */
function route(){
  const h = location.hash, t = h.match(/^#tutorial(?:-(\d+))?$/), d = h.match(/^#deposit=([A-Z0-9]{4}-[A-Z0-9]{4})$/);
  if (t) return showStep(Math.min(STEPS.length, +(t[1] || 1)) - 1);
  if (h === '#done') return setMode('done');
  if (h === '#video' || h === '#video-es') return setMode('video');
  if (!d && h !== '#app' && h !== '#machine') return setMode('portal');
  setMode('app');
  Object.assign(S, FRESH);
  if (d) S.session = d[1];
  go(d ? 'deposit' : h === '#machine' ? 'walkup' : 'signin');
}
window.addEventListener('hashchange', route);
route();
requestAnimationFrame(follow);

/* The Freedom Cash machine (reverse ATM) shown next to the phone. Uses S, ic, money, go from app.js. */
const DEMO_URL = 'https://ari926.github.io/freedom-cash-demo/';
const BILLS = [100,100,100,100,100,50,50,50,50,20,20,20,20,20,20,20,20,10,10,10,5,5];
const CODE_SECONDS = 120;
let stepTimer = null, secondsLeft = CODE_SECONDS;

function newCode(){
  const set = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const r = crypto.getRandomValues(new Uint8Array(8));
  const c = [...r].map(n => set[n % 32]).join('');
  return c.slice(0,4) + '-' + c.slice(4);
}
function qrSvg(){
  const q = qrcode(0, 'M');
  q.addData(`${DEMO_URL}#deposit=${S.session}`);
  q.make();
  const n = q.getModuleCount();
  let d = '';
  for (let y=0;y<n;y++) for (let x=0;x<n;x++) if (q.isDark(y,x)) d += `M${x} ${y}h1v1h-1z`;
  return `<svg viewBox="-3 -3 ${n+6} ${n+6}" shape-rendering="crispEdges" role="img" aria-label="QR code for deposit ${S.session}"><rect x="-3" y="-3" width="${n+6}" height="${n+6}" fill="#fff"/><path d="${d}" fill="#0B1F33"/></svg>`;
}
function countState(){
  const seen = BILLS.slice(0, S.count);
  return {
    rows: [100,50,20,10,5].map(d => [d, seen.filter(b => b===d).length]),
    bills: seen.length, total: seen.reduce((a,b) => a+b, 0), done: seen.length === BILLS.length
  };
}
function finishLoad(){ S.loaded = true; S.balance = 1020; go('loaded'); }

function leaveStep(){ clearInterval(stepTimer); stepTimer = null; }
const clock = s => `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;

/* whose turn it is: on small screens only that side is shown */
const TURN = { walkup:'machine', welcome:'machine', qr:'machine', scan:'phone', deposit:'phone', face:'phone', insert:'machine', counting:'phone', loaded:'phone' };
const ATM_CAPTION = {
  walkup:'What the machine looks like in the store',
  welcome:'The machine greets the customer',
  qr:'A new code every time. Click it, or scan it with a real phone',
  scan:'Waiting for the phone to open the deposit',
  deposit:'The slot stays locked until we know who it is',
  face:'Face matched, slot unlocked',
  insert:'Click the cash slot to put in the example cash',
  counting:'Both screens show the same count',
  loaded:'Done. The cash stays locked in the machine until NST picks it up'
};

const kioskScreens = {
welcome: () => `
  <div class="k-mark">FC</div>
  <div class="k-hi">Welcome</div>
  <div class="k-h k-line">From the store down the street to family overseas.</div>
  <div class="k-p">Turn cash into money you can send home or use to pay bills.</div>
  <button class="k-btn" onclick="go('qr')">Start</button>
  <div class="k-lang"><b>English</b><span>Español</span></div>`,
qr: () => `
  <div class="k-h sm">Scan to begin</div>
  <button class="k-qr" onclick="go('scan')" aria-label="Scan this code">${qrSvg()}</button>
  <div class="k-code num">${S.session}</div>
  <div class="k-p">Use your Freedom Cash app or phone camera. Works once. Expires in <b id="k-clock" class="num">${clock(secondsLeft)}</b></div>`,
scan: () => `
  <div class="k-ic">${ic('phone',40)}</div>
  <div class="k-h sm">Code scanned</div>
  <div class="k-p">Open the deposit on your phone to continue.</div>`,
deposit: () => `
  <div class="k-ic">${ic('face',44)}</div>
  <div class="k-h sm">Confirm it's you</div>
  <div class="k-p">Finish the face check on your phone. The cash slot is locked until then.</div>
  <div class="k-code num">${S.session}</div>`,
face: () => `
  <div class="k-ic ok">${ic('check',44,2.4)}</div>
  <div class="k-h">Hi, Luis</div>
  <div class="k-p">You're confirmed. The cash slot is open.</div>`,
insert: () => `
  <div class="k-ic">${ic('cashin',44)}</div>
  <div class="k-h">Insert your cash</div>
  <div class="k-p">Hi, Luis. Put your bills in the slot below. We take $1 to $100 bills.</div>
  <div class="k-down">${ic('back',30,2.2)}</div>`,
counting: () => {
  const c = countState();
  return `
  <div class="k-p" style="margin:0">${c.done ? 'All bills counted' : 'Counting'}</div>
  <div class="k-total num">$${money(c.total)}</div>
  <div class="k-p num" style="margin-top:4px">${c.bills} ${c.bills===1?'bill':'bills'}</div>
  <button class="k-btn" ${c.done?'':'disabled'} onclick="finishLoad()">Finish</button>`;
},
loaded: () => `
  <div class="k-ic ok">${ic('check',44,2.4)}</div>
  <div class="k-h">Thank you, Luis</div>
  <div class="k-p"><b class="num">$900.00</b> is in your wallet now. Your receipt is in the app.</div>`
};

function kiosk(id){
  const open = ['face','insert','counting'].includes(id);
  const slot = `<span class="slot-mouth"></span>${id==='insert'||id==='counting'?'<span class="slot-bill"></span>':''}`;
  return `
  <div class="kiosk">
    <div class="k-sign">Freedom Cash</div>
    <div class="k-body">
      <span class="k-cam"></span>
      <div class="k-screen" id="k-screen">${kioskScreens[id]()}</div>
      <div class="k-panel ${open?'open':''} ${id==='counting'?'feeding':''}">
        ${id==='insert' ? `<button class="slot" onclick="go('counting')" aria-label="Insert cash">${slot}</button>` : `<div class="slot">${slot}</div>`}
        <div class="slot-lbl">${open ? 'Cash slot open' : `${ic('lock',13,2)} Cash slot locked`}</div>
      </div>
      <div class="k-lower"><span>${machineId()}</span></div>
    </div>
    <div class="k-foot"></div>
  </div>`;
}
function walkupPhoto(){
  return `
  <button class="walk" onclick="go('welcome')" aria-label="Walk up to the machine and press Start">
    <span class="walk-img"><img src="walkup.jpg" alt="A customer walks up to a tall blue Freedom Cash machine in a grocery store. The screen says Welcome and Start."><span class="hot"></span></span>
    <span class="walk-cta">Walk up to the machine</span>
  </button>`;
}

function renderMachine(id){
  const on = id in TURN, turn = TURN[id];
  const stage = document.querySelector('.stage');
  stage.classList.toggle('at-machine', on);
  stage.classList.toggle('turn-machine', turn === 'machine');
  document.getElementById('atm-wrap').hidden = !on;
  const label = (side, text) => `<span>${text}</span>${turn===side ? '<span class="pill green">Next step here</span>' : ''}`;
  document.getElementById('phone-label').innerHTML = on ? label('phone', "Luis's phone") : '';
  if (!on) { document.getElementById('atm').innerHTML = ''; return; }
  document.getElementById('atm-label').innerHTML = label('machine', `Machine at ${storeName()}`) + `<button class="icon-btn atm-x" aria-label="Leave the machine" onclick="go('machines')">${ic('close')}</button>`;
  document.getElementById('atm-caption').textContent = ATM_CAPTION[id];
  secondsLeft = CODE_SECONDS;
  document.getElementById('atm').innerHTML = id === 'walkup' ? walkupPhoto() : kiosk(id);

  if (id === 'qr') stepTimer = setInterval(() => {
    if (--secondsLeft <= 0) { S.session = newCode(); secondsLeft = CODE_SECONDS; document.getElementById('k-screen').innerHTML = kioskScreens.qr(); }
    document.getElementById('k-clock').textContent = clock(secondsLeft);
  }, 1000);
  if (id === 'counting') stepTimer = setInterval(() => {
    S.count++;
    const scr = document.getElementById('screen'), top = scr.scrollTop;
    scr.innerHTML = screens.counting(); scr.scrollTop = top;
    document.getElementById('k-screen').innerHTML = kioskScreens.counting();
    if (countState().done) { leaveStep(); document.querySelector('.k-panel').classList.remove('feeding'); }
  }, 170);
}

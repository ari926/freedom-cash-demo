/* Freedom Cash app prototype. All numbers are examples. */
const I = {
  back:'<path d="M15 18l-6-6 6-6"/>',
  close:'<path d="M18 6L6 18M6 6l12 12"/>',
  chev:'<path d="M9 6l6 6-6 6"/>',
  bell:'<path d="M6 8a6 6 0 1112 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 003.4 0"/>',
  help:'<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 015.8 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
  cashin:'<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/>',
  send:'<path d="M7 17L17 7"/><path d="M8 7h9v9"/>',
  bill:'<path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
  pin:'<path d="M12 22s7-6.5 7-12a7 7 0 10-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
  home:'<path d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5v-6h-6v6H4a1 1 0 01-1-1z"/>',
  list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0116 0"/>',
  qr:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 17h4v4h-4"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
  check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  lock:'<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/>',
  bank:'<path d="M3 10h18M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 21h18M12 3l9 5H3z"/>',
  store:'<path d="M3 9l1.5-5h15L21 9M4 9v11h16V9M3 9h18M9 20v-6h6v6"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/>',
  trend:'<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
  phone:'<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/>',
  doc:'<path d="M14 3H6a1 1 0 00-1 1v16a1 1 0 001 1h12a1 1 0 001-1V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3z"/>',
  bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  hand:'<path d="M7 11V5.5a1.5 1.5 0 013 0V10M10 9.5v-6a1.5 1.5 0 013 0V10M13 9.5V5a1.5 1.5 0 013 0v6M16 8.5a1.5 1.5 0 013 0V14a7 7 0 01-7 7h-1a7 7 0 01-5.6-2.8L3 15a1.5 1.5 0 012.3-2L7 14.5"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  face:'<path d="M3 8V5a2 2 0 012-2h3M16 3h3a2 2 0 012 2v3M21 16v3a2 2 0 01-2 2h-3M8 21H5a2 2 0 01-2-2v-3"/><path d="M9 9v1.5M15 9v1.5M12 9v4h-1M9 16c1.7 1.3 4.3 1.3 6 0"/>',
  logout:'<path d="M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4M10 17l-5-5 5-5M5 12h12"/>'
};
const ic = (n, s = 22, sw = 1.75) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;
const flagMX = `<svg class="flag" viewBox="0 0 3 2" preserveAspectRatio="none"><rect width="1" height="2" fill="#006847"/><rect x="1" width="1" height="2" fill="#fff"/><rect x="2" width="1" height="2" fill="#CE1126"/><circle cx="1.5" cy="1" r=".22" fill="#8C6A2F"/></svg>`;
const flagGT = `<svg class="flag" viewBox="0 0 3 2" preserveAspectRatio="none"><rect width="1" height="2" fill="#4997D0"/><rect x="1" width="1" height="2" fill="#fff"/><rect x="2" width="1" height="2" fill="#4997D0"/><circle cx="1.5" cy="1" r=".2" fill="#6BA539"/></svg>`;
const flagUS = `<svg class="flag" viewBox="0 0 19 10" preserveAspectRatio="none"><rect width="19" height="10" fill="#B22234"/>${[1,3,5,7,9].map(y=>`<rect y="${y*10/13*1}" width="19" height="${10/13}" fill="#fff"/>`).join('')}<rect width="7.6" height="5.4" fill="#3C3B6E"/></svg>`;
const money = n => n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});

/* story state */
const S = { balance:120.00, loaded:false, sent:false, billPaid:false, delivery:'bank', mapView:'map', payFrom:'wallet', bankLinked:false, store:'centro', session:'', count:0 };
const STORES = { centro:['Centro Market','FC-0142'], esquina:['La Esquina Deli','FC-0187'] };
const storeName = () => STORES[S.store][0], machineId = () => STORES[S.store][1];
const RATE = 19.65, SEND = 380, FEE = 1.00;
/* 1% tax applies to cash-funded sends only; bank-funded sends are exempt */
const tax = () => S.payFrom==='bank' ? 0 : SEND * 0.01;
const total = () => SEND + FEE + tax();
const walletCost = () => S.payFrom==='bank' ? 0 : total();

const groups = [
  ['Get started',[['signin','Sign in with Face ID']]],
  ['Wallet',[['home','Home'],['activity','Activity'],['txdetail','Transfer tracking']]],
  ['Load cash at a machine',[['machines','Find a machine'],['walkup','Walk up to the machine'],['welcome','Machine welcome'],['qr','One-time QR code'],['scan','Scan with your phone'],['deposit','Your deposit opens'],['face','Face check'],['insert','Insert cash'],['counting','Cash counting'],['loaded','Cash added']]],
  ['Send money abroad',[['recipients','Choose who'],['amount','Enter amount'],['delivery','How Maria gets it'],['linkbank','Link your bank'],['review','Review and send'],['sent','Sent']]],
  ['Pay bills',[['bills','Pay a bill'],['billpaid','Bill paid']]],
  ['Account',[['account','Profile, limits and security']]]
];
const order = groups.flatMap(g => g[1].map(x => x[0]));
const names = Object.fromEntries(groups.flatMap(g => g[1]));

const tabs = [['home','Home','home'],['activity','Activity','list'],['machines','Machines','pin'],['account','Account','user']];
const tabScreens = { home:'home', activity:'activity', machines:'machines', account:'account', bills:null };

function topnav(title, backTo, right = '') {
  return `<div class="topnav"><button class="icon-btn" aria-label="Back" onclick="go('${backTo}')">${ic('back')}</button><span class="t">${title}</span>${right || '<span style="width:40px"></span>'}</div>`;
}
function closenav(title, to) {
  return `<div class="topnav"><span style="width:40px"></span><span class="t">${title}</span><button class="icon-btn" aria-label="Close" onclick="go('${to}')">${ic('close')}</button></div>`;
}

/* ---------- activity items ---------- */
function activityItems() {
  const items = [];
  if (S.billPaid) items.push({ic:'bill', t:'PSE&G electric', m:'Bill pay · Today 9:58 AM', a:'-$86.40', go:'billpaid'});
  if (S.sent) items.push({av:'ML', t:'Maria López', m:'Bank deposit · Today 9:52 AM', a:`-$${money(total())}`, s:'7,467.00 MXN', go:'txdetail'});
  if (S.loaded) items.push({ic:'cashin', g:1, t:'Cash load', m:`${storeName()} machine · Today 9:41 AM`, a:'+$900.00', pos:1, go:'loaded'});
  items.push(
    {av:'ML', t:'Maria López', m:'Bank deposit · Dec 14', a:'-$254.10', s:'4,950.00 MXN', go:'txdetail'},
    {ic:'cashin', g:1, t:'Cash load', m:'La Esquina Deli machine · Dec 14', a:'+$400.00', pos:1, go:'loaded'},
    {av:'JR', t:'José Ramírez', m:'Cash pickup · Dec 7', a:'-$152.50', s:'1,155.00 GTQ', go:'txdetail'},
    {ic:'bill', t:'T-Mobile', m:'Bill pay · Dec 3', a:'-$65.00', go:'billpaid'}
  );
  return items;
}
function itemRow(x) {
  const lead = x.av ? `<span class="avatar">${x.av}</span>` : `<span class="ico${x.g?' green':''}">${ic(x.ic,20)}</span>`;
  return `<button class="row" onclick="go('${x.go}')">${lead}<span class="grow"><div class="ttl">${x.t}</div><div class="meta">${x.m}</div></span><span class="amt${x.pos?' pos':''}">${x.a}${x.s?`<small>${x.s}</small>`:''}</span></button>`;
}

/* ---------- screens ---------- */
const screens = {
signin: () => `
  <div class="signin">
    <div class="brand"><span class="brand-mark">FC</span>Freedom Cash</div>
    <div class="hello">Welcome back,<br>Luis</div>
    <div class="hello-sub">Your cash, your wallet, sent home in minutes.</div>
    <svg class="faceid" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round">${I.face}</svg>
    <button class="btn" onclick="go('home')">Sign in with Face ID</button>
    <button class="link" onclick="go('home')">Use passcode instead</button>
    <div class="legal">Freedom Cash is a financial technology company, not a bank. Wallet funds are held at Sponsor Bank, N.A.</div>
  </div>`,

home: () => `
  <div class="home-top">
    <div class="home-greet">
      <div><div class="hi">Good morning</div><div class="name">Luis Hernández</div></div>
      <div class="acts"><button class="icon-btn" aria-label="Help" onclick="go('account')">${ic('help',20)}</button><button class="icon-btn" aria-label="Notifications" onclick="go('activity')">${ic('bell',20)}</button></div>
    </div>
    <div class="bal-label">${ic('lock',14)} Wallet balance</div>
    <div class="bal num">$${money(S.balance).split('.')[0]}<span class="c">.${money(S.balance).split('.')[1]}</span></div>
    <div class="bal-meta">Wallet ending 4821 · Held at Sponsor Bank, N.A.</div>
  </div>
  <div class="quick">
    <button class="qa primary" onclick="go('machines')"><span class="qi">${ic('cashin')}</span>Load cash</button>
    <button class="qa" onclick="go('recipients')"><span class="qi">${ic('send')}</span>Send</button>
    <button class="qa" onclick="go('bills')"><span class="qi">${ic('bill')}</span>Pay bills</button>
    <button class="qa" onclick="go('machines')"><span class="qi">${ic('pin')}</span>Machines</button>
  </div>

  <button class="card rate-card" style="width:calc(100% - 32px);text-align:left" onclick="go('amount')">
    ${flagMX}
    <span style="flex:1"><div style="font-weight:600">1 USD = ${RATE.toFixed(2)} MXN</div><div class="meta" style="font-size:13px;color:var(--muted)">Today's rate to Mexico · $1 fee</div></span>
    <svg class="spark" width="64" height="26" viewBox="0 0 64 26" fill="none" stroke="#0E6B54" stroke-width="2" stroke-linecap="round"><path d="M1 20 L10 17 L19 19 L28 12 L37 14 L46 8 L55 9 L63 4"/></svg>
  </button>

  <div class="section-label">Send again</div>
  <div class="people">
    <button class="person" onclick="go('amount')"><span class="avatar">ML</span>Maria</button>
    <button class="person" onclick="go('recipients')"><span class="avatar">JR</span>José</button>
    <button class="person" onclick="go('recipients')"><span class="avatar">AH</span>Ana</button>
    <button class="person" onclick="go('recipients')"><span class="avatar">CL</span>Carlos</button>
    <button class="person add" onclick="go('recipients')"><span class="avatar">${ic('plus',20)}</span>New</button>
  </div>

  <div class="section-label" style="display:flex;justify-content:space-between"><span>Recent activity</span><button style="color:var(--ink);font-weight:600;font-size:13px" onclick="go('activity')">See all</button></div>
  <div class="list">${activityItems().slice(0,3).map(itemRow).join('')}</div>

  <div class="notice">${ic('shield')}<span><b>Protected by Face ID.</b> Every cash load and every send needs your face, so only you can move your money.</span></div>
  <div style="height:20px"></div>`,

activity: () => `
  <div class="pad" style="padding-top:16px"><div class="h1">Activity</div></div>
  <div class="seg" style="margin-top:16px"><button class="on">All</button><button>Cash loads</button><button>Sends</button><button>Bills</button></div>
  <div class="card" style="margin:14px 16px 0;padding:14px 16px;display:grid;grid-template-columns:1fr 1fr;gap:4px">
    <div><div class="fine">Loaded in December</div><div style="font-weight:600;font-size:18px" class="num">$${S.loaded?'1,300.00':'400.00'}</div></div>
    <div><div class="fine">Sent in December</div><div style="font-weight:600;font-size:18px" class="num">$${money(406.60 + (S.sent?total():0))}</div></div>
  </div>
  <div class="section-label">December 2026</div>
  <div class="list">${activityItems().map(itemRow).join('')}</div>
  <div style="height:20px"></div>`,

txdetail: () => `
  ${topnav('Transfer details','activity')}
  <div class="success" style="padding-top:8px">
    <span class="avatar" style="width:60px;height:60px;margin:0 auto 12px;font-size:18px">ML</span>
    <div class="fine">You sent Maria López</div>
    <div class="h1 num" style="font-size:34px;margin-top:4px">7,467.00 MXN</div>
    <div style="margin-top:10px"><span class="pill green">${ic('check',14,2.4)} Deposited</span></div>
  </div>
  <div class="section-label">Tracking</div>
  <div class="card" style="margin:0 16px;padding:16px 0">
    <div class="track">
      <div class="tstep done"><span class="dotc"><span class="d"></span></span><div><div class="ttl">${S.payFrom==='bank'?'Sent from your Chase account':'Sent from your wallet'}</div><div class="meta">Today 9:52 AM</div></div></div>
      <div class="tstep done"><span class="dotc"><span class="d"></span></span><div><div class="ttl">Checked and approved</div><div class="meta">Today 9:52 AM</div></div></div>
      <div class="tstep done"><span class="dotc"><span class="d"></span></span><div><div class="ttl">Sent to BBVA Mexico</div><div class="meta">Today 9:53 AM</div></div></div>
      <div class="tstep done"><span class="dotc"><span class="d"></span></span><div><div class="ttl">In Maria's account</div><div class="meta">Today 9:55 AM · We texted Maria</div></div></div>
    </div>
  </div>
  <div class="section-label">Details</div>
  <div class="card" style="margin:0 16px;padding:4px 0">
    <div class="kv"><span class="k">Bank</span><span class="v">BBVA Mexico ···· 7712</span></div>
    <div class="kv"><span class="k">Amount sent</span><span class="v">$${money(SEND)}</span></div>
    <div class="kv"><span class="k">Exchange rate</span><span class="v">1 USD = ${RATE.toFixed(2)} MXN</span></div>
    <div class="kv"><span class="k">Transfer fee</span><span class="v">$${money(FEE)}</span></div>
    <div class="kv tax"><span class="k">Federal remittance tax (1%)</span><span class="v">$${money(tax())}</span></div>
    <div class="kv total"><span class="k">Total paid</span><span class="v">$${money(total())}</span></div>
  </div>
  <div class="ref card" style="margin-top:12px"><span>Confirmation</span><b>FC-26-1221-7Q4K</b></div>
  <div class="footer-cta">
    <button class="btn" onclick="go('amount')">Send to Maria again</button>
    <button class="btn secondary" onclick="go('account')">Get help with this transfer</button>
  </div>`,

machines: () => `
  <div class="map">
    <svg class="streets" viewBox="0 0 390 330" preserveAspectRatio="xMidYMid slice">
      <rect width="390" height="330" fill="#E9EDEF"/>
      <rect x="250" y="210" width="110" height="90" rx="6" fill="#D7E6D4"/>
      <g stroke="#fff" stroke-width="14"><path d="M-10 120 H400"/><path d="M-10 250 H400"/><path d="M90 -10 V340"/><path d="M230 -10 V340"/></g>
      <g stroke="#fff" stroke-width="7"><path d="M-10 60 H400"/><path d="M-10 185 H400"/><path d="M160 -10 V340"/><path d="M320 -10 V340"/><path d="M30 -10 V340"/></g>
      <path d="M-10 300 L400 160" stroke="#F6E7B8" stroke-width="12"/>
    </svg>
    ${topnav('', 'home', `<button class="icon-btn" aria-label="Search" onclick="go('machines')">${ic('search',20)}</button>`)}
    <span class="me" style="left:46%;top:58%"></span>
    <span class="pin" style="left:60%;top:42%"><span class="b">0.2 mi</span><span class="s"></span></span>
    <span class="pin" style="left:24%;top:36%"><span class="b">0.4 mi</span><span class="s"></span></span>
    <span class="pin" style="left:80%;top:84%"><span class="b off">Closed</span><span class="s" style="background:#9AA7B4"></span></span>
  </div>
  <div class="sheet">
    <div class="grab"></div>
    <div class="pad" style="display:flex;justify-content:space-between;align-items:baseline"><div style="font-weight:600;font-size:20px;color:var(--ink)">Cash machines near you</div><span class="fine">3 found</span></div>
    <div class="list" style="margin-top:12px">
      <button class="row" onclick="S.store='centro';go('walkup')"><span class="ico">${ic('store',20)}</span><span class="grow"><div class="ttl">Centro Market</div><div class="meta">1420 S 9th St · Open until 10 PM</div><div style="margin-top:6px;display:flex;gap:6px"><span class="pill green">Available</span><span class="pill">Takes $1 to $100 bills</span></div></span><span class="amt">0.2 mi<small>4 min walk</small></span></button>
      <button class="row" onclick="S.store='esquina';go('walkup')"><span class="ico">${ic('store',20)}</span><span class="grow"><div class="ttl">La Esquina Deli</div><div class="meta">803 Wharton St · Open 24 hours</div><div style="margin-top:6px;display:flex;gap:6px"><span class="pill green">Available</span></div></span><span class="amt">0.4 mi<small>8 min walk</small></span></button>
      <div class="row" style="opacity:.6"><span class="ico">${ic('store',20)}</span><span class="grow"><div class="ttl">Morales Grocery</div><div class="meta">Opens 7 AM</div></span><span class="amt">0.9 mi</span></div>
    </div>
    <div class="footer-cta" style="margin-top:8px">
      <button class="btn" onclick="S.store='centro';go('walkup')">${ic('qr')} I'm at a machine</button>
    </div>
  </div>`,

/* phone side while the customer is at the machine */
walkup: () => arrive(),
welcome: () => arrive(),

qr: () => `
  <div class="dark">
    ${closenav('Scan machine code','machines')}
    <div class="viewfinder"><span class="corner c1"></span><span class="corner c2"></span><span class="corner c3"></span><span class="corner c4"></span><span class="looking">Looking for a code</span></div>
    <div class="pad" style="margin-top:34px"><div class="h1" style="font-size:22px">Point your camera at the code on the machine</div><div class="sub">Each code works once and expires in 2 minutes.</div></div>
    <div class="machine-chip">${ic('store',18)} ${storeName()} · Machine ${machineId()}</div>
    <div class="footer-cta" style="margin-top:auto;background:none"><button class="btn" onclick="go('scan')">${ic('qr')} Scan the code</button></div>
  </div>`,

scan: () => `
  <div class="dark">
    ${closenav('Scan machine code','machines')}
    <button class="viewfinder" onclick="go('deposit')" aria-label="Open this deposit">
      <span class="corner c1"></span><span class="corner c2"></span><span class="corner c3"></span><span class="corner c4"></span>
      <span class="qr-real">${qrSvg()}</span>
      <span class="scanline"></span>
    </button>
    <div class="pad" style="margin-top:34px"><div class="h1" style="font-size:22px">Code found</div><div class="sub">Machine ${machineId()} at ${storeName()}</div></div>
    <div class="machine-chip num">${ic('lock',18)} Deposit code ${S.session}</div>
    <div class="footer-cta" style="margin-top:auto;background:none"><button class="btn" onclick="go('deposit')">Open my deposit</button></div>
  </div>`,

deposit: () => `
  ${closenav('New cash deposit','machines')}
  <div class="pad" style="text-align:center;padding-top:10px">
    <span class="avatar" style="width:64px;height:64px;margin:0 auto 12px;font-size:20px;background:var(--ink);color:#fff">LH</span>
    <div class="h1">Luis's deposit</div>
    <div class="sub">This deposit is tied to your account only</div>
  </div>
  <div class="card" style="margin:22px 16px 0;padding:4px 0">
    <div class="kv"><span class="k">Deposit code</span><span class="v">${S.session}</span></div>
    <div class="kv"><span class="k">Machine</span><span class="v">${storeName()} · ${machineId()}</span></div>
    <div class="kv"><span class="k">Depositing</span><span class="v">Luis Hernández</span></div>
    <div class="kv"><span class="k">Goes to</span><span class="v">Wallet ···· 4821</span></div>
    <div class="kv"><span class="k">You can load today</span><span class="v">$2,500.00</span></div>
    <div class="kv"><span class="k">Load fee</span><span class="v">$0.00</span></div>
  </div>
  <div class="notice">${ic('shield')}<span><b>We check it's you first.</b> The cash slot stays locked until your face matches the ID on your account.</span></div>
  <div class="footer-cta" style="margin-top:auto">
    <button class="btn" onclick="go('face')">${ic('face')} Confirm it's me</button>
    <button class="btn secondary" onclick="go('machines')">Not me, cancel</button>
  </div>`,

face: () => `
  <div class="dark">
    ${closenav('Confirm it\'s you','machines')}
    <div class="face-ring">
      <svg class="ring" viewBox="0 0 220 220"><circle cx="110" cy="110" r="104" fill="none" stroke="#5FD3A8" stroke-width="6"/></svg>
      <span class="check">${ic('check',40,2.6)}</span>
    </div>
    <div class="pad" style="margin-top:26px"><div class="h1" style="font-size:24px">It's you, Luis</div><div class="sub">Machine ${machineId()} is now open for you only</div></div>
    <div class="steps-mini">
      <div>${ic('check',18,2.4)} Your face matches your ID on file</div>
      <div>${ic('check',18,2.4)} Deposit code ${S.session} is used and can't be scanned again</div>
      <div>${ic('check',18,2.4)} The cash slot is unlocked</div>
    </div>
    <div class="footer-cta" style="margin-top:auto;background:none"><button class="btn" onclick="go('insert')">Continue to the machine</button></div>
  </div>`,

insert: () => `
  ${closenav('Luis\'s deposit','machines')}
  <div class="count-hero">
    <div class="lbl">Counted so far</div>
    <div class="big num">$0.00</div>
    <div class="live"><i></i> Waiting for your cash</div>
  </div>
  <div class="card" style="margin:24px 16px 0;padding:4px 0">
    <div class="kv"><span class="k">Machine</span><span class="v">${storeName()} · ${machineId()}</span></div>
    <div class="kv"><span class="k">Deposit code</span><span class="v">${S.session}</span></div>
    <div class="kv"><span class="k">Wallet now</span><span class="v">$${money(120)}</span></div>
  </div>
  <div class="notice">${ic('cashin')}<span>Put your bills in the slot on the machine. The count shows here and on the machine screen.</span></div>
  <div class="footer-cta" style="margin-top:auto"><button class="btn" onclick="go('counting')">Insert example cash</button></div>`,

counting: () => {
  const c = countState();
  return `
  ${closenav('Luis\'s deposit','home')}
  <div class="count-hero">
    <div class="lbl">Counted so far</div>
    <div class="big num">$${money(c.total)}</div>
    <div class="live">${c.done ? `${ic('check',16,2.4)} All bills counted` : '<i></i> Machine is counting'}</div>
  </div>
  <div class="card bills" style="margin:20px 16px 0">
    <table>
      <thead><tr><th>Bill</th><th>Count</th><th>Amount</th></tr></thead>
      <tbody>${c.rows.map(([d,n]) => `<tr><td>$${d}</td><td>${n}</td><td>$${money(d*n)}</td></tr>`).join('')}</tbody>
      <tfoot><tr><td>Total</td><td>${c.bills}</td><td>$${money(c.total)}</td></tr></tfoot>
    </table>
  </div>
  <div class="card" style="margin:12px 16px 0;padding:4px 0">
    <div class="kv"><span class="k">Wallet now</span><span class="v">$${money(120)}</span></div>
    <div class="kv"><span class="k">Cash counted</span><span class="v pos">+$${money(c.total)}</span></div>
    <div class="kv total"><span class="k">Wallet after load</span><span class="v">$${money(120+c.total)}</span></div>
  </div>
  <div class="notice">${ic('info')}<span>No fee to load cash. Example daily load limit: <b>$2,500</b>.</span></div>
  <div class="footer-cta"><button class="btn" ${c.done?'':'disabled'} onclick="finishLoad()">${c.done?'Done, add $900.00 to wallet':'Counting your cash'}</button></div>`;
},

loaded: () => `
  ${closenav('','home')}
  <div class="success">
    <div class="tick">${ic('check',36,2.4)}</div>
    <div class="h1">$900.00 added</div>
    <div class="sub">Your wallet balance is now $1,020.00</div>
  </div>
  <div class="card" style="margin:26px 16px 0;padding:4px 0">
    <div class="kv"><span class="k">Machine</span><span class="v">${storeName()} · ${machineId()}</span></div>
    <div class="kv"><span class="k">Date</span><span class="v">Dec 21, 2026 · 9:41 AM</span></div>
    <div class="kv"><span class="k">Bills counted</span><span class="v">22</span></div>
    <div class="kv"><span class="k">Load fee</span><span class="v">$0.00</span></div>
    <div class="kv total"><span class="k">Added to wallet</span><span class="v">$900.00</span></div>
  </div>
  <div class="ref card" style="margin-top:12px"><span>Receipt</span><b>LD-${machineId().slice(3)}-88213</b></div>
  <div class="notice">${ic('info')}<span>Ready to use now. Your cash is held in the machine and taken to the bank by armored pickup. You do not need to wait for it to arrive.</span></div>
  <div class="footer-cta">
    <button class="btn" onclick="go('recipients')">${ic('send')} Send money now</button>
    <button class="btn secondary" onclick="go('home')">Back to home</button>
  </div>`,

recipients: () => `
  ${topnav('Send money','home')}
  <div class="pad"><div class="h1">Who are you sending to?</div></div>
  <div class="search" style="margin-top:16px">${ic('search')} Name, phone or bank</div>
  <div class="section-label">Your people</div>
  <div class="list">
    <button class="row" onclick="go('amount')"><span class="avatar">ML</span><span class="grow"><div class="ttl">Maria López</div><div class="meta">BBVA Mexico ···· 7712</div></span>${flagMX}${ic('chev',18)}</button>
    <button class="row" onclick="go('amount')"><span class="avatar">JR</span><span class="grow"><div class="ttl">José Ramírez</div><div class="meta">Cash pickup · Guatemala City</div></span>${flagGT}${ic('chev',18)}</button>
    <button class="row" onclick="go('amount')"><span class="avatar">AH</span><span class="grow"><div class="ttl">Ana Hernández</div><div class="meta">Banorte ···· 0394</div></span>${flagMX}${ic('chev',18)}</button>
    <button class="row" onclick="go('amount')"><span class="avatar">CL</span><span class="grow"><div class="ttl">Carlos López</div><div class="meta">Mobile wallet · +52 ··· 4410</div></span>${flagMX}${ic('chev',18)}</button>
  </div>
  <div class="list" style="margin-top:12px"><button class="row" onclick="go('amount')"><span class="ico">${ic('plus',20)}</span><span class="grow"><div class="ttl">Add someone new</div><div class="meta">You'll need their name and bank or pickup city</div></span>${ic('chev',18)}</button></div>
  <div class="notice">${ic('globe')}<span>Send to <b>Mexico, Guatemala, El Salvador, Honduras, Dominican Republic</b> and more. Countries depend on our payout partners.</span></div>
  <div style="height:20px"></div>`,

amount: () => `
  ${topnav('Maria López','recipients')}
  <div class="card amount-box">
    <div class="lbl"><span>You send</span><span>Wallet $${money(S.loaded?1020:S.balance)}</span></div>
    <div class="amount-line"><span class="v num">$${money(SEND)}</span><span class="cur">${flagUS}USD</span></div>
  </div>
  <div class="rate-strip"><span class="dot">${ic('trend',14)}</span>1 USD = ${RATE.toFixed(2)} MXN · rate locked for 30 min</div>
  <div class="card amount-box">
    <div class="lbl"><span>Maria gets</span><span>BBVA Mexico</span></div>
    <div class="amount-line"><span class="v num">7,467.00</span><span class="cur">${flagMX}MXN</span></div>
  </div>
  <div class="card" style="margin:12px 16px 0;padding:4px 0">
    <div class="kv"><span class="k">Transfer fee</span><span class="v">$${money(FEE)}</span></div>
    <div class="kv tax"><span class="k">Federal remittance tax<small>${S.payFrom==='bank'?'Not charged when you pay from your bank':'1% on transfers funded with cash'}</small></span><span class="v">$${money(tax())}</span></div>
    <div class="kv total"><span class="k">${S.payFrom==='bank'?'Total from Chase':'Total from wallet'}</span><span class="v">$${money(total())}</span></div>
  </div>
  <div class="keypad num">${[1,2,3,4,5,6,7,8,9,'.',0,'⌫'].map(k=>`<button aria-label="${k}">${k}</button>`).join('')}</div>
  <div class="footer-cta" style="margin-top:4px"><button class="btn" onclick="go('delivery')">Continue</button></div>`,

delivery: () => `
  ${topnav('How Maria gets it','amount')}
  <div class="pad"><div class="h1">Choose delivery</div><div class="sub">Maria gets 7,467.00 MXN either way</div></div>
  <div style="margin-top:18px">
    <button class="opt ${S.delivery==='bank'?'on':''}" onclick="S.delivery='bank';go('delivery')"><span class="radio"></span><span class="grow"><div class="ttl">Bank deposit</div><div class="meta">BBVA Mexico ···· 7712</div></span><span class="side"><b>Minutes</b>$1.00 fee</span></button>
    <button class="opt ${S.delivery==='cash'?'on':''}" onclick="S.delivery='cash';go('delivery')"><span class="radio"></span><span class="grow"><div class="ttl">Cash pickup</div><div class="meta">OXXO, Elektra and 20,000+ locations</div></span><span class="side"><b>Minutes</b>$1.00 fee</span></button>
    <button class="opt ${S.delivery==='wallet'?'on':''}" onclick="S.delivery='wallet';go('delivery')"><span class="radio"></span><span class="grow"><div class="ttl">Mobile wallet</div><div class="meta">Sent to Maria's phone number</div></span><span class="side"><b>Minutes</b>$1.00 fee</span></button>
  </div>
  <div class="section-label">Pay from</div>
  <div>
    <button class="opt ${S.payFrom==='wallet'?'on':''}" onclick="S.payFrom='wallet';go('delivery')"><span class="radio"></span><span class="grow"><div class="ttl">Freedom Cash wallet</div><div class="meta">Balance $${money(S.loaded?1020:S.balance)} · cash loaded</div></span><span class="side"><b>$${money(SEND+FEE+SEND*0.01)}</b>Includes 1% tax</span></button>
    ${S.bankLinked
      ? `<button class="opt ${S.payFrom==='bank'?'on':''}" onclick="S.payFrom='bank';go('delivery')"><span class="radio"></span><span class="grow"><div class="ttl">Chase checking ···· 3390</div><div class="meta">Linked bank · pulled in 1 to 3 business days</div></span><span class="side"><b>$${money(SEND+FEE)}</b>No 1% tax</span></button>`
      : `<button class="opt" onclick="go('linkbank')"><span class="ico">${ic('bank',20)}</span><span class="grow"><div class="ttl">Pay from your bank</div><div class="meta">Link a US bank account. No 1% tax on bank-funded sends</div></span>${ic('chev',18)}</button>`}
  </div>
  <div class="notice">${ic('info')}<span>Pickup networks shown are examples. Final list depends on the payout partner (Thunes or Nium).</span></div>
  <div class="footer-cta"><button class="btn" onclick="go('review')">Review transfer</button></div>`,

linkbank: () => `
  ${topnav('Link your bank','delivery')}
  <div class="pad"><div class="h1">Pay from your bank</div><div class="sub">Log in to your bank to link checking. We never see or store your bank password.</div></div>
  <div class="search" style="margin-top:16px">${ic('search')} Search your bank</div>
  <div class="list" style="margin-top:12px">
    ${[['Chase','Checking ···· 3390'],['Bank of America',''],['Wells Fargo',''],['PNC',''],['TD Bank','']].map(([b,m],i)=>`<button class="row" onclick="${i===0?"S.bankLinked=true;S.payFrom='bank';go('delivery')":"void 0"}"><span class="ico">${ic('bank',20)}</span><span class="grow"><div class="ttl">${b}</div>${m?`<div class="meta">${m}</div>`:''}</span>${i===0?'<span class="pill green">Tap to link</span>':ic('chev',18)}</button>`).join('')}
  </div>
  <div class="card" style="margin:16px 16px 0;padding:4px 0">
    <div class="kv"><span class="k">1% remittance tax</span><span class="v">Not charged</span></div>
    <div class="kv"><span class="k">Money pulled from bank</span><span class="v">1 to 3 business days</span></div>
    <div class="kv"><span class="k">Send right away, up to</span><span class="v">$500.00</span></div>
  </div>
  <div class="notice">${ic('info')}<span>Bank-link provider, limits and wording are placeholders for review. New customers start with a lower instant limit that grows with good history.</span></div>
  <div class="footer-cta"><button class="btn" onclick="S.bankLinked=true;S.payFrom='bank';go('delivery')">${ic('lock',18)} Link Chase checking</button></div>`,

review: () => {
  const bal = S.loaded ? 1020 : S.balance;
  const how = {bank:'Bank deposit · BBVA ···· 7712', cash:'Cash pickup · Mexico', wallet:'Mobile wallet · Maria\'s phone'}[S.delivery];
  return `
  ${topnav('Review','delivery')}
  <div class="pad" style="text-align:center;padding-top:6px">
    <span class="avatar" style="width:56px;height:56px;margin:0 auto 10px;font-size:17px">ML</span>
    <div class="fine">Maria López gets</div>
    <div class="h1 num" style="font-size:32px;margin-top:2px">7,467.00 MXN</div>
    <div class="fine" style="margin-top:4px">${how}</div>
  </div>
  <div class="card" style="margin:20px 16px 0;padding:4px 0">
    <div class="kv"><span class="k">You send</span><span class="v">$${money(SEND)}</span></div>
    <div class="kv"><span class="k">Exchange rate</span><span class="v">1 USD = ${RATE.toFixed(2)} MXN</span></div>
    <div class="kv"><span class="k">Transfer fee</span><span class="v">$${money(FEE)}</span></div>
    <div class="kv tax"><span class="k">Federal remittance tax (1%)<small>${S.payFrom==='bank'?'Not charged: paid from your bank':'Paid to the IRS, not to Freedom Cash'}</small></span><span class="v">$${money(tax())}</span></div>
    <div class="kv total"><span class="k">Total</span><span class="v">$${money(total())}</span></div>
  </div>
  <div class="card" style="margin:12px 16px 0;padding:4px 0">
    <div class="kv"><span class="k">Paid from</span><span class="v">${S.payFrom==='bank'?'Chase checking ···· 3390':'Freedom Cash wallet'}</span></div>${S.payFrom==='bank'?`<div class="kv"><span class="k">Pulled from Chase</span><span class="v">1 to 3 business days</span></div>`:''}
    <div class="kv"><span class="k">Left in wallet</span><span class="v">$${money(bal - walletCost())}</span></div>
    <div class="kv"><span class="k">Arrives</span><span class="v">Within minutes</span></div>
  </div>
  <div class="pad" style="margin-top:14px"><p class="fine">You can cancel within 30 minutes for a full refund unless the money has already been picked up or deposited. See your receipt for your rights and how to report a problem. Disclosure text pending legal review.</p></div>
  <div class="footer-cta"><button class="btn" onclick="S.sent=true;S.balance=(S.loaded?1020:S.balance)-walletCost();go('sent')">${ic('face',20)} Send $${money(total())}</button></div>`;
},

sent: () => `
  ${closenav('','home')}
  <div class="success">
    <div class="tick">${ic('check',36,2.4)}</div>
    <div class="h1">Money is on its way</div>
    <div class="sub">Maria López will get 7,467.00 MXN in her BBVA account</div>
  </div>
  <div class="card" style="margin:24px 16px 0;padding:16px 0">
    <div class="track">
      <div class="tstep done"><span class="dotc"><span class="d"></span></span><div><div class="ttl">${S.payFrom==='bank'?'Sent from your Chase account':'Sent from your wallet'}</div><div class="meta">Today 9:52 AM</div></div></div>
      <div class="tstep now"><span class="dotc"><span class="d"></span></span><div><div class="ttl">Sending to BBVA Mexico</div><div class="meta">Usually a few minutes</div></div></div>
      <div class="tstep todo"><span class="dotc"><span class="d"></span></span><div><div class="ttl">In Maria's account</div><div class="meta">We'll notify you and text Maria</div></div></div>
    </div>
  </div>
  <div class="card" style="margin:12px 16px 0;padding:4px 0">
    <div class="kv"><span class="k">Total paid</span><span class="v">$${money(total())}</span></div>
    <div class="kv"><span class="k">Paid from</span><span class="v">${S.payFrom==='bank'?'Chase ···· 3390':'Wallet'}</span></div>
    <div class="kv"><span class="k">Left in wallet</span><span class="v">$${money(S.sent?S.balance:635.20)}</span></div>
  </div>
  <div class="ref card" style="margin-top:12px"><span>Confirmation</span><b>FC-26-1221-7Q4K</b></div>
  <div class="footer-cta">
    <button class="btn" onclick="go('txdetail')">Track transfer</button>
    <button class="btn secondary" onclick="go('home')">Done</button>
  </div>`,

bills: () => `
  ${topnav('Pay a bill','home')}
  <div class="pad"><div class="h1">Pay bills from your wallet</div><div class="sub">No trip to the payment counter</div></div>
  <div class="search" style="margin-top:16px">${ic('search')} Search 15,000+ billers</div>
  <div class="section-label">Your billers</div>
  <div class="list">
    <div class="row"><span class="ico">${ic('bolt',20)}</span><span class="grow"><div class="ttl">PSE&amp;G electric</div><div class="meta">Account ···· 3310 · Due Dec 28</div></span><span class="amt">$86.40<small>Amount due</small></span></div>
    <button class="row" onclick="go('bills')"><span class="ico">${ic('phone',20)}</span><span class="grow"><div class="ttl">T-Mobile</div><div class="meta">Paid Dec 3</div></span><span class="pill green">Paid</span></button>
    <button class="row" onclick="go('bills')"><span class="ico">${ic('home',20)}</span><span class="grow"><div class="ttl">Rent, Wharton Realty</div><div class="meta">Due Jan 1</div></span><span class="amt">$1,150.00</span></button>
  </div>
  <div class="card" style="margin:16px 16px 0;padding:4px 0">
    <div class="kv"><span class="k">Paying</span><span class="v">PSE&amp;G electric</span></div>
    <div class="kv"><span class="k">Amount</span><span class="v">$86.40</span></div>
    <div class="kv"><span class="k">Bill pay fee</span><span class="v">$0.00</span></div>
    <div class="kv"><span class="k">Posts to account</span><span class="v">1 to 2 business days</span></div>
    <div class="kv total"><span class="k">From wallet</span><span class="v">$86.40</span></div>
  </div>
  <div class="footer-cta"><button class="btn" onclick="S.billPaid=true;S.balance=S.balance-86.40;go('billpaid')">Pay $86.40</button></div>`,

billpaid: () => `
  ${closenav('','home')}
  <div class="success">
    <div class="tick">${ic('check',36,2.4)}</div>
    <div class="h1">Bill paid</div>
    <div class="sub">$86.40 to PSE&amp;G electric. It posts in 1 to 2 business days.</div>
  </div>
  <div class="card" style="margin:24px 16px 0;padding:4px 0">
    <div class="kv"><span class="k">Account</span><span class="v">···· 3310</span></div>
    <div class="kv"><span class="k">Date</span><span class="v">Dec 21, 2026</span></div>
    <div class="kv"><span class="k">Fee</span><span class="v">$0.00</span></div>
  </div>
  <div class="ref card" style="margin-top:12px"><span>Confirmation</span><b>BP-55190-2231</b></div>
  <div class="footer-cta"><button class="btn" onclick="go('home')">Done</button></div>`,

account: () => `
  <div class="pad" style="padding-top:16px;display:flex;align-items:center;gap:14px">
    <span class="avatar" style="width:56px;height:56px;font-size:18px;background:var(--ink);color:#fff">LH</span>
    <div><div style="font-weight:600;font-size:20px">Luis Hernández</div><div style="margin-top:4px"><span class="pill green">${ic('shield',14,2)} ID verified</span></div></div>
  </div>
  <div class="section-label">Your limits</div>
  <div class="card">
    <div class="limit"><div class="top"><span>Cash loads today</span><span>$${S.loaded?'900':'0'} of $2,500</span></div><div class="bar"><i style="width:${S.loaded?36:0}%"></i></div></div>
    <div class="limit"><div class="top"><span>Sends this month</span><span>$${money(406.60+(S.sent?total():0)).replace('.00','')} of $10,000</span></div><div class="bar"><i style="width:${S.sent?8:4}%"></i></div></div>
    <div class="limit"><div class="fine">Higher limits are available after more ID checks. Limits shown are examples.</div></div>
  </div>
  <div class="section-label">Security</div>
  <div class="list" style="margin:0">
    <div class="row"><span class="ico">${ic('face',20)}</span><span class="grow"><div class="ttl">Face ID for loads and sends</div><div class="meta">Required, cannot be turned off</div></span><span class="toggle"></span></div>
    <div class="row"><span class="ico">${ic('bell',20)}</span><span class="grow"><div class="ttl">Text me on every transaction</div></span><span class="toggle"></span></div>
    <div class="row"><span class="ico">${ic('phone',20)}</span><span class="grow"><div class="ttl">Trusted device</div><div class="meta">iPhone 15 · Added Nov 2</div></span>${ic('chev',18)}</div>
  </div>
  <div class="section-label">Help and documents</div>
  <div class="list" style="margin:0">
    <div class="row"><span class="ico">${ic('help',20)}</span><span class="grow"><div class="ttl">Help, 24/7</div><div class="meta">English and Spanish, chat or call</div></span>${ic('chev',18)}</div>
    <div class="row"><span class="ico">${ic('doc',20)}</span><span class="grow"><div class="ttl">Statements and receipts</div></span>${ic('chev',18)}</div>
    <div class="row"><span class="ico">${ic('bank',20)}</span><span class="grow"><div class="ttl">About your wallet</div><div class="meta">Held at Sponsor Bank, N.A.</div></span>${ic('chev',18)}</div>
  </div>
  <div class="list" style="margin:12px 0 0"><button class="row" onclick="go('signin')"><span class="ico">${ic('logout',20)}</span><span class="grow"><div class="ttl">Sign out</div></span></button></div>
  <p class="fine" style="margin:16px 4px 20px">Freedom Cash is a financial technology company, not a bank. Licensing and disclosure language pending legal review.</p>`
};
/* account screen uses outer padding */
const padded = new Set(['account']);

/* first thing the phone shows at a machine */
function arrive(){
  return `
  ${topnav('Load cash','machines')}
  <div class="pad"><div class="h1">You're at ${storeName()}</div><div class="sub">Machine ${machineId()} is ready</div></div>
  <div class="card" style="margin:22px 16px 0;padding:18px 0 14px">
    <div class="track">
      ${[['Press Start on the machine','It shows a code made just for this deposit'],['Scan the code with this phone','That opens your deposit in the app'],['Confirm it\'s you','A quick face check unlocks the cash slot'],['Insert your cash','Watch the count here and on the machine']].map(([t,m],i)=>`<div class="tstep ${i?'todo':'now'}"><span class="dotc"><span class="d"></span></span><div><div class="ttl">${t}</div><div class="meta">${m}</div></div></div>`).join('')}
    </div>
  </div>
  <div class="footer-cta" style="margin-top:auto"><button class="btn" onclick="go('qr')">${ic('qr')} Open the scanner</button></div>`;
}

/* ---------- router ---------- */
let current = 'signin';
function go(id){
  leaveStep();
  document.querySelector('.stage').classList.remove('wide-view');
  current = id;
  if (id === 'qr') S.session = newCode();
  if (id === 'counting') S.count = 0;
  const dev = document.getElementById('device');
  const scr = document.getElementById('screen');
  scr.innerHTML = screens[id]();
  scr.style.padding = padded.has(id) ? '50px 16px 0' : '';
  scr.classList.toggle('fill', ['walkup','welcome','deposit','insert'].includes(id));
  scr.scrollTop = 0;
  const tabbed = ['home','activity','machines','account'].includes(id);
  dev.classList.toggle('has-tabs', tabbed);
  dev.classList.toggle('dark-top', ['signin','home','qr','scan','face'].includes(id));
  document.getElementById('tabbar').innerHTML = tabs.map(([t,l,i]) =>
    `<button class="tab ${t===id?'active':''}" onclick="go('${t}')">${ic(i,24)}<span>${l}</span></button>`).join('');
  document.querySelectorAll('.g-link').forEach(b => b.classList.toggle('active', b.dataset.id === id));
  renderMachine(id);
  document.getElementById('caption').textContent = `${order.indexOf(id)+1} of ${order.length} · ${names[id]}`;
}
/* jumping from the side list sets a matching story state */
function jump(id){
  const i = order.indexOf(id);
  const after = x => i > order.indexOf(x);
  S.loaded = after('counting');
  S.sent = after('review');
  S.billPaid = after('bills');
  S.store = 'centro';
  S.bankLinked = false; S.payFrom = 'wallet';
  S.balance = 120 + (S.loaded?900:0) - (S.sent?total():0) - (S.billPaid?86.40:0);
  if (id==='home' || id==='activity') { S.loaded=false; S.sent=false; S.billPaid=false; S.balance=120; }
  go(id);
}
document.getElementById('guide-nav').innerHTML = groups.map(([g, items]) =>
  `<div><div class="g-group-label">${g}</div>${items.map(([id,l]) =>
    `<button class="g-link" data-id="${id}" onclick="jump('${id}')"><span class="n">${order.indexOf(id)+1}</span>${l}</button>`).join('')}</div>`).join('');
/* a real phone that scans the machine's code lands on that same deposit */
S.session = newCode();
function fromLink(){
  const m = location.hash.match(/^#deposit=([A-Z0-9]{4}-[A-Z0-9]{4})$/);
  if (m) { S.session = m[1]; go('deposit'); return true; }
  if (location.hash === '#machine') { go('walkup'); return true; }
  return false;
}
window.addEventListener('hashchange', fromLink);
if (!fromLink()) go('signin');

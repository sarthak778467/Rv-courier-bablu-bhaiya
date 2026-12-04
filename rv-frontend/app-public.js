/* ================= router + public pages ================= */

var app = document.getElementById('app');

// ---------- router ----------
function nav(path){ if(location.pathname !== path) history.pushState({}, '', path); render(); }
window.addEventListener('popstate', render);
function routeTo(path){ history.pushState({}, '', path); render(); }

function render(){
  var path = location.pathname || '/home';
  if(path === '/' ) path = '/home';
  if(authKey() && (path === '/login')) { routeTo('/dashboard'); return; }
  if(!authKey() && ADMIN_ROUTES.some(function(r){ return path === r || path.indexOf(r) === 0; })){
    routeTo('/login'); return;
  }
  switch(path){
    case '/home': pageHome(); break;
    case '/track': pageTrack(''); break;
    case '/services': pageServices(); break;
    case '/about': pageAbout(); break;
    case '/contact': pageContact(); break;
    case '/login': pageLogin(); break;
    default:
      if(ADMIN_ROUTES.indexOf(path) > -1){
        if(path === '/dashboard'){ pageAdmin('/dashboard'); pageDashboard(); }
        else if(path === '/team' || path.indexOf('/team/')===0){ pageAdmin(path); pageTeam(); }
        else if(path === '/client' || path.indexOf('/client/')===0){ pageAdmin(path); pageClients(); }
        else if(path === '/branch' || path.indexOf('/branch/')===0){ pageAdmin(path); pageBranches(); }
        else if(path === '/vander' || path.indexOf('/vander/')===0){ pageAdmin(path); pageVendors(); }
        else if(path === '/shipment' || path.indexOf('/shipment/')===0){ pageAdmin(path); pageShipment(path); }
        else if(path === '/manifests' || path.indexOf('/manifests/')===0){ pageAdmin(path); pageManifests(path); }
        else if(path === '/delivery' || path.indexOf('/delivery/')===0){ pageAdmin(path); pageDelivery(path); }
        else if(path === '/report' || path.indexOf('/report/')===0){ pageAdmin(path); pageReport(path); }
        else if(path === '/profile'){ pageAdmin(path); pageProfile(); }
        else if(path === '/task'){ pageAdmin(path); pageTeam(); }
        else { pageAdmin(path); pageDashboard(); }
      }
      else { page404(); }
  }
}

var ADMIN_ROUTES = ['/dashboard','/team','/client','/branch','/vander','/shipment','/manifests','/delivery','/report','/profile','/task'];

function page404(){
  app.innerHTML = pubShell('<div class="section"><h2>404 — Page not found</h2><p class="lede">The page you requested does not exist.</p></div>', '');
}

// ---------- public shell ----------
function pubShell(content, active){
  var links = [['Home','/home'],['Track Order','/track'],['Services','/services'],['About Us','/about'],['Contact','/contact']];
  var nav = links.map(function(l){
    return '<a href="'+l[1]+'" class="'+(active===l[1]?'active':'')+'" onclick="nav(\''+l[1]+'\');return false;">'+l[0]+'</a>';
  }).join('');
  if(!authKey()) nav += '<a href="/login" class="login-cta" onclick="nav(\'/login\');return false;">Login</a>';
  else nav += '<a href="/dashboard" class="login-cta" onclick="nav(\'/dashboard\');return false;">Dashboard</a>';
  return '' +
  '<nav class="pub-nav"><div class="inner">'+
    '<a href="/home" onclick="nav(\'/home\');return false;" class="brand">'+logoSvg()+' RV Courier &amp; Logistics</a>'+
    '<div class="pub-links">'+nav+'</div>'+
  '</div></nav>'+ content +
  '<footer class="pub-foot"><div class="fbrand">RV Courier &amp; Logistics</div><div>Delivering trust across 200+ destinations · 24/7 support: +91 98765 43210 · support@rvcourier.example</div></footer>';
}

// ---------- home ----------
function pageHome(){
  app.innerHTML = pubShell(
  '<section class="hero"><div class="inner">'+
    '<div>'+
      '<h1>Fast. Reliable. Everywhere.</h1>'+
      '<p class="sub">Book, manifest and deliver parcels with full visibility — from pickup point to the customer\'s doorstep.</p>'+
      '<div class="cta-row">'+
        '<button class="btn big" onclick="nav(\'/track\')">Track a Shipment</button>'+
        '<button class="btn big ghost" onclick="nav(\'/services\')">Our Services</button>'+
      '</div>'+
    '</div>'+
    '<div class="track-card">'+
      '<h2>Track Your Shipment</h2>'+
      '<p>Enter your AWB / tracking number for real-time updates.</p>'+
      '<div class="track-row">'+
        '<input id="hmTrack" placeholder="e.g. 2100102" onkeydown="if(event.key===\'Enter\')homeTrack()">'+
        '<button class="btn" id="hmTrackBtn" onclick="homeTrack()">Track Now</button>'+
      '</div>'+
      '<div id="hmRes"></div>'+
    '</div>'+
  '</div><div class="orb o1"></div><div class="orb o2"></div></section>'+
  '<section class="section"><h2 class="reveal">Our Premium Services</h2><p class="lede reveal d1">Choose the service that fits your needs.</p>'+
    '<div class="cards3">'+
      svcCard('plane','Air Freight','Fast international shipping via air — priority handling, daily flights, and door-to-door clearance.','reveal d1')+
      svcCard('ship','Ocean Freight','Cost-effective sea shipping solutions for bulk consignments with full container and LCL options.','reveal d2')+
      svcCard('truck','Land Transport','Reliable ground delivery services across the region with a network of branches and drivers.','reveal d3')+
    '</div></section>'+
  '<section class="stats"><div class="section" style="padding:44px 20px"><div class="grid">'+
    '<div class="reveal d1"><div class="num" data-count="200" data-suffix="+">200+</div><div class="lab">Countries Served</div></div>'+
    '<div class="reveal d2"><div class="num" data-count="1" data-suffix="M+">1M+</div><div class="lab">Happy Customers</div></div>'+
    '<div class="reveal d2"><div class="num" data-count="50" data-suffix="M+">50M+</div><div class="lab">Packages Delivered</div></div>'+
    '<div class="reveal d3"><div class="num">24/7</div><div class="lab">Support Available</div></div>'+
  '</div></div></section>'+
  '<section class="cta-band reveal"><h2>Ready to ship with us?</h2><p style="margin-top:6px">Log in to book shipments, manage manifests and track every delivery.</p>'+
  '<div style="margin-top:18px"><button class="btn big" onclick="nav(\'/login\')" style="background:#fff;color:var(--accent)">Customer / Staff Login</button></div></section>',
  '/home');
  observeReveals();
  // animate the big numbers when they scroll into view
  document.querySelectorAll('.stats .num[data-count]').forEach(function(el){
    var t = el.textContent;
    el.textContent = '0'+(el.dataset.suffix||'');
    _io2 = _io2 || new IntersectionObserver(function(ents){
      ents.forEach(function(en){
        if(en.isIntersecting){
          var el = en.target, end = Number(el.dataset.count), suf = el.dataset.suffix||'';
          countUp(el, end, 1200);
          setTimeout(function(){ el.textContent = end+suf; }, 1250);
          _io2.unobserve(el);
        }
      });
    }, {threshold:.4});
    _io2.observe(el);
  });
}
var _io2 = null;
function svcCard(icon,title,desc,cls){
  return '<div class="svc '+(cls||'')+'"><div class="ic">'+svgs(icon)+'</div><h3>'+title+'</h3><p>'+desc+'</p>'+
  '<a href="/services" onclick="nav(\'/services\');return false;" style="display:inline-block;margin-top:12px;color:var(--accent);font-weight:600">Learn More →</a></div>';
}
function homeTrack(){
  var v = document.getElementById('hmTrack').value.trim();
  if(!v){ toast('Please enter a tracking / AWB number.', true); return; }
  routeTo('/track'); setTimeout(function(){ if(window.jqTrack) jqTrack(v); }, 60);
}

// ---------- track ----------
function pageTrack(preset){
  app.innerHTML = pubShell(
  '<section class="section" style="max-width:760px">'+
    '<h2>Track Your Shipment</h2><p class="lede">Enter your AWB / tracking number to get real-time updates on your consignment.</p>'+
    '<div class="track-card">'+
      '<div class="track-row">'+
        '<input id="tkInput" placeholder="e.g. 2100102" value="'+esc(preset||'')+'" onkeydown="if(event.key===\'Enter\')jqTrack()">'+
        '<button class="btn" id="tkBtn" onclick="jqTrack()">Track Now</button>'+
      '</div>'+
      '<div class="form-err" id="tkErr"></div>'+
      '<div class="track-result" id="tkRes"></div>'+
    '</div>'+
    '<div style="margin-top:18px;text-align:center;color:var(--mut);font-size:13px">Tip: your AWB number appears on the booking receipt (e.g. 2100102, TR2611284470).</div>'+
  '</section>', '/track');
  if(preset) jqTrack(preset);
}
function jqTrack(preset){
  var input = document.getElementById('tkInput');
  var awb = (preset || input.value).toString().trim();
  var errEl = document.getElementById('tkErr'), resEl = document.getElementById('tkRes');
  var btn = document.getElementById('tkBtn');
  errEl.className='form-err'; resEl.className='track-result';
  if(!awb){ errEl.textContent='Please enter your tracking / AWB number.'; errEl.className='form-err show'; return; }
  btnLoad(btn, true, 'Searching…');
  api('POST','track',{data:{trackingNumber:awb}}, function(res){
    btnLoad(btn, false);
    if(res && res.status == 1 && res.data && res.data.length){
      var d = res.data[0];
      resEl.innerHTML = renderTrackResult(d);
      resEl.className='track-result show';
    } else {
      errEl.textContent = (res && res.message && res.message.indexOf('required')>-1) ? res.message :
        'No shipment found for this number. Please double-check your tracking / AWB number and try again.';
      errEl.className='form-err show';
    }
  });
}
function stPill(st){
  var s = String(st||'').toLowerCase(), cls='st-proc', label = st || 'In Process';
  if(s.indexOf('deliver')>-1){cls='st-delivered'} else if(s.indexOf('transit')>-1){cls='st-transit'} else if(s.indexOf('pending')>-1){cls='st-pending'} else if(s.indexOf('cancel')>-1||s.indexOf('lost')>-1||s.indexOf('return')>-1||s.indexOf('damage')>-1){cls='st-issue'}
  return '<span class="status-pill '+cls+'">'+esc(label)+'</span>';
}
function renderTrackResult(d){
  var cur = d.delivery_status || d.manifest_status || 'In Process';
  var steps = [
    ['Booking received', fmtDate(d.booking_date), 'AWB '+esc(d.tracking_number || '—')+' · Client: '+esc(d.client_name||'—')],
    ['Manifested for forwarding', fmtDate(d.manifest_date), (d.forwarding_by? 'Forwarder: '+esc(d.forwarding_by) : 'Awaiting manifest')],
    ['In transit', '', (d.origin_city||d.origin||'')+' → '+(d.destinations||d.destination||'')],
    ['Out for delivery', '', 'Driver: '+(d.driver_name||'—')+(d.driver_contact? ' ('+esc(d.driver_contact)+')':'')],
    ['Delivered', fmtDate(d.delivery_date)+(d.delivery_time? ' '+String(d.delivery_time).slice(0,5):''), (d.received_by? 'Received by '+esc(d.received_by)+(d.relation? ' ('+esc(d.relation)+')':'') : 'Pending delivery')]
  ];
  var s = cur.toLowerCase();
  var doneUpTo = s.indexOf('deliver')>-1 ? 4 : (s.indexOf('transit')>-1 || s.indexOf('process')>-1) ? 2 : 0;
  var timeline = steps.map(function(st,i){
    var cls = i<doneUpTo ? 'done' : (i===doneUpTo ? 'now':'');
    return '<li class="'+cls+'" style="animation-delay:'+(i*0.12)+'s"><div class="t-title">'+st[0]+'</div>'+(st[2]?'<div class="t-sub">'+st[2]+'</div>':'')+(st[1]?'<div class="t-sub">'+st[1]+'</div>':'')+'</li>';
  }).join('');
  var rows = [
    ['Current status', stPill(cur)],
    ['AWB / Tracking number', esc(d.tracking_number||'—')],
    ['Client', esc(d.client_name||'—')],
    ['Origin', esc(d.origin_city || d.origin || '—')],
    ['Destination', esc(d.destinations || d.destination || '—')],
    ['Booking date', fmtDate(d.booking_date)],
    ['Manifest number', esc(d.manifest_number||'—')],
    ['Forwarding by', esc(d.forwarding_by||'—')+(d.forwarding_number? ' · '+esc(d.forwarding_number):'')],
    ['Vendor', esc(d.vendor_name||'—')],
    ['Delivery date', fmtDate(d.delivery_date)],
    ['Received by', esc(d.received_by||'—')],
    ['Contact', esc(d.consignee_mobile || d.mobile_number || d.client_mobile || '—')]
  ];
  var tbl = '<div class="tbl-wrap"><table class="dt" style="min-width:0">'+rows.map(function(r){
    return '<tr><th style="width:40%">'+r[0]+'</th><td>'+r[1]+'</td></tr>';
  }).join('')+'</table></div>';
  return '<h3 style="margin-bottom:4px">Shipment '+esc(d.tracking_number||'')+'</h3>'+
    '<ul class="timeline">'+timeline+'</ul>'+ tbl;
}

// ---------- services / about / contact ----------
function pageServices(){
  app.innerHTML = pubShell(
  '<section class="section"><h2 class="reveal">Our Premium Services</h2><p class="lede reveal d1">Choose the service that fits your needs.</p>'+
  '<div class="cards3">'+
    svcCard('plane','Air Freight','Fast international shipping via air. Ideal for urgent documents, high-value goods and time-critical consignments. Daily flight consolidation, priority handling and door-to-door clearance.','reveal d1')+
    svcCard('ship','Ocean Freight','Cost-effective sea shipping solutions. FCL and LCL options, port-to-port or door-to-door, with marine cargo protection and full documentation support.','reveal d2')+
    svcCard('truck','Land Transport','Reliable ground delivery services. Daily line-haul between branches, last-mile delivery by trained drivers, and real-time status updates for every parcel.','reveal d3')+
  '</div></section>'+
  '<section class="section" style="padding-top:0"><h2 class="reveal">How it works</h2><p class="lede reveal d1">Four simple steps from booking to doorstep.</p>'+
  '<div class="cards3">'+
    '<div class="svc reveal d1"><h3>1 · Booking</h3><p>Create an AWB booking with consignor and destination details — manually or in bulk.</p></div>'+
    '<div class="svc reveal d2"><h3>2 · Manifesting</h3><p>Group bookings into forwarder / branch manifests and plan the delivery run sheets.</p></div>'+
    '<div class="svc reveal d3"><h3>3 · Delivery</h3><p>Track every parcel\'s delivery status with POD details — receiver, relation, and time.</p></div>'+
  '</div></section>'+
  '<section class="cta-band reveal"><h2>Not a customer yet?</h2><p style="margin-top:6px">Contact our team to open an account and start shipping.</p>'+
  '<div style="margin-top:16px"><button class="btn big" onclick="nav(\'/contact\')" style="background:#fff;color:var(--accent)">Contact Us</button></div></section>',
  '/services');
  observeReveals();
}
function pageAbout(){
  app.innerHTML = pubShell(
  '<section class="section"><h2 class="reveal">About RV Courier &amp; Logistics</h2><p class="lede reveal d1">A full-stack courier and logistics operator.</p>'+
  '<div class="reveal d2" style="max-width:760px;margin:0 auto;color:#33465c">'+
  '<p style="margin-bottom:14px">RV Courier &amp; Logistics runs a nationwide pickup and delivery network built around three pillars: <b>booking</b>, <b>manifesting</b> and <b>proof-of-delivery tracking</b>. Every consignment gets an AWB number at booking, is grouped into forwarder or branch manifests, and is delivered against a Delivery Run Sheet (DRS) that records exactly who received it and when.</p>'+
  '<p style="margin-bottom:14px">Operations are managed through a branch network with vendors, clients and delivery staff — so a parcel always has a person and a plan behind it. Branch users handle local pickups and deliveries; the head office manages clients, vendors, tariffs and reporting.</p>'+
  '<p>Customer service is available around the clock, and every shipment can be tracked from this website without a login — just the AWB number from your booking receipt.</p>'+
  '</div></section>'+
  '<section class="stats"><div class="section" style="padding:44px 20px"><div class="grid">'+
    '<div class="reveal d1"><div class="num">200+</div><div class="lab">Countries Served</div></div>'+
    '<div class="reveal d2"><div class="num">1M+</div><div class="lab">Happy Customers</div></div>'+
    '<div class="reveal d2"><div class="num">50M+</div><div class="lab">Packages Delivered</div></div>'+
    '<div class="reveal d3"><div class="num">24/7</div><div class="lab">Support Available</div></div>'+
  '</div></div></section>','/about');
  observeReveals();
}
function pageContact(){
  app.innerHTML = pubShell(
  '<section class="section" style="max-width:700px"><h2>Contact Us</h2><p class="lede">Questions about a shipment, pricing or opening an account? Send us a message — our support team responds within one business day.</p>'+
  '<div class="track-card">'+
    '<div class="fgrid">'+
      '<div><label>Your Name *</label><input id="ctName"></div>'+
      '<div><label>Email *</label><input id="ctEmail" type="email"></div>'+
      '<div class="full"><label>Phone</label><input id="ctPhone"></div>'+
      '<div class="full"><label>Message *</label><textarea id="ctMsg" rows="5"></textarea></div>'+
    '</div>'+
    '<div class="form-err" id="ctErr"></div><div class="form-ok" id="ctOk"></div>'+
    '<div style="margin-top:18px"><button class="btn" id="ctBtn" onclick="sendContact()">Send Message</button></div>'+
  '</div>'+
  '<div class="cards3" style="margin-top:26px">'+
    '<div class="svc"><h3>Call us</h3><p>+91 98765 43210<br>Mon–Sun, 24×7</p></div>'+
    '<div class="svc"><h3>Email</h3><p>support@rvcourier.example</p></div>'+
    '<div class="svc"><h3>Track a parcel</h3><p><a href="/track" onclick="nav(\'/track\');return false;" style="color:var(--accent);font-weight:600">Open tracking →</a></p></div>'+
  '</div></section>','/contact');
}
function sendContact(){
  var name = document.getElementById('ctName').value.trim(),
      email = document.getElementById('ctEmail').value.trim(),
      phone = document.getElementById('ctPhone').value.trim(),
      msg = document.getElementById('ctMsg').value.trim();
  var err = document.getElementById('ctErr'), ok = document.getElementById('ctOk');
  var btn = document.getElementById('ctBtn');
  err.className='form-err'; ok.className='form-ok';
  if(!name || !email || !msg){ err.textContent='Please fill in your name, email and message.'; err.className='form-err show'; return; }
  btnLoad(btn, true, 'Sending…');
  api('POST','contact',{name:name,email:email,phone:phone,message:msg}, function(res){
    btnLoad(btn, false);
    if(res && res.status == 1){
      ok.textContent = res.message || 'Thank you! Your message has been received.'; ok.className='form-ok show';
      document.getElementById('ctName').value=''; document.getElementById('ctEmail').value='';
      document.getElementById('ctPhone').value=''; document.getElementById('ctMsg').value='';
    } else { err.textContent = (res&&res.message)||'Could not send your message. Please try again.'; err.className='form-err show'; }
  });
}

// ---------- login ----------
function pageLogin(){
  app.innerHTML = pubShell(
  '<div class="login-wrap"><div class="login-card">'+
    '<h2>Sign in</h2><p class="sub">RV Courier &amp; Logistics staff &amp; branch portal.</p>'+
    '<label>Username</label><input id="lgUser" placeholder="Username" onkeydown="if(event.key===\'Enter\')doLogin()">'+
    '<label>Password</label><input id="lgPass" type="password" placeholder="Password" onkeydown="if(event.key===\'Enter\')doLogin()">'+
    '<div class="form-err" id="lgErr"></div>'+
    '<div style="margin-top:20px"><button class="btn" id="lgBtn" style="width:100%" onclick="doLogin()">Login</button></div>'+
  '</div></div>','/login');
  document.getElementById('lgUser').focus();
}
function doLogin(){
  var u = document.getElementById('lgUser').value.trim(), p = document.getElementById('lgPass').value;
  var err = document.getElementById('lgErr'), btn = document.getElementById('lgBtn');
  err.className='form-err';
  if(!u || !p){ err.textContent='Please enter your username and password.'; err.className='form-err show'; return; }
  btnLoad(btn, true, 'Signing in…');
  api('POST','loginuser',{username:u,password:p}, function(res){
    btnLoad(btn, false);
    if(res && res.status == 200 && res.data && res.data.authkey){
      setAuth(res.data.authkey, res.data);
      toast('Welcome back, '+ (res.data.username||u) +'!');
      routeTo('/dashboard');
    } else {
      err.textContent = (res && res.message) || 'Login failed. Please check your credentials.';
      err.className='form-err show';
      // subtle shake on failure
      var card = document.querySelector('.login-card');
      if(card){ card.style.animation='none'; void card.offsetWidth; card.style.animation='popIn .5s var(--ease)'; }
    }
  });
}

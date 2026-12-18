'use strict';

/* ==================== 7. VIEWS ==================== */
function viewHome(){
  const munis=DB.munis().slice(0,8);
  const dests=DB.dest().slice(0,3);
  const accs=DB.acc().slice(0,3);
  const acts=DB.act().slice(0,3);
  const advs=DB.activeAdv().slice(0,3);
  const s=DB.settings();
  const bc={Low:'badge-green',Moderate:'badge-warn',High:'badge-danger',Critical:'badge-danger'};
  const heroStyle=s.heroImage?`style="background-image:linear-gradient(115deg,rgba(10,37,64,.6),rgba(27,127,184,.4),rgba(46,158,107,.35)), url('${esc(s.heroImage)}')"`:'';
  return `
    <header class="hero${s.heroImage?' has-img':''}" ${heroStyle}><div class="container"><div class="hero-content">
      <span class="badge badge-ocean" style="margin-bottom:.75rem"><i class="fa-solid fa-location-dot"></i> Sulu Province</span>
      <h1>Discover Sulu — Islands, Culture &amp; Warm Hospitality</h1>
      <p>Explore pristine beaches, rich cultural heritage, and unforgettable island experiences across 16 selected municipalities of Sulu Province.</p>
      <div class="flex gap-3 mt-3 flex-wrap">
        <a href="#destinations" data-nav class="btn btn-primary"><i class="fa-solid fa-compass"></i> Explore Destinations</a>
        <a href="#map" data-nav class="btn btn-outline" style="border-color:#fff;color:#fff"><i class="fa-solid fa-map-location-dot"></i> View Tourism Map</a>
      </div>
      <div class="hero-stats">
        <div class="hero-stat"><strong>${DB.munis().length}</strong><span>Municipalities</span></div>
        <div class="hero-stat"><strong>${DB.dest().length}</strong><span>Destinations</span></div>
        <div class="hero-stat"><strong>${DB.acc().length}</strong><span>Accommodations</span></div>
        <div class="hero-stat"><strong>24/7</strong><span>Safety Info</span></div>
      </div>
    </div></div></header>

    <section class="section"><div class="container">
      <div class="text-center mb-4"><span class="badge badge-ocean">Featured</span><h2 class="mt-2">Top Tourist Destinations</h2></div>
      <div class="grid grid-3">${dests.map(cardDest).join('')}</div>
      <div class="text-center mt-5"><a href="#destinations" data-nav class="btn btn-primary">See All Destinations <i class="fa-solid fa-arrow-right"></i></a></div>
    </div></section>

    <section class="section section-alt"><div class="container">
      <div class="text-center mb-4"><span class="badge badge-ocean">Explore</span><h2 class="mt-2">Selected Municipalities</h2></div>
      <div class="grid grid-4">${munis.map(m=>`
        <a href="#destinations?muni=${m.id}" data-nav class="muni-tile${m.image?' has-img':''}" ${m.image?`style="background-image:url('${esc(m.image)}')"`:''}>
          <div class="muni-tile-content"><h3>${esc(m.name)}</h3><span>${esc(m.category||'Municipality')}</span></div>
        </a>`).join('')}</div>
      <div class="text-center mt-5"><a href="#municipalities" data-nav class="btn btn-primary">View All 16 Municipalities <i class="fa-solid fa-arrow-right"></i></a></div>
    </div></section>

    <section class="section"><div class="container">
      <div class="text-center mb-4"><span class="badge badge-ocean">Stay</span><h2 class="mt-2">Featured Accommodations</h2></div>
      <div class="grid grid-3">${accs.map(cardAcc).join('')}</div>
      <div class="text-center mt-5"><a href="#accommodations" data-nav class="btn btn-primary">Browse Accommodations <i class="fa-solid fa-arrow-right"></i></a></div>
    </div></section>

    <section class="section section-alt"><div class="container">
      <div class="text-center mb-4"><span class="badge badge-ocean">Experience</span><h2 class="mt-2">Tourism Activities</h2></div>
      <div class="grid grid-3">${acts.map(cardAct).join('')}</div>
      <div class="text-center mt-5"><a href="#activities" data-nav class="btn btn-primary">See All Activities <i class="fa-solid fa-arrow-right"></i></a></div>
    </div></section>

    <section class="section section-sand"><div class="container">
      <div class="text-center mb-4"><span class="badge badge-ocean">Map</span><h2 class="mt-2">Explore Sulu on the Map</h2></div>
      <div class="text-center"><a href="#map" data-nav class="btn btn-primary"><i class="fa-solid fa-map"></i> Open Tourism Map</a></div>
    </div></section>

    <section class="section"><div class="container">
      <div class="text-center mb-4"><span class="badge badge-ocean">Stay Safe</span><h2 class="mt-2">Latest Safety Advisories</h2></div>
      <div class="alert alert-warn"><i class="fa-solid fa-triangle-exclamation"></i><div><strong>Demo Notice:</strong> Sample advisories are fictional and for academic demonstration only. Not an official emergency service.</div></div>
      <div class="grid grid-3">${advs.map(a=>`
        <article class="card"><div class="card-body">
          <span class="badge ${bc[a.priority]||''}">${esc(a.category||'Advisory')} • ${esc(a.priority||'Low')}</span>
          <h3 class="mt-2">${esc(a.title)}</h3><p>${esc(a.description)}</p>
          <div class="card-meta"><span>Expires: ${fmtDate(a.expiresAt)}</span><span class="badge">${esc(a.municipalityId?((DB.muni(a.municipalityId)||{}).name||'—'):'All')}</span></div>
        </div></article>`).join('')}</div>
      <div class="text-center mt-5"><a href="#advisories" data-nav class="btn btn-primary">View All Advisories <i class="fa-solid fa-arrow-right"></i></a></div>
    </div></section>`;
}

function viewDestinations(){
  const params=new URLSearchParams(location.hash.split('?')[1]||'');
  const muni=params.get('muni')||'';
  const munis=DB.munis();
  return `<section class="section"><div class="container">
    <div class="mb-4"><span class="badge badge-ocean">Directory</span><h2 class="mt-2">Tourist Destinations</h2>
      <p style="color:var(--g600)">Browse all ${DB.dest().length} destinations across ${munis.length} municipalities.</p></div>
    <div class="form-row mb-4">
      <div class="form-group mb-0"><label>Search</label><input id="destSearch" placeholder="Search destinations..."></div>
      <div class="form-group mb-0"><label>Municipality</label><select id="destMuni"><option value="">All municipalities</option>
        ${munis.map(m=>`<option value="${m.id}" ${m.id===muni?'selected':''}>${esc(m.name)}</option>`).join('')}</select></div>
      <div class="form-group mb-0"><label>Category</label><select id="destCat"><option value="">All categories</option>
        ${['Beach','Island','Nature','Historical','Cultural'].map(c=>`<option>${c}</option>`).join('')}</select></div>
    </div>
    <p id="destCount" style="font-size:.85rem;color:var(--g600);margin-bottom:1rem"></p>
    <div id="destGrid" class="grid grid-3"></div>
  </div></section>`;
}

function viewDestinationDetails(id){
  const d=DB.destById(id);
  if(!d)return `<section class="section"><div class="container text-center" style="padding:4rem 0">
    <i class="fa-solid fa-triangle-exclamation" style="font-size:3rem;color:var(--warn)"></i>
    <h2 class="mt-3">Destination Not Found</h2>
    <a href="#destinations" data-nav class="btn btn-primary mt-3">Back to Destinations</a></div></section>`;
  const m=DB.muni(d.municipalityId);
  return `<section class="section"><div class="container">
    <a href="#destinations" data-nav style="font-size:.85rem;font-weight:600">&larr; Back to Destinations</a>
    <div class="grid grid-2 mt-4" style="gap:2rem;align-items:start">
      <div class="card-media" style="border-radius:var(--r-lg);aspect-ratio:4/3">${imageOrIcon(d,'dest')}
        <span class="card-badge">${esc(d.category||'Destination')}</span></div>
      <div>
        <span class="badge badge-ocean">${esc(m?m.name:'—')}</span>
        <h1 class="mt-2">${esc(d.name)}</h1>
        <p style="color:var(--g600);font-size:1rem">${esc(d.shortDescription||'')}</p>
        <div class="flex gap-3 flex-wrap mt-3">
          <span class="badge badge-ocean"><i class="fa-solid fa-map-location-dot"></i> ${d.lat?Number(d.lat).toFixed(4)+', '+Number(d.lng).toFixed(4)+(d.coordsApprox?' (approx.)':''):'—'}</span>
          <span class="badge ${d.status==='open'?'badge-green':'badge-danger'}">${d.status==='open'?'Open':'Closed'}</span>
        </div>
        <p class="mt-4">${esc(d.description||'')}</p>
        <h3 class="mt-4">Facilities</h3>
        <div class="flex gap-2 flex-wrap">${(d.facilities||[]).map(f=>`<span class="badge badge-ocean">${esc(f)}</span>`).join('')||'<span class="badge">None listed</span>'}</div>
        <h3 class="mt-4">Travel Reminders</h3>
        <div class="alert alert-warn"><i class="fa-solid fa-circle-info"></i><span>${esc(d.travelReminders||'Follow local guidelines.')}</span></div>
        <div class="flex gap-3 flex-wrap mt-4">
          <a href="#booking?destinationId=${d.id}" data-nav class="btn btn-primary"><i class="fa-solid fa-calendar-check"></i> Book a Visit</a>
          <a href="#map" data-nav class="btn btn-outline"><i class="fa-solid fa-map"></i> View on Map</a>
          ${d.lat?`<a href="https://www.openstreetmap.org/?mlat=${d.lat}&mlon=${d.lng}#map=16/${d.lat}/${d.lng}" target="_blank" rel="noopener" class="btn btn-ghost"><i class="fa-solid fa-up-right-from-square"></i> OSM</a>`:''}
        </div>
      </div>
    </div>
    <div class="mt-6"><h2 style="font-size:1.2rem">Location</h2>
      <div class="map-container" style="height:320px;position:relative"><div id="destMiniMap"></div></div>
      <p class="form-help mt-2">${d.coordsApprox?'Coordinates are approximate demonstration data.':'Coordinates provided.'}</p>
    </div>
  </div></section>`;
}

function viewMunicipalities(){
  const munis=DB.munis();
  return `<section class="section"><div class="container">
    <div class="mb-4"><span class="badge badge-ocean">Directory</span><h2 class="mt-2">Municipalities of Sulu</h2>
      <p style="color:var(--g600)">Select a municipality to highlight it on the map.</p></div>
    <div class="grid grid-4" id="muniGrid">${munis.map(m=>`
      <a href="#" class="muni-tile${m.image?' has-img':''}" data-muni="${m.id}" data-nav ${m.image?`style="background-image:url('${esc(m.image)}')"`:''}>
        <div class="muni-tile-content"><h3>${esc(m.name)}</h3><span>${esc(m.category||'Municipality')}</span></div>
      </a>`).join('')}</div>
    <div class="mt-6"><h2 style="font-size:1.2rem">Municipality Map</h2>
      <div class="map-container" style="position:relative">
        <div id="muniMapStatus" class="map-status"><div><i class="fa-solid fa-spinner fa-spin"></i><div>Loading map…</div></div></div>
        <div id="muniMap"></div>
      </div>
      <div class="map-legend"><span class="map-legend-item"><span class="map-legend-dot dot-mun"></span> Municipality Locations</span></div>
      <div id="muniInfo" class="mt-4 hidden" style="padding:1.25rem;background:#fff;border-radius:var(--r-md);box-shadow:var(--sh-sm);border-left:4px solid var(--ocean)">
        <h3 id="muniInfoName">Municipality</h3><p id="muniInfoDesc"></p>
        <a href="#" id="muniInfoBtn" data-nav class="btn btn-primary btn-sm">View Destinations</a>
      </div>
    </div>
  </div></section>`;
}

function viewAccommodations(){
  const munis=DB.munis();
  return `<section class="section"><div class="container">
    <div class="mb-4"><span class="badge badge-ocean">Directory</span><h2 class="mt-2">Accommodations</h2>
      <p style="color:var(--g600)">Places to stay across the province.</p></div>
    <div class="form-row mb-4">
      <div class="form-group mb-0"><label>Search</label><input id="accSearch" placeholder="Search accommodations..."></div>
      <div class="form-group mb-0"><label>Municipality</label><select id="accMuni"><option value="">All municipalities</option>
        ${munis.map(m=>`<option value="${m.id}">${esc(m.name)}</option>`).join('')}</select></div>
    </div>
    <p id="accCount" style="font-size:.85rem;color:var(--g600);margin-bottom:1rem"></p>
    <div id="accGrid" class="grid grid-3"></div>
  </div></section>`;
}

function viewActivities(){
  const munis=DB.munis();
  return `<section class="section"><div class="container">
    <div class="mb-4"><span class="badge badge-ocean">Directory</span><h2 class="mt-2">Tourism Activities</h2>
      <p style="color:var(--g600)">Activities offered across the municipalities.</p></div>
    <div class="form-row mb-4">
      <div class="form-group mb-0"><label>Search</label><input id="actSearch" placeholder="Search activities..."></div>
      <div class="form-group mb-0"><label>Municipality</label><select id="actMuni"><option value="">All municipalities</option>
        ${munis.map(m=>`<option value="${m.id}">${esc(m.name)}</option>`).join('')}</select></div>
    </div>
    <p id="actCount" style="font-size:.85rem;color:var(--g600);margin-bottom:1rem"></p>
    <div id="actGrid" class="grid grid-3"></div>
  </div></section>`;
}

function viewAdvisories(){
  const active=DB.activeAdv().sort((a,b)=>(b.publishedAt||'').localeCompare(a.publishedAt||''));
  const t=new Date().toISOString().slice(0,10);
  const expired=DB.adv().filter(a=>a.expiresAt&&a.expiresAt<t);
  const bc={Low:'badge-green',Moderate:'badge-warn',High:'badge-danger',Critical:'badge-danger'};
  function card(a){
    const m=a.municipalityId?DB.muni(a.municipalityId):null;
    return `<article class="card"><div class="card-body">
      <span class="badge ${bc[a.priority]||''}">${esc(a.category||'Advisory')} • ${esc(a.priority||'Low')}</span>
      <h3 class="mt-2">${esc(a.title)}</h3><p>${esc(a.description)}</p>
      ${(a.recommendations||[]).length?`<ul style="font-size:.8rem;color:var(--g600);padding-left:1.1rem;list-style:disc">${a.recommendations.map(r=>`<li>${esc(r)}</li>`).join('')}</ul>`:''}
      <div class="card-meta mt-2"><span><i class="fa-solid fa-location-dot"></i> ${esc(m?m.name:'All')}</span><span>Expires: ${fmtDate(a.expiresAt)}</span></div>
      <p style="font-size:.7rem;color:var(--g400);margin:.5rem 0 0">Issued by ${esc(a.issuedBy||'Admin')} • ${fmtDate(a.publishedAt)}</p>
    </div></article>`;
  }
  return `<section class="section"><div class="container">
    <div class="mb-4"><span class="badge badge-ocean">Stay Informed</span><h2 class="mt-2">Safety Advisories</h2>
      <p style="color:var(--g600)">Current and expired advisories.</p></div>
    <div class="alert alert-warn"><i class="fa-solid fa-triangle-exclamation"></i><div><strong>Demo Notice:</strong> Sample advisories are fictional. This is <em>not</em> an official emergency notification service.</div></div>
    <h3 class="mt-4 mb-3"><i class="fa-solid fa-circle-check" style="color:var(--success)"></i> Active Advisories</h3>
    <div class="grid grid-3">${active.length?active.map(card).join(''):'<p style="color:var(--g600)">No active advisories.</p>'}</div>
    <h3 class="mt-6 mb-3"><i class="fa-solid fa-clock" style="color:var(--g400)"></i> Expired Advisories</h3>
    <div class="grid grid-3">${expired.length?expired.map(card).join(''):'<p style="color:var(--g600)">No expired advisories.</p>'}</div>
  </div></section>`;
}

function viewMap(){
  const munis=DB.munis();
  return `<section class="section"><div class="container">
    <div class="mb-4"><span class="badge badge-ocean">Interactive</span><h2 class="mt-2">Tourism Map of Sulu</h2>
      <p style="color:var(--g600)">Explore destinations, accommodations, activities, and municipalities.</p></div>
    <div class="alert"><i class="fa-solid fa-circle-info"></i><div><strong>Note:</strong> OpenStreetMap tiles require internet.</div></div>
    <div class="map-toolbar">
      <div class="form-group"><label>Municipality</label><select id="mapMuni"><option value="">All municipalities</option>${munis.map(m=>`<option value="${m.id}">${esc(m.name)}</option>`).join('')}</select></div>
      <div class="form-group"><label>Category</label><select id="mapCat"><option value="">All categories</option>${['Beach','Island','Nature','Historical','Cultural'].map(c=>`<option>${c}</option>`).join('')}</select></div>
      <button type="button" id="mapReset" class="btn btn-ghost btn-sm"><i class="fa-solid fa-rotate-left"></i> Reset</button>
    </div>
    <p id="mapCount" style="font-size:.85rem;color:var(--g600);margin-bottom:.75rem">Loading…</p>
    <div class="map-container" style="height:560px;position:relative">
      <div id="mapStatus" class="map-status"><div><i class="fa-solid fa-spinner fa-spin"></i><div>Loading map…</div></div></div>
      <div id="mainMap"></div>
    </div>
    <div class="map-legend">
      <span class="map-legend-item"><span class="map-legend-dot dot-dest"></span> Destinations</span>
      <span class="map-legend-item"><span class="map-legend-dot dot-acc"></span> Accommodations</span>
      <span class="map-legend-item"><span class="map-legend-dot dot-act"></span> Activities</span>
      <span class="map-legend-item"><span class="map-legend-dot dot-mun"></span> Municipalities</span>
    </div>
  </div></section>`;
}

function viewBooking(){
  const params=new URLSearchParams(location.hash.split('?')[1]||'');
  const destId=params.get('destinationId')||'';
  const accId=params.get('accommodationId')||'';
  const actId=params.get('activityId')||'';
  const s=currentSession();
  let category='Tourist Destination Visit',preselect='';
  if(accId){category='Accommodation Reservation';preselect=accId}
  else if(actId){category='Tourism Activity';preselect=actId}
  else if(destId){preselect=destId}
  const munis=DB.munis();
  const isTourist=s&&s.role==='tourist';
  const u=isTourist?DB.users().find(x=>x.id===s.userId):null;
  return `<section class="section"><div class="container" style="max-width:720px">
    <div class="mb-4"><span class="badge badge-ocean">Book</span><h2 class="mt-2">Online Booking</h2>
      <p style="color:var(--g600)">Submit a booking request. You'll receive a reference number.</p></div>
    <div class="alert alert-warn"><i class="fa-solid fa-triangle-exclamation"></i><div><strong>Academic Demo:</strong> Booking submissions are simulated and do not represent confirmed real-world reservations.</div></div>
    ${!isTourist?`<div class="alert"><i class="fa-solid fa-circle-info"></i><div>Booking as a guest. <a href="#login" data-nav>Log in</a> to save your booking history.</div></div>`:''}
    <form id="bookForm" class="card" style="padding:1.5rem">
      <div class="form-row">
        <div class="form-group"><label>Full name *</label><input id="bkName" required value="${esc(u?u.fullName:'')}"></div>
        <div class="form-group"><label>Email *</label><input id="bkEmail" type="email" required value="${esc(u?u.email:'')}"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Contact number *</label><input id="bkPhone" required value="${esc(u?u.contact||'':'')}"></div>
        <div class="form-group"><label>Booking category *</label>
          <select id="bkCat"><option ${category==='Tourist Destination Visit'?'selected':''}>Tourist Destination Visit</option>
          <option ${category==='Accommodation Reservation'?'selected':''}>Accommodation Reservation</option>
          <option ${category==='Tourism Activity'?'selected':''}>Tourism Activity</option></select></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Municipality *</label>
          <select id="bkMuni" required><option value="">Select municipality</option>
          ${munis.map(m=>`<option value="${m.id}">${esc(m.name)}</option>`).join('')}</select></div>
        <div class="form-group"><label>Item *</label>
          <select id="bkItem" required><option value="">Select municipality first</option></select></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Preferred date *</label><input id="bkDate" type="date" required></div>
        <div class="form-group"><label>Visitors *</label><input id="bkVisitors" type="number" min="1" value="1" required></div>
        <div class="form-group"><label>Nights (if accommodation)</label><input id="bkNights" type="number" min="0" value="0"></div>
      </div>
      <div class="form-group"><label>Special requests</label><textarea id="bkNotes" placeholder="Optional..."></textarea></div>
      <button type="submit" class="btn btn-primary btn-block"><i class="fa-solid fa-paper-plane"></i> Submit Booking</button>
    </form>
  </div></section>`;
}

function viewLogin(){
  return `<div class="auth-shell"><div class="auth-card">
    <h2>Welcome Back</h2><p>Log in to your Sulu Tourism account</p>
    <div class="auth-tabs">
      <button class="active" data-tab="tourist">Tourist</button>
      <button data-tab="admin">Admin</button>
    </div>
    <form id="loginForm">
      <div class="form-group"><label>Email</label><input id="loginEmail" type="email" required></div>
      <div class="form-group"><label>Password</label><input id="loginPass" type="password" required></div>
      <button type="submit" class="btn btn-primary btn-block">Log In</button>
    </form>
    <p class="text-center mt-3" style="font-size:.85rem">No account? <a href="#register" data-nav>Register</a></p>
    <div class="alert mt-4" style="font-size:.75rem"><div><strong>Demo accounts:</strong><br>
      Tourist: create one via Register<br>
      Admin: <code>jolo@sulutourism.demo</code> / <code>Municipality123</code><br>
      Super admin: <code>superadmin@sulutourism.demo</code> / <code>SuperAdmin123</code>
    </div></div>
  </div></div>`;
}
function viewAdminLogin(){
  return `<div class="auth-shell"><div class="auth-card">
    <h2>Admin Login</h2><p>Municipality &amp; Super Admin access</p>
    <form id="adminLoginForm">
      <div class="form-group"><label>Email</label><input id="adminEmail" type="email" required></div>
      <div class="form-group"><label>Password</label><input id="adminPass" type="password" required></div>
      <button type="submit" class="btn btn-primary btn-block">Log In</button>
    </form>
    <p class="text-center mt-3" style="font-size:.85rem"><a href="#login" data-nav>Back to tourist login</a></p>
    <div class="alert mt-4" style="font-size:.75rem"><div><strong>Demo:</strong><br>
      <code>jolo@sulutourism.demo</code> / <code>Municipality123</code><br>
      <code>superadmin@sulutourism.demo</code> / <code>SuperAdmin123</code>
    </div></div>
  </div></div>`;
}
function viewRegister(){
  return `<div class="auth-shell"><div class="auth-card">
    <h2>Create Account</h2><p>Register as a tourist</p>
    <form id="registerForm">
      <div class="form-group"><label>Full name *</label><input id="regName" required></div>
      <div class="form-group"><label>Email *</label><input id="regEmail" type="email" required></div>
      <div class="form-group"><label>Password *</label><input id="regPass" type="password" required minlength="6"></div>
      <div class="form-group"><label>Contact number *</label><input id="regPhone" required></div>
      <div class="form-group"><label>Address</label><input id="regAddr"></div>
      <button type="submit" class="btn btn-primary btn-block">Register</button>
    </form>
    <p class="text-center mt-3" style="font-size:.85rem">Already have an account? <a href="#login" data-nav>Log in</a></p>
    <div class="alert mt-4" style="font-size:.75rem"><strong>Note:</strong> Demo authentication. Passwords stored in browser localStorage are not secure.</div>
  </div></div>`;
}

function viewTouristDashboard(){
  const s=requireRole('tourist');if(!s)return '';
  const user=DB.users().find(u=>u.id===s.userId);
  if(!user)return `<section class="section"><div class="container"><div class="alert alert-danger">User not found. Please <a href="#login" data-nav>log in</a> again.</div></div></section>`;
  const books=DB.bookByUser(user.id);
  const stats={total:books.length,pending:books.filter(b=>b.status==='pending').length,approved:books.filter(b=>b.status==='approved').length,rejected:books.filter(b=>b.status==='rejected').length,cancelled:books.filter(b=>b.status==='cancelled').length};
  const recent=books.slice(-5).reverse();
  return `<div class="admin-shell">
    <aside class="admin-sidebar"><h3>Menu</h3>
      <a href="#dashboard" data-nav class="active"><i class="fa-solid fa-gauge"></i> Dashboard</a>
      <a href="#destinations" data-nav><i class="fa-solid fa-location-dot"></i> Browse Destinations</a>
      <a href="#booking" data-nav><i class="fa-solid fa-calendar-check"></i> New Booking</a>
      <a href="#profile" data-nav><i class="fa-solid fa-user"></i> My Profile</a>
      <a href="#" id="logoutBtn"><i class="fa-solid fa-right-from-bracket"></i> Logout</a>
    </aside>
    <div class="admin-main">
      <div class="admin-header"><div><h1>Welcome, ${esc(user.fullName)}</h1><p>Tourist Dashboard</p></div></div>
      <div class="stat-grid">
        <div class="stat-card"><h4>Total Bookings</h4><strong>${stats.total}</strong></div>
        <div class="stat-card stat-warn"><h4>Pending</h4><strong>${stats.pending}</strong></div>
        <div class="stat-card stat-green"><h4>Approved</h4><strong>${stats.approved}</strong></div>
        <div class="stat-card stat-danger"><h4>Rejected</h4><strong>${stats.rejected}</strong></div>
        <div class="stat-card"><h4>Cancelled</h4><strong>${stats.cancelled}</strong></div>
      </div>
      <h2 style="font-size:1.1rem">Recent Bookings</h2>
      <div class="table-wrap mt-3">
        <table class="table"><thead><tr><th>Ref</th><th>Category</th><th>Municipality</th><th>Date</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>${recent.length?recent.map(b=>`<tr>
            <td><strong>${esc(b.reference)}</strong></td><td>${esc(b.category)}</td>
            <td>${esc((DB.muni(b.municipalityId)||{}).name||'—')}</td>
            <td>${fmtDate(b.preferredDate)}</td>
            <td><span class="badge ${b.status==='approved'?'badge-green':b.status==='pending'?'badge-warn':b.status==='rejected'?'badge-danger':'badge'}">${esc(b.status)}</span></td>
            <td>${b.status==='pending'?`<button class="btn btn-danger btn-sm" data-cancel="${b.id}">Cancel</button>`:'—'}</td>
          </tr>`).join(''):'<tr><td colspan="6" class="text-center" style="color:var(--g600)">No bookings yet. <a href="#booking" data-nav>Book now</a>.</td></tr>'}</tbody>
        </table>
      </div>
    </div>
  </div>`;
}

function viewProfile(){
  const s=requireRole('tourist');if(!s)return '';
  const u=DB.users().find(x=>x.id===s.userId);
  if(!u)return `<div class="admin-shell"><div class="admin-main"><div class="alert alert-danger">User not found.</div></div></div>`;
  return `<div class="admin-shell">
    <aside class="admin-sidebar"><h3>Menu</h3>
      <a href="#dashboard" data-nav><i class="fa-solid fa-gauge"></i> Dashboard</a>
      <a href="#destinations" data-nav><i class="fa-solid fa-location-dot"></i> Browse Destinations</a>
      <a href="#booking" data-nav><i class="fa-solid fa-calendar-check"></i> New Booking</a>
      <a href="#profile" data-nav class="active"><i class="fa-solid fa-user"></i> My Profile</a>
      <a href="#" id="logoutBtn"><i class="fa-solid fa-right-from-bracket"></i> Logout</a>
    </aside>
    <div class="admin-main">
      <div class="admin-header"><div><h1>My Profile</h1><p>Update your account details</p></div></div>
      <form id="profileForm" style="max-width:520px">
        <div class="form-group"><label>Full name</label><input id="pfName" value="${esc(u.fullName)}" required></div>
        <div class="form-group"><label>Email</label><input id="pfEmail" type="email" value="${esc(u.email)}" required></div>
        <div class="form-group"><label>Contact number</label><input id="pfPhone" value="${esc(u.contact||'')}"></div>
        <div class="form-group"><label>Address</label><input id="pfAddr" value="${esc(u.address||'')}"></div>
        <div class="form-group"><label>New password (leave blank to keep)</label><input id="pfPass" type="password" minlength="6"></div>
        <button type="submit" class="btn btn-primary">Save Changes</button>
      </form>
    </div>
  </div>`;
}

function adminShell(session,muni,current,content){
  const links=[
    ['dashboard','Dashboard','fa-gauge'],
    ['bookings','Bookings','fa-calendar-check'],
    ['destinations','Destinations','fa-location-dot'],
    ['accommodations','Accommodations','fa-hotel'],
    ['activities','Activities','fa-person-hiking'],
    ['advisories','Advisories','fa-triangle-exclamation'],
    ['map-management','Map Management','fa-map-location-dot'],
    ['reports','Reports','fa-chart-line'],
    ['profile','Profile','fa-user']
  ];
  return `<div class="admin-shell">
    <aside class="admin-sidebar">
      <h3>${esc(muni.name)} Admin</h3>
      ${links.map(([k,l,i])=>`<a href="#admin/${k}" data-nav class="${k===current?'active':''}"><i class="fa-solid ${i}"></i> ${l}</a>`).join('')}
      <a href="#" id="logoutBtn"><i class="fa-solid fa-right-from-bracket"></i> Logout</a>
    </aside>
    <div class="admin-main">${content}</div>
  </div>`;
}

function viewAdminDashboard(){
  const s=requireRole('municipality_admin');if(!s)return '';
  const m=DB.muni(s.municipalityId);
  if(!m)return `<section class="section"><div class="container"><div class="alert alert-danger">Municipality not found.</div></div></section>`;
  const dests=DB.destByMuni(m.id);
  const accs=DB.acc().filter(a=>a.municipalityId===m.id);
  const acts=DB.act().filter(a=>a.municipalityId===m.id);
  const books=DB.bookByMuni(m.id);
  const advs=DB.adv().filter(a=>a.municipalityId===m.id);
  return adminShell(s,m,'dashboard',`
    <div class="admin-header"><div><h1>${esc(m.name)} Admin</h1><p>Municipality Dashboard</p></div></div>
    <div class="stat-grid">
      <div class="stat-card"><h4>Destinations</h4><strong>${dests.length}</strong></div>
      <div class="stat-card stat-green"><h4>Accommodations</h4><strong>${accs.length}</strong></div>
      <div class="stat-card stat-warn"><h4>Activities</h4><strong>${acts.length}</strong></div>
      <div class="stat-card"><h4>Bookings</h4><strong>${books.length}</strong></div>
      <div class="stat-card stat-warn"><h4>Pending</h4><strong>${books.filter(b=>b.status==='pending').length}</strong></div>
      <div class="stat-card stat-green"><h4>Approved</h4><strong>${books.filter(b=>b.status==='approved').length}</strong></div>
      <div class="stat-card"><h4>Advisories</h4><strong>${advs.length}</strong></div>
    </div>
    <h2 style="font-size:1.05rem">Recent Bookings</h2>
    <div class="table-wrap mt-3"><table class="table"><thead><tr><th>Ref</th><th>Tourist</th><th>Category</th><th>Date</th><th>Status</th></tr></thead>
      <tbody>${books.slice(-6).reverse().map(b=>`<tr>
        <td><strong>${esc(b.reference)}</strong></td><td>${esc(b.fullName)}</td><td>${esc(b.category)}</td>
        <td>${fmtDate(b.preferredDate)}</td>
        <td><span class="badge ${b.status==='approved'?'badge-green':b.status==='pending'?'badge-warn':b.status==='rejected'?'badge-danger':'badge'}">${esc(b.status)}</span></td>
      </tr>`).join('')||'<tr><td colspan="5" class="text-center" style="color:var(--g600)">No bookings yet.</td></tr>'}</tbody>
    </table></div>
  `);
}

function viewAdminBookings(){
  const s=requireRole('municipality_admin');if(!s)return '';
  const m=DB.muni(s.municipalityId);
  const books=DB.bookByMuni(m.id);
  return adminShell(s,m,'bookings',`
    <div class="admin-header"><div><h1>Bookings</h1><p>All bookings for ${esc(m.name)}</p></div></div>
    <div class="table-wrap">
      <table class="table"><thead><tr><th>Ref</th><th>Tourist</th><th>Category</th><th>Date</th><th>Visitors</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>${books.length?books.slice().reverse().map(b=>`<tr>
          <td><strong>${esc(b.reference)}</strong></td>
          <td>${esc(b.fullName)}<br><small style="color:var(--g400)">${esc(b.email)}</small></td>
          <td>${esc(b.category)}</td><td>${fmtDate(b.preferredDate)}</td><td>${esc(String(b.visitors||1))}</td>
          <td><span class="badge ${b.status==='approved'?'badge-green':b.status==='pending'?'badge-warn':b.status==='rejected'?'badge-danger':'badge'}">${esc(b.status)}</span></td>
          <td>${b.status==='pending'?`<button class="btn btn-secondary btn-sm" data-book-action="approved" data-id="${b.id}">Approve</button>
            <button class="btn btn-danger btn-sm" data-book-action="rejected" data-id="${b.id}">Reject</button>`:
            b.status==='approved'?`<button class="btn btn-ghost btn-sm" data-book-action="completed" data-id="${b.id}">Complete</button>`:'—'}</td>
        </tr>`).join(''):'<tr><td colspan="7" class="text-center" style="color:var(--g600)">No bookings.</td></tr>'}</tbody>
      </table>
    </div>
  `);
}

/* ADMIN DESTINATIONS — with FULL EDIT */
function viewAdminDestinations(){
  const s=requireRole('municipality_admin');if(!s)return '';
  const m=DB.muni(s.municipalityId);
  const dests=DB.destByMuni(m.id);
  return adminShell(s,m,'destinations',`
    <div class="admin-header no-print"><div><h1>Destinations</h1><p>Add, edit, or delete destinations in ${esc(m.name)}</p></div>
      <button class="btn btn-primary" id="newDestBtn"><i class="fa-solid fa-plus"></i> Add Destination</button></div>
    <div id="destFormWrap" class="hidden card" style="padding:1.25rem;margin-bottom:1rem">
      <h3 id="destFormTitle">New Destination</h3>
      <input type="hidden" id="fdId" value="">
      <div class="form-row">
        <div class="form-group"><label>Name *</label><input id="fdName"></div>
        <div class="form-group"><label>Category</label><select id="fdCat"><option>Beach</option><option>Island</option><option>Nature</option><option>Historical</option><option>Cultural</option></select></div>
      </div>
      <div class="form-group"><label>Short description</label><input id="fdShort"></div>
      <div class="form-group"><label>Full description</label><textarea id="fdDesc"></textarea></div>
      <div class="form-group"><label>Facilities (one per line)</label><textarea id="fdFac"></textarea></div>
      <div class="form-group"><label>Travel reminders</label><textarea id="fdRem"></textarea></div>
      <div class="form-row">
        <div class="form-group"><label>Latitude</label><input id="fdLat" type="number" step="0.0001" value="${m.lat}"></div>
        <div class="form-group"><label>Longitude</label><input id="fdLng" type="number" step="0.0001" value="${m.lng}"></div>
      </div>
      <div id="fdImgWrap"></div>
      <button class="btn btn-primary" id="saveDestBtn">Save</button>
      <button class="btn btn-ghost" id="cancelDestBtn">Cancel</button>
    </div>
    <div class="table-wrap"><table class="table">
      <thead><tr><th>Image</th><th>Name</th><th>Category</th><th>Status</th><th>Actions</th></tr></thead>
      <tbody>${dests.length?dests.map(d=>`<tr>
        <td style="width:70px"><div style="width:60px;height:44px;border-radius:6px;overflow:hidden;background:var(--g100);display:grid;place-items:center">${d.image?`<img src="${esc(d.image)}" style="width:100%;height:100%;object-fit:cover">`:'<i class="fa-solid fa-location-dot" style="color:var(--ocean)"></i>'}</div></td>
        <td><strong>${esc(d.name)}</strong></td><td>${esc(d.category)}</td>
        <td><span class="badge ${d.status==='open'?'badge-green':'badge-danger'}">${esc(d.status)}</span></td>
        <td><a href="#destination/${d.id}" data-nav class="btn btn-ghost btn-sm">View</a>
          <button class="btn btn-warn btn-sm" data-edit-dest="${d.id}">Edit</button>
          <button class="btn btn-danger btn-sm" data-del-dest="${d.id}">Delete</button></td>
      </tr>`).join(''):'<tr><td colspan="5" class="text-center" style="color:var(--g600)">No destinations.</td></tr>'}</tbody>
    </table></div>
  `);
}

/* ADMIN ACCOMMODATIONS — with FULL EDIT */
function viewAdminAccommodations(){
  const s=requireRole('municipality_admin');if(!s)return '';
  const m=DB.muni(s.municipalityId);
  const accs=DB.acc().filter(a=>a.municipalityId===m.id);
  return adminShell(s,m,'accommodations',`
    <div class="admin-header no-print"><div><h1>Accommodations</h1><p>Add, edit, or delete accommodations in ${esc(m.name)}</p></div>
      <button class="btn btn-primary" id="newAccBtn"><i class="fa-solid fa-plus"></i> Add Accommodation</button></div>
    <div id="accFormWrap" class="hidden card" style="padding:1.25rem;margin-bottom:1rem">
      <h3 id="accFormTitle">New Accommodation</h3>
      <input type="hidden" id="faAccId" value="">
      <div class="form-row">
        <div class="form-group"><label>Name *</label><input id="faAccName"></div>
        <div class="form-group"><label>Address</label><input id="faAccAddr"></div>
      </div>
      <div class="form-group"><label>Description</label><textarea id="faAccDesc"></textarea></div>
      <div class="form-row">
        <div class="form-group"><label>Price per night (₱)</label><input id="faAccPrice" type="number" min="0" value="1000"></div>
        <div class="form-group"><label>Contact</label><input id="faAccContact"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Latitude</label><input id="faAccLat" type="number" step="0.0001" value="${m.lat}"></div>
        <div class="form-group"><label>Longitude</label><input id="faAccLng" type="number" step="0.0001" value="${m.lng}"></div>
      </div>
      <div id="faAccImgWrap"></div>
      <button class="btn btn-primary" id="saveAccBtn">Save</button>
      <button class="btn btn-ghost" id="cancelAccBtn">Cancel</button>
    </div>
    <div class="table-wrap"><table class="table">
      <thead><tr><th>Image</th><th>Name</th><th>Price/Night</th><th>Contact</th><th>Actions</th></tr></thead>
      <tbody>${accs.length?accs.map(a=>`<tr>
        <td style="width:70px"><div style="width:60px;height:44px;border-radius:6px;overflow:hidden;background:var(--g100);display:grid;place-items:center">${a.image?`<img src="${esc(a.image)}" style="width:100%;height:100%;object-fit:cover">`:'<i class="fa-solid fa-hotel" style="color:var(--ocean)"></i>'}</div></td>
        <td><strong>${esc(a.name)}</strong></td><td>${peso(a.pricePerNight)}</td><td>${esc(a.contact||'—')}</td>
        <td><button class="btn btn-warn btn-sm" data-edit-acc="${a.id}">Edit</button>
          <button class="btn btn-danger btn-sm" data-del-acc="${a.id}">Delete</button></td>
      </tr>`).join(''):'<tr><td colspan="5" class="text-center" style="color:var(--g600)">No accommodations.</td></tr>'}</tbody>
    </table></div>
  `);
}

/* ADMIN ACTIVITIES — with FULL EDIT */
function viewAdminActivities(){
  const s=requireRole('municipality_admin');if(!s)return '';
  const m=DB.muni(s.municipalityId);
  const acts=DB.act().filter(a=>a.municipalityId===m.id);
  return adminShell(s,m,'activities',`
    <div class="admin-header no-print"><div><h1>Activities</h1><p>Add, edit, or delete activities in ${esc(m.name)}</p></div>
      <button class="btn btn-primary" id="newActBtn"><i class="fa-solid fa-plus"></i> Add Activity</button></div>
    <div id="actFormWrap" class="hidden card" style="padding:1.25rem;margin-bottom:1rem">
      <h3 id="actFormTitle">New Activity</h3>
      <input type="hidden" id="faActId" value="">
      <div class="form-group"><label>Name *</label><input id="faActName"></div>
      <div class="form-group"><label>Description</label><textarea id="faActDesc"></textarea></div>
      <div class="form-row">
        <div class="form-group"><label>Price (₱)</label><input id="faActPrice" type="number" min="0" value="500"></div>
        <div class="form-group"><label>Latitude</label><input id="faActLat" type="number" step="0.0001" value="${m.lat}"></div>
        <div class="form-group"><label>Longitude</label><input id="faActLng" type="number" step="0.0001" value="${m.lng}"></div>
      </div>
      <div id="faActImgWrap"></div>
      <button class="btn btn-primary" id="saveActBtn">Save</button>
      <button class="btn btn-ghost" id="cancelActBtn">Cancel</button>
    </div>
    <div class="table-wrap"><table class="table">
      <thead><tr><th>Image</th><th>Name</th><th>Price</th><th>Actions</th></tr></thead>
      <tbody>${acts.length?acts.map(a=>`<tr>
        <td style="width:70px"><div style="width:60px;height:44px;border-radius:6px;overflow:hidden;background:var(--g100);display:grid;place-items:center">${a.image?`<img src="${esc(a.image)}" style="width:100%;height:100%;object-fit:cover">`:'<i class="fa-solid fa-person-hiking" style="color:#e08a00"></i>'}</div></td>
        <td><strong>${esc(a.name)}</strong></td><td>${peso(a.price)}</td>
        <td><button class="btn btn-warn btn-sm" data-edit-act="${a.id}">Edit</button>
          <button class="btn btn-danger btn-sm" data-del-act="${a.id}">Delete</button></td>
      </tr>`).join(''):'<tr><td colspan="4" class="text-center" style="color:var(--g600)">No activities.</td></tr>'}</tbody>
    </table></div>
  `);
}

function viewAdminAdvisories(){
  const s=requireRole('municipality_admin');if(!s)return '';
  const m=DB.muni(s.municipalityId);
  const advs=DB.adv().filter(a=>a.municipalityId===m.id);
  return adminShell(s,m,'advisories',`
    <div class="admin-header no-print"><div><h1>Safety Advisories</h1><p>Manage advisories for ${esc(m.name)}</p></div>
      <button class="btn btn-primary" id="newAdvBtn"><i class="fa-solid fa-plus"></i> New Advisory</button></div>
    <div id="advFormWrap" class="hidden card" style="padding:1.25rem;margin-bottom:1rem">
      <h3>New Advisory</h3>
      <div class="form-group"><label>Title *</label><input id="faTitle"></div>
      <div class="form-row">
        <div class="form-group"><label>Category</label><select id="faCat">
          <option>Weather Advisory</option><option>Travel Advisory</option><option>Beach Safety</option>
          <option>Health and Safety</option><option>Emergency Information</option><option>General Safety Reminder</option></select></div>
        <div class="form-group"><label>Priority</label><select id="faPri">
          <option>Low</option><option>Moderate</option><option>High</option><option>Critical</option></select></div>
      </div>
      <div class="form-group"><label>Description *</label><textarea id="faDesc"></textarea></div>
      <div class="form-row">
        <div class="form-group"><label>Recommendations (one per line)</label><textarea id="faRec"></textarea></div>
        <div class="form-group"><label>Expires</label><input id="faExp" type="date" value="${new Date(Date.now()+7*864e5).toISOString().slice(0,10)}"></div>
      </div>
      <button class="btn btn-primary" id="saveAdvBtn">Publish Advisory</button>
      <button class="btn btn-ghost" id="cancelAdvBtn">Cancel</button>
    </div>
    <div class="grid grid-2">
      ${advs.length?advs.map(a=>`<article class="card" style="padding:1rem">
        <span class="badge ${a.priority==='High'||a.priority==='Critical'?'badge-danger':a.priority==='Moderate'?'badge-warn':'badge-green'}">${esc(a.category)} • ${esc(a.priority)}</span>
        <h3 class="mt-2">${esc(a.title)}</h3><p style="font-size:.8rem;color:var(--g600)">${esc(a.description)}</p>
        <div class="flex justify-between items-center mt-2">
          <small style="color:var(--g400)">Expires: ${fmtDate(a.expiresAt)}</small>
          <button class="btn btn-danger btn-sm" data-del-adv="${a.id}">Delete</button>
        </div>
      </article>`).join(''):'<p style="color:var(--g600)">No advisories yet.</p>'}
    </div>
  `);
}

function viewAdminMapManagement(){
  const s=requireRole('municipality_admin');if(!s)return '';
  const m=DB.muni(s.municipalityId);
  const dests=DB.destByMuni(m.id);
  return adminShell(s,m,'map-management',`
    <div class="admin-header no-print"><div><h1>Map Location Management</h1><p>View and update coordinates for ${esc(m.name)} destinations</p></div></div>
    <div class="alert"><i class="fa-solid fa-circle-info"></i><div>Click a destination marker to see its popup. Edit coordinates below to move the marker.</div></div>
    <div class="map-container" style="height:380px;position:relative;margin-bottom:1rem">
      <div id="adminMapStatus" class="map-status"><div><i class="fa-solid fa-spinner fa-spin"></i><div>Loading map…</div></div></div>
      <div id="adminMap"></div>
    </div>
    <div class="table-wrap"><table class="table">
      <thead><tr><th>Destination</th><th>Latitude</th><th>Longitude</th><th>Approx.</th><th>Actions</th></tr></thead>
      <tbody>${dests.length?dests.map(d=>`<tr>
        <td><strong>${esc(d.name)}</strong></td>
        <td><input type="number" step="0.0001" value="${d.lat||''}" data-lat="${d.id}" style="max-width:120px"></td>
        <td><input type="number" step="0.0001" value="${d.lng||''}" data-lng="${d.id}" style="max-width:120px"></td>
        <td><label style="display:inline-flex;align-items:center;gap:.3rem;font-size:.75rem"><input type="checkbox" data-approx="${d.id}" ${d.coordsApprox?'checked':''} style="width:auto"> Approx.</label></td>
        <td><button class="btn btn-primary btn-sm" data-save-coords="${d.id}">Save</button></td>
      </tr>`).join(''):'<tr><td colspan="5" class="text-center" style="color:var(--g600)">No destinations yet.</td></tr>'}</tbody>
    </table></div>
  `);
}

function viewAdminReports(){
  const s=requireRole('municipality_admin');if(!s)return '';
  const m=DB.muni(s.municipalityId);
  const books=DB.bookByMuni(m.id);
  const approved=books.filter(b=>b.status==='approved'||b.status==='completed');
  const monthly=monthlyIncome(books,6);
  const total=totalIncome(books);
  const popular=popularDestinations(books,5);
  return adminShell(s,m,'reports',`
    <div class="admin-header no-print"><div><h1>Reports &amp; Income Analytics</h1><p>${esc(m.name)} — approximate figures</p></div>
      <button class="btn btn-primary btn-sm" id="printReportBtn"><i class="fa-solid fa-print"></i> Print Report</button></div>
    <div class="print-header"><h1>${esc(m.name)} — Tourism Report</h1><p>Generated ${new Date().toLocaleString('en-PH')}</p></div>
    <div class="analytics-grid">
      <div class="analytics-card"><h4>Estimated Total Income</h4><strong>${peso(total)}</strong><small>Approved + completed only</small></div>
      <div class="analytics-card green"><h4>Approved Bookings</h4><strong>${approved.length}</strong><small>of ${books.length} total</small></div>
      <div class="analytics-card sand"><h4>Top Month</h4><strong>${monthly.reduce((a,b)=>a.income>b.income?a:b,{label:'—',income:0}).label}</strong><small>${peso(monthly.reduce((a,b)=>a.income>b.income?a:b,{label:'—',income:0}).income)}</small></div>
    </div>
    <div class="chart-wrap"><h3>Monthly Income (last 6 months)</h3><canvas class="chart-canvas" id="incomeChart"></canvas></div>
    <div class="chart-wrap"><h3>Monthly Bookings (last 6 months)</h3><canvas class="chart-canvas" id="bookingsChart"></canvas></div>
    <h3 style="font-size:1.05rem;margin:1.5rem 0 .75rem">Popular Destinations</h3>
    <ul class="popular-list">${popular.length?popular.map((p,i)=>`
      <li><span class="rank ${i===0?'top':''}">${i+1}</span>
        <span style="flex:0 0 130px;font-weight:600">${esc(p.dest.name)}</span>
        <span class="bar"><span style="width:${Math.min(100,p.count/Math.max(1,popular[0].count)*100)}%"></span></span>
        <span class="count">${p.count} booking${p.count===1?'':'s'}</span></li>`).join(''):'<li style="justify-content:center;color:var(--g600)">No destination bookings yet.</li>'}</ul>
    <h3 style="font-size:1.05rem;margin:1.5rem 0 .75rem">All Bookings</h3>
    <div class="table-wrap"><table class="table">
      <thead><tr><th>Ref</th><th>Tourist</th><th>Category</th><th>Item</th><th>Date</th><th>Status</th><th>Income</th></tr></thead>
      <tbody>${books.length?books.map(b=>`<tr>
        <td><strong>${esc(b.reference)}</strong></td><td>${esc(b.fullName)}</td>
        <td>${esc(b.category)}</td><td>${esc(b.itemName||'—')}</td>
        <td>${fmtDate(b.preferredDate)}</td>
        <td><span class="badge ${b.status==='approved'?'badge-green':b.status==='pending'?'badge-warn':b.status==='rejected'?'badge-danger':'badge'}">${esc(b.status)}</span></td>
        <td>${(b.status==='approved'||b.status==='completed')?peso(bookingIncome(b)):'—'}</td>
      </tr>`).join(''):'<tr><td colspan="7" class="text-center" style="color:var(--g600)">No bookings.</td></tr>'}</tbody>
    </table></div>
  `);
}

function viewAdminProfile(){
  const s=requireRole('municipality_admin');if(!s)return '';
  const m=DB.muni(s.municipalityId);
  const me=DB.admins().find(a=>a.id===s.adminId);
  if(!me)return adminShell(s,m,'profile',`<div class="alert alert-danger">Admin record not found.</div>`);
  return adminShell(s,m,'profile',`
    <div class="admin-header no-print"><div><h1>Profile Settings</h1><p>Update your admin account</p></div></div>
    <form id="adminProfileForm" style="max-width:520px">
      <div class="form-group"><label>Full name</label><input id="apName" value="${esc(me.fullName)}" required></div>
      <div class="form-group"><label>Email</label><input id="apEmail" type="email" value="${esc(me.email)}" required></div>
      <div class="form-group"><label>New password (leave blank to keep)</label><input id="apPass" type="password" minlength="6"></div>
      <div class="alert"><i class="fa-solid fa-circle-info"></i><div>Municipality assignment is managed by Super Admin.</div></div>
      <button class="btn btn-primary" type="submit">Save Changes</button>
    </form>
  `);
}

function viewSuperDashboard(){
  const s=requireRole('super_admin');if(!s)return '';
  const munis=DB.munis(),users=DB.users(),books=DB.book(),advs=DB.adv();
  return `<div class="admin-shell">
    <aside class="admin-sidebar"><h3>Super Admin</h3>
      <a href="#super" data-nav class="active"><i class="fa-solid fa-gauge"></i> Dashboard</a>
      <a href="#super/munis" data-nav><i class="fa-solid fa-city"></i> Municipalities</a>
      <a href="#super/users" data-nav><i class="fa-solid fa-users"></i> Tourists</a>
      <a href="#super/admins" data-nav><i class="fa-solid fa-user-shield"></i> Admin Accounts</a>
      <a href="#super/reports" data-nav><i class="fa-solid fa-chart-line"></i> Reports</a>
      <a href="#super/settings" data-nav><i class="fa-solid fa-gear"></i> Site Settings</a>
      <a href="#" id="logoutBtn"><i class="fa-solid fa-right-from-bracket"></i> Logout</a>
    </aside>
    <div class="admin-main">
      <div class="admin-header"><div><h1>System Overview</h1><p>Super Admin Dashboard</p></div></div>
      <div class="stat-grid">
        <div class="stat-card"><h4>Municipalities</h4><strong>${munis.length}</strong></div>
        <div class="stat-card stat-green"><h4>Destinations</h4><strong>${DB.dest().length}</strong></div>
        <div class="stat-card stat-warn"><h4>Accommodations</h4><strong>${DB.acc().length}</strong></div>
        <div class="stat-card"><h4>Activities</h4><strong>${DB.act().length}</strong></div>
        <div class="stat-card"><h4>Tourists</h4><strong>${users.length}</strong></div>
        <div class="stat-card stat-warn"><h4>Bookings</h4><strong>${books.length}</strong></div>
        <div class="stat-card stat-danger"><h4>Pending</h4><strong>${books.filter(b=>b.status==='pending').length}</strong></div>
        <div class="stat-card"><h4>Advisories</h4><strong>${advs.length}</strong></div>
      </div>
      <h2 style="font-size:1.05rem">All Bookings</h2>
      <div class="table-wrap mt-3"><table class="table">
        <thead><tr><th>Ref</th><th>Tourist</th><th>Municipality</th><th>Status</th><th>Date</th></tr></thead>
        <tbody>${books.length?books.slice().reverse().slice(0,10).map(b=>`<tr>
          <td><strong>${esc(b.reference)}</strong></td><td>${esc(b.fullName)}</td>
          <td>${esc((DB.muni(b.municipalityId)||{}).name||'—')}</td>
          <td><span class="badge ${b.status==='approved'?'badge-green':b.status==='pending'?'badge-warn':b.status==='rejected'?'badge-danger':'badge'}">${esc(b.status)}</span></td>
          <td>${fmtDate(b.createdAt)}</td></tr>`).join(''):'<tr><td colspan="5" class="text-center" style="color:var(--g600)">No bookings.</td></tr>'}</tbody>
      </table></div>
      <div class="mt-5"><button class="btn btn-danger" id="resetBtn"><i class="fa-solid fa-rotate-left"></i> Reset Demonstration Data</button></div>
    </div>
  </div>`;
}

function viewSuperMunis(){
  const s=requireRole('super_admin');if(!s)return '';
  const munis=DB.munis();
  return `<div class="admin-shell">
    <aside class="admin-sidebar"><h3>Super Admin</h3>
      <a href="#super" data-nav><i class="fa-solid fa-gauge"></i> Dashboard</a>
      <a href="#super/munis" data-nav class="active"><i class="fa-solid fa-city"></i> Municipalities</a>
      <a href="#super/users" data-nav><i class="fa-solid fa-users"></i> Tourists</a>
      <a href="#super/admins" data-nav><i class="fa-solid fa-user-shield"></i> Admin Accounts</a>
      <a href="#super/reports" data-nav><i class="fa-solid fa-chart-line"></i> Reports</a>
      <a href="#super/settings" data-nav><i class="fa-solid fa-gear"></i> Site Settings</a>
      <a href="#" id="logoutBtn"><i class="fa-solid fa-right-from-bracket"></i> Logout</a>
    </aside>
    <div class="admin-main">
      <div class="admin-header"><div><h1>Municipalities</h1><p>All ${munis.length} municipalities — click Edit to change image or description</p></div></div>
      <div class="table-wrap"><table class="table">
        <thead><tr><th>Image</th><th>Name</th><th>Category</th><th>Destinations</th><th>Bookings</th><th>Actions</th></tr></thead>
        <tbody>${munis.map(m=>`<tr>
          <td style="width:60px"><div style="width:50px;height:38px;border-radius:6px;overflow:hidden;background:var(--g100);display:grid;place-items:center">${m.image?`<img src="${esc(m.image)}" style="width:100%;height:100%;object-fit:cover">`:'<i class="fa-solid fa-city" style="color:var(--danger)"></i>'}</div></td>
          <td><strong>${esc(m.name)}</strong></td><td>${esc(m.category||'—')}</td>
          <td>${DB.destByMuni(m.id).length}</td><td>${DB.bookByMuni(m.id).length}</td>
          <td><button class="btn btn-warn btn-sm" data-edit-muni="${m.id}">Edit Image</button></td>
        </tr>`).join('')}</tbody>
      </table></div>
      <div id="muniEditWrap" class="hidden card" style="padding:1.25rem;margin-top:1rem">
        <h3 id="muniEditTitle">Edit Municipality</h3>
        <input type="hidden" id="meMuniId">
        <div class="form-row">
          <div class="form-group"><label>Name *</label><input id="meName"></div>
          <div class="form-group"><label>Category</label><input id="meCat"></div>
        </div>
        <div class="form-group"><label>Description</label><textarea id="meDesc"></textarea></div>
        <div id="meImgWrap"></div>
        <button class="btn btn-primary" id="saveMuniBtn">Save</button>
        <button class="btn btn-ghost" id="cancelMuniBtn">Cancel</button>
      </div>
    </div>
  </div>`;
}

function viewSuperUsers(){
  const s=requireRole('super_admin');if(!s)return '';
  const users=DB.users();
  return `<div class="admin-shell">
    <aside class="admin-sidebar"><h3>Super Admin</h3>
      <a href="#super" data-nav><i class="fa-solid fa-gauge"></i> Dashboard</a>
      <a href="#super/munis" data-nav><i class="fa-solid fa-city"></i> Municipalities</a>
      <a href="#super/users" data-nav class="active"><i class="fa-solid fa-users"></i> Tourists</a>
      <a href="#super/admins" data-nav><i class="fa-solid fa-user-shield"></i> Admin Accounts</a>
      <a href="#super/reports" data-nav><i class="fa-solid fa-chart-line"></i> Reports</a>
      <a href="#super/settings" data-nav><i class="fa-solid fa-gear"></i> Site Settings</a>
      <a href="#" id="logoutBtn"><i class="fa-solid fa-right-from-bracket"></i> Logout</a>
    </aside>
    <div class="admin-main">
      <div class="admin-header"><div><h1>Registered Tourists</h1><p>${users.length} registered</p></div></div>
      <div class="table-wrap"><table class="table">
        <thead><tr><th>Name</th><th>Email</th><th>Contact</th><th>Bookings</th><th>Registered</th></tr></thead>
        <tbody>${users.length?users.map(u=>`<tr>
          <td><strong>${esc(u.fullName)}</strong></td><td>${esc(u.email)}</td>
          <td>${esc(u.contact||'—')}</td><td>${DB.bookByUser(u.id).length}</td>
          <td>${fmtDate(u.createdAt)}</td></tr>`).join(''):'<tr><td colspan="5" class="text-center" style="color:var(--g600)">No registered tourists.</td></tr>'}</tbody>
      </table></div>
    </div>
  </div>`;
}

function viewSuperAdmins(){
  const s=requireRole('super_admin');if(!s)return '';
  const admins=DB.admins();
  return `<div class="admin-shell">
    <aside class="admin-sidebar"><h3>Super Admin</h3>
      <a href="#super" data-nav><i class="fa-solid fa-gauge"></i> Dashboard</a>
      <a href="#super/munis" data-nav><i class="fa-solid fa-city"></i> Municipalities</a>
      <a href="#super/users" data-nav><i class="fa-solid fa-users"></i> Tourists</a>
      <a href="#super/admins" data-nav class="active"><i class="fa-solid fa-user-shield"></i> Admin Accounts</a>
      <a href="#super/reports" data-nav><i class="fa-solid fa-chart-line"></i> Reports</a>
      <a href="#super/settings" data-nav><i class="fa-solid fa-gear"></i> Site Settings</a>
      <a href="#" id="logoutBtn"><i class="fa-solid fa-right-from-bracket"></i> Logout</a>
    </aside>
    <div class="admin-main">
      <div class="admin-header"><div><h1>Admin Accounts</h1><p>${admins.length} accounts</p></div></div>
      <div class="table-wrap"><table class="table">
        <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Municipality</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>${admins.map(a=>`<tr>
          <td><strong>${esc(a.fullName)}</strong></td><td>${esc(a.email)}</td>
          <td><span class="badge ${a.role==='super_admin'?'badge-ocean':'badge-green'}">${esc(a.role)}</span></td>
          <td>${a.municipalityId?esc((DB.muni(a.municipalityId)||{}).name||'—'):'All'}</td>
          <td><span class="badge ${a.active?'badge-green':'badge-danger'}">${a.active?'Active':'Inactive'}</span></td>
          <td>${a.role==='super_admin'?'—':`<button class="btn btn-${a.active?'danger':'secondary'} btn-sm" data-toggle-admin="${a.id}">${a.active?'Deactivate':'Activate'}</button>`}</td>
        </tr>`).join('')}</tbody>
      </table></div>
    </div>
  </div>`;
}

function viewSuperReports(){
  const s=requireRole('super_admin');if(!s)return '';
  const books=DB.book();
  const approved=books.filter(b=>b.status==='approved'||b.status==='completed');
  const monthly=monthlyIncome(books,6);
  const total=totalIncome(books);
  const popular=popularDestinations(books,5);
  return `<div class="admin-shell">
    <aside class="admin-sidebar"><h3>Super Admin</h3>
      <a href="#super" data-nav><i class="fa-solid fa-gauge"></i> Dashboard</a>
      <a href="#super/munis" data-nav><i class="fa-solid fa-city"></i> Municipalities</a>
      <a href="#super/users" data-nav><i class="fa-solid fa-users"></i> Tourists</a>
      <a href="#super/admins" data-nav><i class="fa-solid fa-user-shield"></i> Admin Accounts</a>
      <a href="#super/reports" data-nav class="active"><i class="fa-solid fa-chart-line"></i> Reports</a>
      <a href="#super/settings" data-nav><i class="fa-solid fa-gear"></i> Site Settings</a>
      <a href="#" id="logoutBtn"><i class="fa-solid fa-right-from-bracket"></i> Logout</a>
    </aside>
    <div class="admin-main">
      <div class="admin-header no-print"><div><h1>System-Wide Reports</h1><p>All municipalities</p></div>
        <button class="btn btn-primary btn-sm" id="printReportBtn"><i class="fa-solid fa-print"></i> Print Report</button></div>
      <div class="print-header"><h1>Sulu Tourism — System-Wide Report</h1><p>Generated ${new Date().toLocaleString('en-PH')}</p></div>
      <div class="analytics-grid">
        <div class="analytics-card"><h4>Total Estimated Income</h4><strong>${peso(total)}</strong><small>Approved + completed bookings</small></div>
        <div class="analytics-card green"><h4>Approved Bookings</h4><strong>${approved.length}</strong><small>of ${books.length} total</small></div>
        <div class="analytics-card sand"><h4>Municipalities</h4><strong>${DB.munis().length}</strong><small>active</small></div>
      </div>
      <div class="chart-wrap"><h3>Monthly Income (last 6 months)</h3><canvas class="chart-canvas" id="incomeChart"></canvas></div>
      <div class="chart-wrap"><h3>Monthly Bookings (last 6 months)</h3><canvas class="chart-canvas" id="bookingsChart"></canvas></div>
      <h3 style="font-size:1.05rem;margin:1.5rem 0 .75rem">Income by Municipality</h3>
      <div class="table-wrap"><table class="table">
        <thead><tr><th>Municipality</th><th>Bookings</th><th>Approved</th><th>Income</th></tr></thead>
        <tbody>${DB.munis().map(m=>{
          const mb=DB.bookByMuni(m.id);
          const mbA=mb.filter(b=>b.status==='approved'||b.status==='completed');
          return `<tr><td><strong>${esc(m.name)}</strong></td><td>${mb.length}</td><td>${mbA.length}</td><td>${peso(totalIncome(mb))}</td></tr>`;
        }).join('')}</tbody>
      </table></div>
      <h3 style="font-size:1.05rem;margin:1.5rem 0 .75rem">Popular Destinations</h3>
      <ul class="popular-list">${popular.length?popular.map((p,i)=>`
        <li><span class="rank ${i===0?'top':''}">${i+1}</span>
          <span style="flex:0 0 160px;font-weight:600">${esc(p.dest.name)}</span>
          <span class="bar"><span style="width:${Math.min(100,p.count/Math.max(1,popular[0].count)*100)}%"></span></span>
          <span class="count">${p.count}</span></li>`).join(''):'<li style="justify-content:center;color:var(--g600)">No destination bookings yet.</li>'}</ul>
    </div>
  </div>`;
}

/* SUPER ADMIN: SITE SETTINGS (logo + hero) */
function viewSuperSettings(){
  const s=requireRole('super_admin');if(!s)return '';
  const st=DB.settings();
  return `<div class="admin-shell">
    <aside class="admin-sidebar"><h3>Super Admin</h3>
      <a href="#super" data-nav><i class="fa-solid fa-gauge"></i> Dashboard</a>
      <a href="#super/munis" data-nav><i class="fa-solid fa-city"></i> Municipalities</a>
      <a href="#super/users" data-nav><i class="fa-solid fa-users"></i> Tourists</a>
      <a href="#super/admins" data-nav><i class="fa-solid fa-user-shield"></i> Admin Accounts</a>
      <a href="#super/reports" data-nav><i class="fa-solid fa-chart-line"></i> Reports</a>
      <a href="#super/settings" data-nav class="active"><i class="fa-solid fa-gear"></i> Site Settings</a>
      <a href="#" id="logoutBtn"><i class="fa-solid fa-right-from-bracket"></i> Logout</a>
    </aside>
    <div class="admin-main">
      <div class="admin-header"><div><h1>Site Settings</h1><p>Customize logo, hero banner, and branding</p></div></div>
      <div class="alert"><i class="fa-solid fa-circle-info"></i><div>These settings apply site-wide. The logo appears in the navbar and footer. The hero image is the landscape background on the homepage.</div></div>
      <div class="card" style="padding:1.5rem;max-width:640px">
        <h3>Brand</h3>
        <div class="form-row">
          <div class="form-group"><label>Site name</label><input id="ssBrandName" value="${esc(st.brandName||'Sulu Tourism')}"></div>
          <div class="form-group"><label>Subtitle</label><input id="ssBrandSubtitle" value="${esc(st.brandSubtitle||'Pearl of the South')}"></div>
        </div>
        <h3 class="mt-4">Logo</h3>
        <div id="ssLogoWrap"></div>
        <h3 class="mt-4">Homepage Hero (Landscape)</h3>
        <div id="ssHeroWrap"></div>
        <button class="btn btn-primary mt-3" id="saveSettingsBtn">Save Settings</button>
        <button class="btn btn-ghost mt-3" id="resetSettingsBtn">Reset to Default</button>
      </div>
    </div>
  </div>`;
}

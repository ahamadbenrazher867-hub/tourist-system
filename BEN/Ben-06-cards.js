'use strict';

/* ==================== 6. CARDS ==================== */
function cardDest(d){
  const m=DB.muni(d.municipalityId);
  return `<article class="card"><div class="card-media">${imageOrIcon(d,'dest')}<span class="card-badge">${esc(d.category||'Destination')}</span></div>
    <div class="card-body"><h3>${esc(d.name)}</h3><p>${esc(d.shortDescription||d.description)}</p>
    <div class="card-meta"><span><i class="fa-solid fa-map-location-dot"></i> ${esc(m?m.name:'—')}</span>
    <span class="badge ${d.status==='open'?'badge-green':'badge-danger'}">${d.status==='open'?'Open':'Closed'}</span></div></div>
    <div class="card-footer"><a href="#destination/${d.id}" data-nav class="btn btn-outline btn-sm btn-block">View Details <i class="fa-solid fa-arrow-right"></i></a></div></article>`;
}
function cardAcc(a){
  const m=DB.muni(a.municipalityId);
  return `<article class="card"><div class="card-media">${imageOrIcon(a,'acc')}</div>
    <div class="card-body"><h3>${esc(a.name)}</h3><p>${esc(a.description)}</p>
    <div class="card-meta"><span><i class="fa-solid fa-map-location-dot"></i> ${esc(m?m.name:'—')}</span>
    <span class="badge badge-sand">${peso(a.pricePerNight)} / night</span></div></div>
    <div class="card-footer"><a href="#booking?accommodationId=${a.id}" data-nav class="btn btn-primary btn-sm btn-block">Reserve <i class="fa-solid fa-arrow-right"></i></a></div></article>`;
}
function cardAct(a){
  const m=DB.muni(a.municipalityId);
  return `<article class="card"><div class="card-media">${imageOrIcon(a,'act')}</div>
    <div class="card-body"><h3>${esc(a.name)}</h3><p>${esc(a.description)}</p>
    <div class="card-meta"><span><i class="fa-solid fa-map-location-dot"></i> ${esc(m?m.name:'—')}</span>
    <span class="badge badge-sand">${peso(a.price)}</span></div></div>
    <div class="card-footer"><a href="#booking?activityId=${a.id}" data-nav class="btn btn-primary btn-sm btn-block">Book Activity <i class="fa-solid fa-arrow-right"></i></a></div></article>`;
}

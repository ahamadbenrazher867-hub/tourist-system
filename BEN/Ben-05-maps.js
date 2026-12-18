'use strict';

/* ==================== 5. MAPS ==================== */
const SULU_CENTER=[5.95,121.05];
function tileLayer(){
  return L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{
    maxZoom:19,crossOrigin:true,
    attribution:'&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'
  });
}
function pinIcon(kind,active=false){
  const icons={dest:'fa-location-dot',acc:'fa-bed',act:'fa-person-hiking',mun:'fa-city'};
  return L.divIcon({className:'',iconSize:[28,28],iconAnchor:[14,28],popupAnchor:[0,-28],
    html:`<div class="marker-pin ${kind}" style="${active?'box-shadow:0 0 0 6px rgba(217,83,79,.35),0 3px 8px rgba(10,37,64,.4);transform:rotate(-45deg) scale(1.2)':''}"><i class="fa-solid ${icons[kind]||'fa-map-pin'}"></i></div>`});
}
function wireTileErrors(layer,statusEl){
  let shown=false;
  layer.on('tileerror',()=>{
    if(shown||!statusEl)return;shown=true;
    statusEl.classList.remove('hidden');statusEl.classList.add('error');
    statusEl.innerHTML='<div><i class="fa-solid fa-wifi"></i><div>Map tiles could not be loaded.</div><div style="font-weight:400;margin-top:.4rem;font-size:.75rem;">Check your internet connection. Stored content is still available offline.</div></div>';
  });
  layer.on('tileload',()=>{if(statusEl&&!shown)statusEl.classList.add('hidden')});
}
function popupDest(d){
  const m=DB.muni(d.municipalityId);
  const approx=d.coordsApprox?' <em style="font-size:10px;color:#94a3b8;">(approx.)</em>':'';
  const media=d.image?`<div class="map-popup-media" style="padding:0">${imageOrIcon(d,'dest')}<span class="map-popup-badge">${esc(d.category||'Destination')}</span></div>`:`<div class="map-popup-media"><i class="fa-solid fa-location-dot"></i><span class="map-popup-badge">${esc(d.category||'Destination')}</span></div>`;
  return `<div>${media}<div class="map-popup-body"><h3 class="map-popup-title">${esc(d.name)}${approx}</h3>
    <p class="map-popup-muni"><i class="fa-solid fa-map-location-dot"></i> ${esc(m?m.name:'—')}</p>
    <p class="map-popup-desc">${esc(d.shortDescription||d.description||'')}</p>
    <div class="map-popup-actions"><a href="#destination/${d.id}" class="map-popup-btn primary" data-nav>View Details</a><a href="#booking?destinationId=${d.id}" class="map-popup-btn outline" data-nav>Book</a></div></div></div>`;
}
function popupAcc(a){
  const m=DB.muni(a.municipalityId);
  const media=a.image?`<div class="map-popup-media" style="padding:0">${imageOrIcon(a,'acc')}<span class="map-popup-badge">Accommodation</span></div>`:`<div class="map-popup-media" style="background:linear-gradient(135deg,var(--tropical),var(--tropical-d))"><i class="fa-solid fa-bed"></i><span class="map-popup-badge">Accommodation</span></div>`;
  return `<div>${media}<div class="map-popup-body"><h3 class="map-popup-title">${esc(a.name)}</h3>
    <p class="map-popup-muni"><i class="fa-solid fa-map-location-dot"></i> ${esc(m?m.name:'—')}</p>
    <p class="map-popup-desc">${esc(a.description||'')}</p>
    <p style="font-size:11px;color:var(--g600);margin:0 0 .4rem"><strong>${peso(a.pricePerNight)}</strong> / night</p>
    <div class="map-popup-actions"><a href="#booking?accommodationId=${a.id}" class="map-popup-btn primary" data-nav>Reserve</a></div></div></div>`;
}
function popupAct(a){
  const m=DB.muni(a.municipalityId);
  const media=a.image?`<div class="map-popup-media" style="padding:0">${imageOrIcon(a,'act')}<span class="map-popup-badge">Activity</span></div>`:`<div class="map-popup-media" style="background:linear-gradient(135deg,#e08a00,#b56d00)"><i class="fa-solid fa-person-hiking"></i><span class="map-popup-badge">Activity</span></div>`;
  return `<div>${media}<div class="map-popup-body"><h3 class="map-popup-title">${esc(a.name)}</h3>
    <p class="map-popup-muni"><i class="fa-solid fa-map-location-dot"></i> ${esc(m?m.name:'—')}</p>
    <p class="map-popup-desc">${esc(a.description||'')}</p>
    <p style="font-size:11px;color:var(--g600);margin:0 0 .4rem"><strong>${peso(a.price)}</strong></p>
    <div class="map-popup-actions"><a href="#booking?activityId=${a.id}" class="map-popup-btn primary" data-nav>Book</a></div></div></div>`;
}
function popupMuni(m){
  const media=m.image?`<div class="map-popup-media" style="padding:0"><img src="${esc(m.image)}" alt=""><span class="map-popup-badge">Municipality</span></div>`:`<div class="map-popup-media" style="background:linear-gradient(135deg,var(--navy),var(--ocean))"><i class="fa-solid fa-city"></i><span class="map-popup-badge">Municipality</span></div>`;
  return `<div>${media}<div class="map-popup-body"><h3 class="map-popup-title">${esc(m.name)}</h3>
    <p class="map-popup-muni">${esc(m.category||'Municipality')}</p>
    <p class="map-popup-desc">${esc(m.description||'')}</p>
    <div class="map-popup-actions"><a href="#destinations?muni=${m.id}" class="map-popup-btn primary" data-nav>View Destinations</a></div></div></div>`;
}

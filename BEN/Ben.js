(function(){
'use strict';

/* ==================== 1. DATABASE ==================== */
const K = {
  USERS:'st_users', ADMINS:'st_admins', MUNIS:'st_munis', DEST:'st_dest',
  ACC:'st_acc', ACT:'st_act', BOOK:'st_book', ADV:'st_adv',
  SESSION:'st_session', META:'st_meta', SETTINGS:'st_settings'
};
const SCHEMA = 3;

function rd(k,f){try{const r=localStorage.getItem(k);return r?JSON.parse(r):f}catch(e){return f}}
function wr(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){console.error(e);return false}}
function uid(p){return p+'_'+Date.now().toString(36)+'_'+Math.random().toString(36).slice(2,6)}
function now(){return new Date().toISOString()}

const MUNIS_SEED = [
  {id:'mun_jolo',name:'Jolo',description:'The capital municipality of Sulu. Home to historical sites, museums, and the provincial center of trade and culture.',category:'Capital',lat:6.0522,lng:121.0022},
  {id:'mun_patikul',name:'Patikul',description:'Countryside landscapes and local communities engaged in traditional crafts.',category:'Inland',lat:6.0333,lng:121.1000},
  {id:'mun_indanan',name:'Indanan',description:'Highland municipality with cooler air, rolling hills, and mountain trails.',category:'Highland',lat:6.0000,lng:120.9833},
  {id:'mun_maimbung',name:'Maimbung',description:'Coastal town with a long shoreline and fishing communities.',category:'Coastal',lat:5.9500,lng:120.9833},
  {id:'mun_parang',name:'Parang',description:'Beachfront municipality with scenic coves and relaxed rural atmosphere.',category:'Coastal',lat:5.9167,lng:120.9500},
  {id:'mun_talipao',name:'Talipao',description:'Mountainous interiors and adventure trails for hikers and nature enthusiasts.',category:'Highland',lat:5.9833,lng:121.0500},
  {id:'mun_panglima_estino',name:'Panglima Estino',description:'Quiet community known for agriculture, inland waters, and rural life.',category:'Inland',lat:5.9500,lng:121.1500},
  {id:'mun_luuk',name:'Luuk',description:'Island municipality surrounded by clear waters, ideal for island hopping and diving.',category:'Island',lat:5.9667,lng:121.3167},
  {id:'mun_omar',name:'Omar',description:'Small coastal municipality with fishing villages and peaceful beaches.',category:'Coastal',lat:5.9667,lng:121.3833},
  {id:'mun_pandami',name:'Pandami',description:'Island group municipality with coral-rich waters.',category:'Island',lat:5.8333,lng:120.7500},
  {id:'mun_pangutaran',name:'Pangutaran',description:'Remote island municipality with pristine beaches.',category:'Island',lat:6.0833,lng:120.6833},
  {id:'mun_pata',name:'Pata',description:'Island municipality famous for white-sand beaches and turquoise shallows.',category:'Island',lat:5.8500,lng:121.0833},
  {id:'mun_kalingalan_caluang',name:'Kalingalan Caluang',description:'Coastal municipality with local markets and quieter beaches.',category:'Coastal',lat:5.8833,lng:121.2167},
  {id:'mun_panamao',name:'Panamao',description:'Rural inland municipality with agricultural lands.',category:'Inland',lat:5.9333,lng:121.2667},
  {id:'mun_siasi',name:'Siasi',description:'Developed island municipality with a busy port and local heritage.',category:'Island',lat:5.5500,lng:120.8167},
  {id:'mun_tapul',name:'Tapul',description:'Island municipality of quiet coastlines and clear waters.',category:'Island',lat:5.7167,lng:120.9167}
];

const DEST_SEED = [
  {id:'dest_001',municipalityId:'mun_jolo',name:'Jolo Heritage Sites',category:'Historical',shortDescription:'Centuries-old mosques, museums and heritage houses.',description:'Explore the historical and cultural landmarks of Jolo.',lat:6.0528,lng:121.0020,coordsApprox:false,facilities:['Guided tours','Museum access'],travelReminders:'Dress respectfully when visiting mosques.',status:'open'},
  {id:'dest_002',municipalityId:'mun_jolo',name:'Bud Tumantangis Viewpoint',category:'Nature',shortDescription:'Scenic elevated viewpoint overlooking Jolo.',description:'A short trek leads to a panoramic viewpoint.',lat:6.0450,lng:121.0100,coordsApprox:true,facilities:['Viewpoint','Trek trail'],travelReminders:'Wear comfortable shoes. Bring water.',status:'open'},
  {id:'dest_003',municipalityId:'mun_patikul',name:'Patikul Countryside Trails',category:'Nature',shortDescription:'Countryside walking trails.',description:'A gentle walking trail through villages and farms.',lat:6.0333,lng:121.1000,coordsApprox:true,facilities:['Trails','Local guides'],travelReminders:'Bring sun protection.',status:'open'},
  {id:'dest_004',municipalityId:'mun_maimbung',name:'Maimbung Coastal Walk',category:'Beach',shortDescription:'Relaxed coastal walk along fishing communities.',description:'Walk along the shoreline and meet local fishing families.',lat:5.9500,lng:120.9833,coordsApprox:true,facilities:['Coastal walk','Local food'],travelReminders:'Respect private property.',status:'open'},
  {id:'dest_005',municipalityId:'mun_parang',name:'Parang Beachfront',category:'Beach',shortDescription:'Beachfront coves and relaxed rural atmosphere.',description:'Relax at the beachfront and enjoy the quieter pace.',lat:5.9167,lng:120.9500,coordsApprox:true,facilities:['Beach','Cottages'],travelReminders:'Check tide schedules.',status:'open'},
  {id:'dest_006',municipalityId:'mun_luuk',name:'Luuk Island Hop',category:'Island',shortDescription:'Island hopping in clear waters.',description:'Explore islets and sandbars around Luuk.',lat:5.9667,lng:121.3167,coordsApprox:true,facilities:['Boat tours','Snorkeling'],travelReminders:'Bring reef-safe sunscreen.',status:'open'},
  {id:'dest_007',municipalityId:'mun_pata',name:'Pata Island Beaches',category:'Beach',shortDescription:'Powdery sands and clear waters.',description:'Pata is known for its white-sand beaches.',lat:5.8500,lng:121.0833,coordsApprox:true,facilities:['Beach','Picnic areas'],travelReminders:'Bring drinking water.',status:'open'},
  {id:'dest_008',municipalityId:'mun_siasi',name:'Siasi Port Heritage Walk',category:'Cultural',shortDescription:'Heritage walk around the historic port.',description:'Walk around the port and nearby heritage sites.',lat:5.5500,lng:120.8167,coordsApprox:true,facilities:['Heritage walk','Local markets'],travelReminders:'Best in the morning.',status:'open'}
];

const ACC_SEED = [
  {id:'acc_001',municipalityId:'mun_jolo',name:'Sulu Beach Resort',address:'Jolo waterfront',description:'Beachfront rooms with local hospitality.',roomTypes:['Standard','Deluxe'],facilities:['Wi-Fi','Breakfast','Aircon'],pricePerNight:1800,contact:'+63 900 000 0001',availability:'available',lat:6.0520,lng:121.0025},
  {id:'acc_002',municipalityId:'mun_patikul',name:'Patikul Inland Lodge',address:'Patikul',description:'Quiet lodging in the countryside.',roomTypes:['Standard','Family'],facilities:['Breakfast','Fan rooms'],pricePerNight:1200,contact:'+63 900 000 0002',availability:'available',lat:6.0335,lng:121.1005},
  {id:'acc_003',municipalityId:'mun_maimbung',name:'Maimbung Bay Guesthouse',address:'Maimbung coast',description:'Family-friendly guesthouse near the coast.',roomTypes:['Standard','Family'],facilities:['Local meals','Sea view'],pricePerNight:1400,contact:'+63 900 000 0003',availability:'available',lat:5.9505,lng:120.9840}
];

const ACT_SEED = [
  {id:'act_001',municipalityId:'mun_luuk',name:'Luuk Island Hopping',description:'Discover surrounding islets and marine life.',price:1500,availability:'available',lat:5.9670,lng:121.3170},
  {id:'act_002',municipalityId:'mun_jolo',name:'Jolo Cultural Heritage Walk',description:'Visit mosques and historic sites with a guide.',price:500,availability:'available',lat:6.0530,lng:121.0025},
  {id:'act_003',municipalityId:'mun_pata',name:'Pata Beach Picnic',description:'Day trip to white-sand beaches with picnic lunch.',price:800,availability:'available',lat:5.8505,lng:121.0835}
];

const ADV_SEED = [
  {id:'adv_001',title:'Afternoon Thunderstorms',municipalityId:'mun_jolo',category:'Weather Advisory',priority:'Moderate',description:'Expect scattered thunderstorms in the afternoon.',recommendations:['Carry umbrella','Avoid open water during storms'],publishedAt:'2026-04-01',expiresAt:'2026-12-31',issuedBy:'Jolo Admin'},
  {id:'adv_002',title:'Moderate Waves Near Pata',municipalityId:'mun_pata',category:'Beach Safety',priority:'Low',description:'Moderate waves near exposed beaches.',recommendations:['Swim in designated areas'],publishedAt:'2026-04-05',expiresAt:'2026-12-31',issuedBy:'Pata Admin'},
  {id:'adv_003',title:'Secure Valuables at Beaches',municipalityId:null,category:'General Safety Reminder',priority:'Low',description:'Keep personal belongings secure at beaches.',recommendations:['Do not leave bags unattended'],publishedAt:'2026-03-20',expiresAt:'2026-12-31',issuedBy:'Super Admin'}
];

const SETTINGS_SEED = {
  logo: null,
  heroImage: null,
  brandName: 'Sulu Tourism',
  brandSubtitle: 'Pearl of the South'
};

function buildAdmins(){
  const a = [{id:'adm_super',fullName:'Super Administrator',email:'superadmin@sulutourism.demo',password:'SuperAdmin123',role:'super_admin',municipalityId:null,active:true,demo:true,createdAt:now()}];
  MUNIS_SEED.forEach(m=>{
    a.push({id:'adm_'+m.id.replace('mun_',''),fullName:m.name+' Tourism Officer',
      email:m.id.replace('mun_','')+'@sulutourism.demo',password:'Municipality123',
      role:'municipality_admin',municipalityId:m.id,active:true,demo:true,createdAt:now()});
  });
  return a;
}

function seed(){
  const meta = rd(K.META,{});
  if(meta.schema === SCHEMA) return;
  if(!rd(K.MUNIS)) wr(K.MUNIS, MUNIS_SEED);
  if(!rd(K.DEST))  wr(K.DEST, DEST_SEED);
  if(!rd(K.ACC))   wr(K.ACC, ACC_SEED);
  if(!rd(K.ACT))   wr(K.ACT, ACT_SEED);
  if(!rd(K.ADV))   wr(K.ADV, ADV_SEED);
  if(!rd(K.ADMINS)) wr(K.ADMINS, buildAdmins());
  if(!rd(K.USERS)) wr(K.USERS, []);
  if(!rd(K.BOOK))  wr(K.BOOK, []);
  if(!rd(K.SETTINGS)) wr(K.SETTINGS, SETTINGS_SEED);
  wr(K.META, {schema:SCHEMA, initializedAt:now()});
}

const DB = {
  KEYS: K,
  munis:()=>rd(K.MUNIS,[]),
  muni:(id)=>DB.munis().find(m=>m.id===id)||null,
  updMuni:(id,patch)=>{const arr=DB.munis();const i=arr.findIndex(m=>m.id===id);if(i<0)return null;arr[i]={...arr[i],...patch};wr(K.MUNIS,arr);return arr[i]},
  dest:()=>rd(K.DEST,[]),
  destById:(id)=>DB.dest().find(d=>d.id===id)||null,
  destByMuni:(mid)=>DB.dest().filter(d=>d.municipalityId===mid),
  acc:()=>rd(K.ACC,[]),
  accById:(id)=>DB.acc().find(a=>a.id===id)||null,
  act:()=>rd(K.ACT,[]),
  actById:(id)=>DB.act().find(a=>a.id===id)||null,
  adv:()=>rd(K.ADV,[]),
  activeAdv:()=>{const t=new Date().toISOString().slice(0,10);return DB.adv().filter(a=>!a.expiresAt||a.expiresAt>=t)},
  users:()=>rd(K.USERS,[]),
  findUser:(email)=>{const e=String(email||'').toLowerCase().trim();return DB.users().find(u=>String(u.email).toLowerCase()===e)||null},
  addUser:(data)=>{const arr=DB.users();const r={id:uid('usr'),role:'tourist',createdAt:now(),...data};arr.push(r);wr(K.USERS,arr);return r},
  updUser:(id,patch)=>{const arr=DB.users();const i=arr.findIndex(u=>u.id===id);if(i<0)return null;arr[i]={...arr[i],...patch};wr(K.USERS,arr);return arr[i]},
  admins:()=>rd(K.ADMINS,[]),
  findAdmin:(email)=>{const e=String(email||'').toLowerCase().trim();return DB.admins().find(a=>String(a.email).toLowerCase()===e)||null},
  updAdmin:(id,patch)=>{const arr=DB.admins();const i=arr.findIndex(a=>a.id===id);if(i<0)return null;arr[i]={...arr[i],...patch};wr(K.ADMINS,arr);return arr[i]},
  book:()=>rd(K.BOOK,[]),
  bookByUser:(uid)=>DB.book().filter(b=>b.userId===uid),
  bookByMuni:(mid)=>DB.book().filter(b=>b.municipalityId===mid),
  addBook:(data)=>{const arr=DB.book();const ref='BK-'+Date.now().toString(36).toUpperCase().slice(-6);const r={id:uid('bk'),reference:ref,status:'pending',createdAt:now(),...data};arr.push(r);wr(K.BOOK,arr);return r},
  updBook:(id,patch)=>{const arr=DB.book();const i=arr.findIndex(b=>b.id===id);if(i<0)return null;arr[i]={...arr[i],...patch};wr(K.BOOK,arr);return arr[i]},
  addDest:(data)=>{const arr=DB.dest();const r={id:uid('dest'),status:'open',createdAt:now(),...data};arr.push(r);wr(K.DEST,arr);return r},
  updDest:(id,patch)=>{const arr=DB.dest();const i=arr.findIndex(d=>d.id===id);if(i<0)return null;arr[i]={...arr[i],...patch};wr(K.DEST,arr);return arr[i]},
  delDest:(id)=>{wr(K.DEST,DB.dest().filter(d=>d.id!==id))},
  addAcc:(data)=>{const arr=DB.acc();const r={id:uid('acc'),availability:'available',createdAt:now(),...data};arr.push(r);wr(K.ACC,arr);return r},
  updAcc:(id,patch)=>{const arr=DB.acc();const i=arr.findIndex(a=>a.id===id);if(i<0)return null;arr[i]={...arr[i],...patch};wr(K.ACC,arr);return arr[i]},
  delAcc:(id)=>{wr(K.ACC,DB.acc().filter(a=>a.id!==id))},
  addAct:(data)=>{const arr=DB.act();const r={id:uid('act'),availability:'available',createdAt:now(),...data};arr.push(r);wr(K.ACT,arr);return r},
  updAct:(id,patch)=>{const arr=DB.act();const i=arr.findIndex(a=>a.id===id);if(i<0)return null;arr[i]={...arr[i],...patch};wr(K.ACT,arr);return arr[i]},
  delAct:(id)=>{wr(K.ACT,DB.act().filter(a=>a.id!==id))},
  addAdv:(data)=>{const arr=DB.adv();const r={id:uid('adv'),publishedAt:now().slice(0,10),createdAt:now(),...data};arr.push(r);wr(K.ADV,arr);return r},
  delAdv:(id)=>{wr(K.ADV,DB.adv().filter(a=>a.id!==id))},
  settings:()=>rd(K.SETTINGS,SETTINGS_SEED),
  setSettings:(patch)=>{const s={...DB.settings(),...patch};wr(K.SETTINGS,s);return s},
  session:()=>rd(K.SESSION,null),
  setSession:(s)=>{wr(K.SESSION,s)},
  clearSession:()=>{try{localStorage.removeItem(K.SESSION)}catch(e){}},
  reset:()=>{Object.values(K).forEach(k=>localStorage.removeItem(k));seed();}
};

/* ==================== 2. UTILS ==================== */
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>Array.from(r.querySelectorAll(s));
const esc=(s)=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
const fmtDate=(v)=>{if(!v)return '—';const d=new Date(v);if(isNaN(d))return '—';return d.toLocaleDateString('en-PH',{year:'numeric',month:'short',day:'numeric'})};
const peso=(n)=>{const x=Number(n);if(!isFinite(x)||x<=0)return 'Free';return '₱'+x.toLocaleString('en-PH')};

function toast(msg,type='info',dur=2600){
  const z=$('#toastZone');if(!z)return;
  const el=document.createElement('div');
  el.className='toast '+(type||'');
  el.textContent=msg;z.appendChild(el);
  setTimeout(()=>{el.style.opacity='0';el.style.transition='opacity .3s';setTimeout(()=>el.remove(),320)},dur);
}

function compressImage(file,maxW=1200,maxH=900,quality=0.72){
  return new Promise((resolve,reject)=>{
    const reader=new FileReader();
    reader.onload=()=>{
      const img=new Image();
      img.onload=()=>{
        let {width:w,height:h}=img;
        const ratio=Math.min(maxW/w,maxH/h,1);
        w=Math.round(w*ratio);h=Math.round(h*ratio);
        const canvas=document.createElement('canvas');
        canvas.width=w;canvas.height=h;
        canvas.getContext('2d').drawImage(img,0,0,w,h);
        try{resolve(canvas.toDataURL('image/jpeg',quality))}
        catch(e){reject(e)}
      };
      img.onerror=reject;
      img.src=reader.result;
    };
    reader.onerror=reject;
    reader.readAsDataURL(file);
  });
}

function imageOrIcon(rec,kind,extraStyle=''){
  const icons={dest:'fa-location-dot',acc:'fa-hotel',act:'fa-person-hiking',mun:'fa-city'};
  if(rec&&rec.image){
    return `<img src="${esc(rec.image)}" alt="${esc(rec.name||'')}" loading="lazy" style="width:100%;height:100%;object-fit:cover;${extraStyle}">`;
  }
  return `<i class="fa-solid ${icons[kind]||'fa-image'}"></i>`;
}

function imagePickerHTML(idPrefix,currentImage,label='Image',wide=false){
  return `
    <div class="form-group">
      <label>${label}</label>
      <label class="img-uploader ${wide?'wide':''}" for="${idPrefix}Input">
        <div class="preview-thumb" id="${idPrefix}Preview">
          ${currentImage?`<img src="${esc(currentImage)}" alt="preview">`:'Click to upload an image'}
        </div>
        <div><i class="fa-solid fa-upload"></i> Choose image (JPG/PNG, will be compressed)</div>
        <input type="file" id="${idPrefix}Input" accept="image/*">
        ${currentImage?`<span class="clear-img" id="${idPrefix}Clear">Remove current image</span>`:''}
      </label>
    </div>`;
}

function wireImagePicker(idPrefix){
  let data=null;
  const input=$('#'+idPrefix+'Input');
  const preview=$('#'+idPrefix+'Preview');
  const clear=$('#'+idPrefix+'Clear');
  if(input){
    input.addEventListener('change',async e=>{
      const file=e.target.files&&e.target.files[0];
      if(!file)return;
      try{
        const url=await compressImage(file);
        data=url;
        preview.innerHTML=`<img src="${url}" alt="preview">`;
        toast('Image ready.','success',1200);
      }catch(err){toast('Could not read image.','danger')}
    });
  }
  if(clear){
    clear.addEventListener('click',e=>{
      e.preventDefault();e.stopPropagation();
      data='__REMOVE__';
      preview.innerHTML='Click to upload an image';
    });
  }
  return {getData:()=>data};
}

/* Apply site-wide settings (logo, hero, brand) */
function applySiteSettings(){
  const s=DB.settings();
  /* Navbar logo */
  const mark=$('#brandMark');
  if(mark){
    if(s.logo) mark.innerHTML=`<img src="${esc(s.logo)}" alt="Logo">`;
    else mark.innerHTML=`<i class="fa-solid fa-umbrella-beach"></i>`;
  }
  const footerMark=$('#footerBrandMark');
  if(footerMark){
    if(s.logo) footerMark.innerHTML=`<img src="${esc(s.logo)}" alt="Logo">`;
    else footerMark.innerHTML=`<i class="fa-solid fa-umbrella-beach"></i>`;
  }
  const brandName=$('#brandName');
  if(brandName){
    brandName.innerHTML=`${esc(s.brandName||'Sulu Tourism')}<small>${esc(s.brandSubtitle||'Pearl of the South')}</small>`;
  }
  const footerName=$('#footerBrandName');
  if(footerName) footerName.textContent=s.brandName||'Sulu Tourism';
}

/* ==================== 3. ANALYTICS ==================== */
function bookingIncome(b){
  if(!b||!b.itemId)return 0;
  const visitors=Number(b.visitors)||1;
  if(b.category==='Accommodation Reservation'){
    const a=DB.accById(b.itemId);
    if(!a)return 0;
    const nights=Number(b.nights)||1;
    return (Number(a.pricePerNight)||0)*nights*visitors;
  }
  if(b.category==='Tourism Activity'){
    const a=DB.actById(b.itemId);
    if(!a)return 0;
    return (Number(a.price)||0)*visitors;
  }
  return 0;
}

function monthlyIncome(bookings,monthsBack=6){
  const out={};
  const n=new Date();
  for(let i=monthsBack-1;i>=0;i--){
    const d=new Date(n.getFullYear(),n.getMonth()-i,1);
    const key=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0');
    out[key]={label:d.toLocaleDateString('en-PH',{month:'short',year:'numeric'}),income:0,count:0};
  }
  bookings.forEach(b=>{
    if(b.status!=='approved'&&b.status!=='completed')return;
    const ds=b.createdAt||b.preferredDate;
    if(!ds)return;
    const d=new Date(ds);if(isNaN(d))return;
    const key=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0');
    if(out[key]){out[key].income+=bookingIncome(b);out[key].count++}
  });
  return Object.values(out);
}

function totalIncome(bookings){
  return bookings.filter(b=>b.status==='approved'||b.status==='completed').reduce((s,b)=>s+bookingIncome(b),0);
}

function drawBarChart(canvas,series,options={}){
  if(!canvas||!canvas.getContext)return;
  const ctx=canvas.getContext('2d');
  const dpr=window.devicePixelRatio||1;
  const cssW=canvas.clientWidth||canvas.parentElement.clientWidth||300;
  const cssH=canvas.clientHeight||220;
  canvas.width=cssW*dpr;canvas.height=cssH*dpr;
  ctx.scale(dpr,dpr);ctx.clearRect(0,0,cssW,cssH);
  const pad={top:16,right:12,bottom:36,left:48};
  const pw=cssW-pad.left-pad.right,ph=cssH-pad.top-pad.bottom;
  const max=Math.max(1,...series.map(s=>s.value));
  ctx.strokeStyle='#eef2f6';ctx.lineWidth=1;
  for(let i=0;i<=4;i++){
    const y=pad.top+ph*(i/4);
    ctx.beginPath();ctx.moveTo(pad.left,y);ctx.lineTo(pad.left+pw,y);ctx.stroke();
    const val=Math.round(max*(4-i)/4);
    ctx.fillStyle='#94a3b8';ctx.font='10px Poppins,sans-serif';ctx.textAlign='right';
    ctx.fillText(options.prefix?options.prefix+val:val,pad.left-6,y+3);
  }
  const n=series.length;if(n===0)return;
  const slot=pw/n,barW=Math.min(slot*.6,48);
  series.forEach((s,i)=>{
    const x=pad.left+slot*i+(slot-barW)/2;
    const h=ph*(s.value/max),y=pad.top+ph-h;
    const g=ctx.createLinearGradient(0,y,0,y+h);
    g.addColorStop(0,'#3aa0d6');g.addColorStop(1,'#1b7fb8');
    ctx.fillStyle=g;
    if(typeof ctx.roundRect==='function'){ctx.beginPath();ctx.roundRect(x,y,barW,h,[6,6,0,0]);ctx.fill()}
    else ctx.fillRect(x,y,barW,h);
    ctx.fillStyle='#5b6b7c';ctx.font='10px Poppins,sans-serif';ctx.textAlign='center';
    ctx.fillText(s.label,x+barW/2,cssH-12);
  });
}

function popularDestinations(bookings,limit=5){
  const c={};
  bookings.forEach(b=>{if(b.category!=='Tourist Destination Visit'||!b.itemId)return;c[b.itemId]=(c[b.itemId]||0)+1});
  return Object.keys(c).map(id=>({id,dest:DB.destById(id),count:c[id]})).filter(x=>x.dest).sort((a,b)=>b.count-a.count).slice(0,limit);
}

/* ==================== 4. AUTH ==================== */
function currentSession(){return DB.session()}
function requireRole(role,redirect='#login'){
  const s=currentSession();
  if(!s||s.role!==role){toast('Please log in to continue.','danger');location.hash=redirect;return null}
  return s;
}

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

/* ==================== 8. NAVBAR ==================== */
function refreshNav(){
  applySiteSettings();
  const s=currentSession();
  const actions=$('#navActions');
  const mobile=$('#navMenu .mobile-actions');
  if(!actions)return;
  if(s&&s.role){
    const dashHref=s.role==='super_admin'?'#super':s.role==='municipality_admin'?'#admin':'#dashboard';
    actions.innerHTML=`<a href="${dashHref}" data-nav class="btn btn-ghost btn-sm"><i class="fa-solid fa-gauge"></i> Dashboard</a>
      <button class="btn btn-outline btn-sm" id="navLogout">Logout</button>`;
    if(mobile)mobile.innerHTML=`<a href="${dashHref}" data-nav class="btn btn-ghost btn-sm">Dashboard</a>
      <button class="btn btn-outline btn-sm" id="navLogoutM">Logout</button>`;
  }else{
    actions.innerHTML=`<a href="#login" data-nav class="btn btn-ghost btn-sm">Login</a>
      <a href="#register" data-nav class="btn btn-primary btn-sm">Register</a>`;
    if(mobile)mobile.innerHTML=`<a href="#login" data-nav class="btn btn-ghost btn-sm">Login</a>
      <a href="#register" data-nav class="btn btn-primary btn-sm">Register</a>`;
  }
  ['navLogout','navLogoutM'].forEach(id=>{
    const b=$('#'+id);
    if(b)b.addEventListener('click',doLogout);
  });
}

function doLogout(){
  DB.clearSession();
  toast('Logged out.','success');
  location.hash='#home';
  refreshNav();
}

/* ==================== 9. ROUTER ==================== */
function render(){
  const hash=location.hash||'#home';
  const [path,query]=hash.slice(1).split('?');
  const parts=path.split('/');
  const app=$('#app');
  let html='';
  try{
    if(parts[0]==='home'||!parts[0])html=viewHome();
    else if(parts[0]==='destinations')html=viewDestinations();
    else if(parts[0]==='destination')html=viewDestinationDetails(parts[1]);
    else if(parts[0]==='municipalities')html=viewMunicipalities();
    else if(parts[0]==='accommodations')html=viewAccommodations();
    else if(parts[0]==='activities')html=viewActivities();
    else if(parts[0]==='advisories')html=viewAdvisories();
    else if(parts[0]==='map')html=viewMap();
    else if(parts[0]==='booking')html=viewBooking();
    else if(parts[0]==='login')html=viewLogin();
    else if(parts[0]==='admin-login')html=viewAdminLogin();
    else if(parts[0]==='register')html=viewRegister();
    else if(parts[0]==='dashboard')html=viewTouristDashboard();
    else if(parts[0]==='profile')html=viewProfile();
    else if(parts[0]==='admin'){
      if(!parts[1]||parts[1]==='dashboard')html=viewAdminDashboard();
      else if(parts[1]==='bookings')html=viewAdminBookings();
      else if(parts[1]==='destinations')html=viewAdminDestinations();
      else if(parts[1]==='accommodations')html=viewAdminAccommodations();
      else if(parts[1]==='activities')html=viewAdminActivities();
      else if(parts[1]==='advisories')html=viewAdminAdvisories();
      else if(parts[1]==='map-management')html=viewAdminMapManagement();
      else if(parts[1]==='reports')html=viewAdminReports();
      else if(parts[1]==='profile')html=viewAdminProfile();
      else html=viewAdminDashboard();
    }
    else if(parts[0]==='super'){
      if(!parts[1])html=viewSuperDashboard();
      else if(parts[1]==='munis')html=viewSuperMunis();
      else if(parts[1]==='users')html=viewSuperUsers();
      else if(parts[1]==='admins')html=viewSuperAdmins();
      else if(parts[1]==='reports')html=viewSuperReports();
      else if(parts[1]==='settings')html=viewSuperSettings();
      else html=viewSuperDashboard();
    }
    else html=viewHome();
  }catch(e){
    console.error(e);
    html=`<section class="section"><div class="container"><div class="alert alert-danger"><strong>Error:</strong> ${esc(e.message)}</div></div></section>`;
  }
  app.innerHTML=html;
  window.scrollTo(0,0);
  refreshNav();
  bindPageEvents(path,query);
}

/* ==================== 10. EVENTS ==================== */
function bindPageEvents(path,query){
  const lo=$('#logoutBtn');if(lo)lo.addEventListener('click',e=>{e.preventDefault();doLogout()});

  if(path==='destinations'){
    const s=$('#destSearch'),mSel=$('#destMuni'),cSel=$('#destCat');
    if(!s)return;
    function renderList(){
      const q=(s.value||'').toLowerCase().trim();
      const m=mSel.value,cat=cSel.value;
      const all=DB.dest();
      const f=all.filter(d=>{
        if(m&&d.municipalityId!==m)return false;
        if(cat&&d.category!==cat)return false;
        if(q&&!(d.name+' '+(d.shortDescription||'')+' '+(d.description||'')).toLowerCase().includes(q))return false;
        return true;
      });
      $('#destCount').textContent=`Showing ${f.length} of ${all.length} destinations.`;
      $('#destGrid').innerHTML=f.length?f.map(cardDest).join(''):'<p style="color:var(--g600)">No destinations match your filters.</p>';
    }
    s.addEventListener('input',renderList);
    mSel.addEventListener('change',renderList);
    cSel.addEventListener('change',renderList);
    renderList();
  }

  if(path==='destination'){
    const id=location.hash.split('/')[1].split('?')[0];
    const d=DB.destById(id);
    if(d&&d.lat&&d.lng&&typeof L!=='undefined'){
      setTimeout(()=>{
        const el=$('#destMiniMap');if(!el)return;
        const map=L.map(el).setView([d.lat,d.lng],14);
        tileLayer().addTo(map);
        L.marker([d.lat,d.lng],{icon:pinIcon('dest')}).addTo(map).bindPopup(popupDest(d)).openPopup();
      },60);
    }
  }

  if(path==='municipalities'){
    const el=$('#muniMap');
    if(el&&typeof L!=='undefined'){
      setTimeout(()=>{
        const map=L.map(el).setView(SULU_CENTER,9);
        const tl=tileLayer();
        wireTileErrors(tl,$('#muniMapStatus'));
        tl.addTo(map);
        const markers={};
        DB.munis().forEach(m=>{
          const mk=L.marker([m.lat,m.lng],{icon:pinIcon('mun')}).addTo(map).bindPopup(popupMuni(m));
          markers[m.id]=mk;
        });
        $$('.muni-tile').forEach(t=>{
          t.addEventListener('click',e=>{
            e.preventDefault();
            const id=t.dataset.muni;
            Object.keys(markers).forEach(k=>markers[k].setIcon(pinIcon('mun',k===id)));
            const m=DB.muni(id);
            if(m){map.flyTo([m.lat,m.lng],12,{duration:.6});
              $('#muniInfo').classList.remove('hidden');
              $('#muniInfoName').textContent=m.name;
              $('#muniInfoDesc').textContent=m.description||'';
              $('#muniInfoBtn').href='#destinations?muni='+m.id;
            }
          });
        });
      },60);
    }
  }

  if(path==='accommodations'){
    const s=$('#accSearch'),mSel=$('#accMuni');
    if(!s)return;
    function renderList(){
      const q=(s.value||'').toLowerCase().trim();
      const m=mSel.value;
      const all=DB.acc();
      const f=all.filter(a=>{
        if(m&&a.municipalityId!==m)return false;
        if(q&&!(a.name+' '+(a.description||'')).toLowerCase().includes(q))return false;
        return true;
      });
      $('#accCount').textContent=`Showing ${f.length} of ${all.length} accommodations.`;
      $('#accGrid').innerHTML=f.length?f.map(cardAcc).join(''):'<p style="color:var(--g600)">No accommodations match.</p>';
    }
    s.addEventListener('input',renderList);mSel.addEventListener('change',renderList);renderList();
  }

  if(path==='activities'){
    const s=$('#actSearch'),mSel=$('#actMuni');
    if(!s)return;
    function renderList(){
      const q=(s.value||'').toLowerCase().trim();
      const m=mSel.value;
      const all=DB.act();
      const f=all.filter(a=>{
        if(m&&a.municipalityId!==m)return false;
        if(q&&!(a.name+' '+(a.description||'')).toLowerCase().includes(q))return false;
        return true;
      });
      $('#actCount').textContent=`Showing ${f.length} of ${all.length} activities.`;
      $('#actGrid').innerHTML=f.length?f.map(cardAct).join(''):'<p style="color:var(--g600)">No activities match.</p>';
    }
    s.addEventListener('input',renderList);mSel.addEventListener('change',renderList);renderList();
  }

  if(path==='map'){
    const el=$('#mainMap');
    if(el&&typeof L!=='undefined'){
      setTimeout(()=>{
        const map=L.map(el).setView(SULU_CENTER,9);
        const tl=tileLayer();
        wireTileErrors(tl,$('#mapStatus'));
        tl.addTo(map);
        const groups={dest:L.layerGroup().addTo(map),acc:L.layerGroup().addTo(map),act:L.layerGroup().addTo(map),mun:L.layerGroup().addTo(map)};
        function buildMarkers(muniFilter,catFilter){
          Object.values(groups).forEach(g=>g.clearLayers());
          DB.dest().forEach(d=>{
            if(!d.lat)return;
            if(muniFilter&&d.municipalityId!==muniFilter)return;
            if(catFilter&&d.category!==catFilter)return;
            L.marker([d.lat,d.lng],{icon:pinIcon('dest')}).bindPopup(popupDest(d)).addTo(groups.dest);
          });
          DB.acc().forEach(a=>{
            if(!a.lat)return;
            if(muniFilter&&a.municipalityId!==muniFilter)return;
            L.marker([a.lat,a.lng],{icon:pinIcon('acc')}).bindPopup(popupAcc(a)).addTo(groups.acc);
          });
          DB.act().forEach(a=>{
            if(!a.lat)return;
            if(muniFilter&&a.municipalityId!==muniFilter)return;
            L.marker([a.lat,a.lng],{icon:pinIcon('act')}).bindPopup(popupAct(a)).addTo(groups.act);
          });
          DB.munis().forEach(m=>{
            L.marker([m.lat,m.lng],{icon:pinIcon('mun',m.id===muniFilter)}).bindPopup(popupMuni(m)).addTo(groups.mun);
          });
          let total=0;Object.values(groups).forEach(g=>g.eachLayer(()=>total++));
          $('#mapCount').textContent=`Showing ${total} markers.`;
        }
        buildMarkers('','');
        $('#mapMuni').addEventListener('change',e=>buildMarkers(e.target.value,$('#mapCat').value));
        $('#mapCat').addEventListener('change',e=>buildMarkers($('#mapMuni').value,e.target.value));
        $('#mapReset').addEventListener('click',()=>{$('#mapMuni').value='';$('#mapCat').value='';buildMarkers('','')});
      },60);
    }
  }

  if(path==='booking'){
    const form=$('#bookForm');
    if(form){
      const mSel=$('#bkMuni'),catSel=$('#bkCat'),itemSel=$('#bkItem');
      function fillItems(){
        const mid=mSel.value;const cat=catSel.value;
        let items=[];
        if(cat==='Accommodation Reservation')items=DB.acc().filter(a=>a.municipalityId===mid);
        else if(cat==='Tourism Activity')items=DB.act().filter(a=>a.municipalityId===mid);
        else items=DB.destByMuni(mid);
        itemSel.innerHTML=items.length?items.map(i=>`<option value="${i.id}">${esc(i.name)}</option>`).join(''):'<option value="">No items</option>';
      }
      mSel.addEventListener('change',fillItems);
      catSel.addEventListener('change',fillItems);
      const params=new URLSearchParams(location.hash.split('?')[1]||'');
      const destId=params.get('destinationId'),accId=params.get('accommodationId'),actId=params.get('activityId');
      if(accId){catSel.value='Accommodation Reservation';const a=DB.accById(accId);if(a){mSel.value=a.municipalityId;fillItems();itemSel.value=accId}}
      else if(actId){catSel.value='Tourism Activity';const a=DB.actById(actId);if(a){mSel.value=a.municipalityId;fillItems();itemSel.value=actId}}
      else if(destId){catSel.value='Tourist Destination Visit';const d=DB.destById(destId);if(d){mSel.value=d.municipalityId;fillItems();itemSel.value=destId}}
      else fillItems();

      form.addEventListener('submit',e=>{
        e.preventDefault();
        const s=currentSession();
        if(!mSel.value||!itemSel.value){toast('Please select a municipality and item.','danger');return}
        const visitors=parseInt($('#bkVisitors').value)||1;
        const nights=parseInt($('#bkNights').value)||0;
        if(visitors<1){toast('Visitors must be at least 1.','danger');return}
        const booking={
          userId:s&&s.role==='tourist'?s.userId:null,
          fullName:$('#bkName').value.trim(),
          email:$('#bkEmail').value.trim(),
          contact:$('#bkPhone').value.trim(),
          category:catSel.value,
          municipalityId:mSel.value,
          itemId:itemSel.value,
          itemName:itemSel.options[itemSel.selectedIndex].text,
          preferredDate:$('#bkDate').value,
          visitors,nights,
          notes:$('#bkNotes').value.trim()
        };
        const b=DB.addBook(booking);
        toast('Booking submitted! Ref: '+b.reference,'success',4000);
        setTimeout(()=>{location.hash=s&&s.role==='tourist'?'#dashboard':'#home'},1400);
      });
    }
  }

  if(path==='login'){
    $$('.auth-tabs button').forEach(btn=>{
      btn.addEventListener('click',()=>{
        if(btn.dataset.tab==='admin'){location.hash='#admin-login';return}
        $$('.auth-tabs button').forEach(b=>b.classList.toggle('active',b===btn));
      });
    });
    const f=$('#loginForm');
    if(f)f.addEventListener('submit',e=>{
      e.preventDefault();
      const email=$('#loginEmail').value.trim().toLowerCase();
      const pass=$('#loginPass').value;
      const u=DB.findUser(email);
      if(!u||u.password!==pass){toast('Invalid email or password.','danger');return}
      DB.setSession({role:'tourist',userId:u.id,email:u.email,name:u.fullName,createdAt:now()});
      toast('Welcome back, '+u.fullName+'!','success');
      location.hash='#dashboard';refreshNav();
    });
  }

  if(path==='admin-login'){
    const f=$('#adminLoginForm');
    if(f)f.addEventListener('submit',e=>{
      e.preventDefault();
      const email=$('#adminEmail').value.trim().toLowerCase();
      const pass=$('#adminPass').value;
      const a=DB.findAdmin(email);
      if(!a||a.password!==pass||!a.active){toast('Invalid credentials or inactive account.','danger');return}
      DB.setSession({role:a.role,adminId:a.id,email:a.email,name:a.fullName,municipalityId:a.municipalityId,createdAt:now()});
      toast('Logged in as '+a.fullName,'success');
      location.hash=a.role==='super_admin'?'#super':'#admin';refreshNav();
    });
  }

  if(path==='register'){
    const f=$('#registerForm');
    if(f)f.addEventListener('submit',e=>{
      e.preventDefault();
      const name=$('#regName').value.trim();
      const email=$('#regEmail').value.trim().toLowerCase();
      const pass=$('#regPass').value;
      const phone=$('#regPhone').value.trim();
      const addr=$('#regAddr').value.trim();
      if(pass.length<6){toast('Password must be at least 6 characters.','danger');return}
      if(DB.findUser(email)){toast('Email already registered.','danger');return}
      const u=DB.addUser({fullName:name,email,password:pass,contact:phone,address:addr});
      DB.setSession({role:'tourist',userId:u.id,email:u.email,name:u.fullName,createdAt:now()});
      toast('Account created! Welcome, '+name+'!','success');
      location.hash='#dashboard';refreshNav();
    });
  }

  $$('[data-cancel]').forEach(b=>{
    b.addEventListener('click',()=>{
      if(!confirm('Cancel this booking?'))return;
      DB.updBook(b.dataset.cancel,{status:'cancelled'});
      toast('Booking cancelled.','success');render();
    });
  });

  if(path==='profile'){
    const f=$('#profileForm');
    if(f)f.addEventListener('submit',e=>{
      e.preventDefault();
      const s=currentSession();
      const patch={fullName:$('#pfName').value.trim(),email:$('#pfEmail').value.trim(),contact:$('#pfPhone').value.trim(),address:$('#pfAddr').value.trim()};
      const np=$('#pfPass').value;
      if(np){if(np.length<6){toast('Password too short.','danger');return}patch.password=np}
      DB.updUser(s.userId,patch);
      DB.setSession({...s,name:patch.fullName,email:patch.email});
      toast('Profile updated.','success');refreshNav();
    });
  }

  /* ADMIN DESTINATIONS — with EDIT */
  if(path==='admin/destinations'){
    const nb=$('#newDestBtn'),wrap=$('#destFormWrap'),cb=$('#cancelDestBtn'),sb=$('#saveDestBtn');
    let picker=null;
    function mountPicker(currentImage){
      $('#fdImgWrap').innerHTML=imagePickerHTML('fdImg',currentImage||'','Destination Image');
      picker=wireImagePicker('fdImg');
    }
    mountPicker('');
    function resetForm(){
      $('#fdId').value='';
      $('#fdName').value='';
      $('#fdShort').value='';
      $('#fdDesc').value='';
      $('#fdFac').value='';
      $('#fdRem').value='';
      const m=DB.muni(currentSession().municipalityId);
      $('#fdLat').value=m.lat;$('#fdLng').value=m.lng;
      $('#destFormTitle').textContent='New Destination';
      mountPicker('');
    }
    if(nb)nb.addEventListener('click',()=>{
      resetForm();
      wrap.classList.remove('hidden');
      wrap.scrollIntoView({behavior:'smooth',block:'start'});
    });
    if(cb)cb.addEventListener('click',()=>wrap.classList.add('hidden'));
    if(sb)sb.addEventListener('click',()=>{
      const s=currentSession();
      const id=$('#fdId').value;
      const name=$('#fdName').value.trim();
      if(!name){toast('Name required.','danger');return}
      const data=picker?picker.getData():null;
      const facilities=$('#fdFac').value.split('\n').map(x=>x.trim()).filter(Boolean);
      const rec={
        municipalityId:s.municipalityId,name,
        category:$('#fdCat').value,
        shortDescription:$('#fdShort').value.trim(),
        description:$('#fdDesc').value.trim(),
        facilities,
        travelReminders:$('#fdRem').value.trim(),
        lat:parseFloat($('#fdLat').value)||null,
        lng:parseFloat($('#fdLng').value)||null,
        coordsApprox:false
      };
      if(id){
        if(data&&data==='__REMOVE__')rec.image=null;
        else if(data)rec.image=data;
        DB.updDest(id,rec);
        toast('Destination updated.','success');
      } else {
        if(data&&data!=='__REMOVE__')rec.image=data;
        DB.addDest(rec);
        toast('Destination added.','success');
      }
      render();
    });
    $$('[data-edit-dest]').forEach(b=>b.addEventListener('click',()=>{
      const d=DB.destById(b.dataset.editDest);
      if(!d)return;
      $('#fdId').value=d.id;
      $('#fdName').value=d.name||'';
      $('#fdCat').value=d.category||'Beach';
      $('#fdShort').value=d.shortDescription||'';
      $('#fdDesc').value=d.description||'';
      $('#fdFac').value=(d.facilities||[]).join('\n');
      $('#fdRem').value=d.travelReminders||'';
      $('#fdLat').value=d.lat||'';
      $('#fdLng').value=d.lng||'';
      $('#destFormTitle').textContent='Edit Destination';
      mountPicker(d.image||'');
      wrap.classList.remove('hidden');
      wrap.scrollIntoView({behavior:'smooth',block:'start'});
    }));
    $$('[data-del-dest]').forEach(b=>b.addEventListener('click',()=>{
      if(!confirm('Delete this destination?'))return;
      DB.delDest(b.dataset.delDest);toast('Deleted.','success');render();
    }));
  }

  /* ADMIN ACCOMMODATIONS — with EDIT */
  if(path==='admin/accommodations'){
    const nb=$('#newAccBtn'),wrap=$('#accFormWrap'),cb=$('#cancelAccBtn'),sb=$('#saveAccBtn');
    let picker=null;
    function mountPicker(currentImage){
      $('#faAccImgWrap').innerHTML=imagePickerHTML('faAccImg',currentImage||'','Accommodation Image');
      picker=wireImagePicker('faAccImg');
    }
    mountPicker('');
    function resetForm(){
      $('#faAccId').value='';
      $('#faAccName').value='';
      $('#faAccAddr').value='';
      $('#faAccDesc').value='';
      $('#faAccPrice').value='1000';
      $('#faAccContact').value='';
      const m=DB.muni(currentSession().municipalityId);
      $('#faAccLat').value=m.lat;$('#faAccLng').value=m.lng;
      $('#accFormTitle').textContent='New Accommodation';
      mountPicker('');
    }
    if(nb)nb.addEventListener('click',()=>{
      resetForm();
      wrap.classList.remove('hidden');
      wrap.scrollIntoView({behavior:'smooth',block:'start'});
    });
    if(cb)cb.addEventListener('click',()=>wrap.classList.add('hidden'));
    if(sb)sb.addEventListener('click',()=>{
      const s=currentSession();
      const id=$('#faAccId').value;
      const name=$('#faAccName').value.trim();
      if(!name){toast('Name required.','danger');return}
      const data=picker?picker.getData():null;
      const rec={
        municipalityId:s.municipalityId,name,
        address:$('#faAccAddr').value.trim(),
        description:$('#faAccDesc').value.trim(),
        pricePerNight:Number($('#faAccPrice').value)||0,
        contact:$('#faAccContact').value.trim(),
        lat:parseFloat($('#faAccLat').value)||null,
        lng:parseFloat($('#faAccLng').value)||null
      };
      if(id){
        if(data&&data==='__REMOVE__')rec.image=null;
        else if(data)rec.image=data;
        DB.updAcc(id,rec);
        toast('Accommodation updated.','success');
      } else {
        if(data&&data!=='__REMOVE__')rec.image=data;
        DB.addAcc({...rec,roomTypes:['Standard'],facilities:[]});
        toast('Accommodation added.','success');
      }
      render();
    });
    $$('[data-edit-acc]').forEach(b=>b.addEventListener('click',()=>{
      const a=DB.accById(b.dataset.editAcc);
      if(!a)return;
      $('#faAccId').value=a.id;
      $('#faAccName').value=a.name||'';
      $('#faAccAddr').value=a.address||'';
      $('#faAccDesc').value=a.description||'';
      $('#faAccPrice').value=a.pricePerNight||0;
      $('#faAccContact').value=a.contact||'';
      $('#faAccLat').value=a.lat||'';
      $('#faAccLng').value=a.lng||'';
      $('#accFormTitle').textContent='Edit Accommodation';
      mountPicker(a.image||'');
      wrap.classList.remove('hidden');
      wrap.scrollIntoView({behavior:'smooth',block:'start'});
    }));
    $$('[data-del-acc]').forEach(b=>b.addEventListener('click',()=>{
      if(!confirm('Delete?'))return;
      DB.delAcc(b.dataset.delAcc);toast('Deleted.','success');render();
    }));
  }

  /* ADMIN ACTIVITIES — with EDIT */
  if(path==='admin/activities'){
    const nb=$('#newActBtn'),wrap=$('#actFormWrap'),cb=$('#cancelActBtn'),sb=$('#saveActBtn');
    let picker=null;
    function mountPicker(currentImage){
      $('#faActImgWrap').innerHTML=imagePickerHTML('faActImg',currentImage||'','Activity Image');
      picker=wireImagePicker('faActImg');
    }
    mountPicker('');
    function resetForm(){
      $('#faActId').value='';
      $('#faActName').value='';
      $('#faActDesc').value='';
      $('#faActPrice').value='500';
      const m=DB.muni(currentSession().municipalityId);
      $('#faActLat').value=m.lat;$('#faActLng').value=m.lng;
      $('#actFormTitle').textContent='New Activity';
      mountPicker('');
    }
    if(nb)nb.addEventListener('click',()=>{
      resetForm();
      wrap.classList.remove('hidden');
      wrap.scrollIntoView({behavior:'smooth',block:'start'});
    });
    if(cb)cb.addEventListener('click',()=>wrap.classList.add('hidden'));
    if(sb)sb.addEventListener('click',()=>{
      const s=currentSession();
      const id=$('#faActId').value;
      const name=$('#faActName').value.trim();
      if(!name){toast('Name required.','danger');return}
      const data=picker?picker.getData():null;
      const rec={
        municipalityId:s.municipalityId,name,
        description:$('#faActDesc').value.trim(),
        price:Number($('#faActPrice').value)||0,
        lat:parseFloat($('#faActLat').value)||null,
        lng:parseFloat($('#faActLng').value)||null
      };
      if(id){
        if(data&&data==='__REMOVE__')rec.image=null;
        else if(data)rec.image=data;
        DB.updAct(id,rec);
        toast('Activity updated.','success');
      } else {
        if(data&&data!=='__REMOVE__')rec.image=data;
        DB.addAct(rec);
        toast('Activity added.','success');
      }
      render();
    });
    $$('[data-edit-act]').forEach(b=>b.addEventListener('click',()=>{
      const a=DB.actById(b.dataset.editAct);
      if(!a)return;
      $('#faActId').value=a.id;
      $('#faActName').value=a.name||'';
      $('#faActDesc').value=a.description||'';
      $('#faActPrice').value=a.price||0;
      $('#faActLat').value=a.lat||'';
      $('#faActLng').value=a.lng||'';
      $('#actFormTitle').textContent='Edit Activity';
      mountPicker(a.image||'');
      wrap.classList.remove('hidden');
      wrap.scrollIntoView({behavior:'smooth',block:'start'});
    }));
    $$('[data-del-act]').forEach(b=>b.addEventListener('click',()=>{
      if(!confirm('Delete?'))return;
      DB.delAct(b.dataset.delAct);toast('Deleted.','success');render();
    }));
  }

  $$('[data-book-action]').forEach(b=>{
    b.addEventListener('click',()=>{
      DB.updBook(b.dataset.id,{status:b.dataset.bookAction});
      toast('Booking '+b.dataset.bookAction+'.','success');render();
    });
  });

  if(path==='admin/advisories'){
    const nb=$('#newAdvBtn'),wrap=$('#advFormWrap'),cb=$('#cancelAdvBtn'),sb=$('#saveAdvBtn');
    if(nb)nb.addEventListener('click',()=>wrap.classList.toggle('hidden'));
    if(cb)cb.addEventListener('click',()=>wrap.classList.add('hidden'));
    if(sb)sb.addEventListener('click',()=>{
      const s=currentSession();
      const title=$('#faTitle').value.trim(),desc=$('#faDesc').value.trim();
      if(!title||!desc){toast('Title and description required.','danger');return}
      DB.addAdv({
        title,description:desc,municipalityId:s.municipalityId,
        category:$('#faCat').value,priority:$('#faPri').value,
        recommendations:$('#faRec').value.split('\n').map(x=>x.trim()).filter(Boolean),
        expiresAt:$('#faExp').value,
        issuedBy:(DB.muni(s.municipalityId)||{}).name+' Admin'
      });
      toast('Advisory published.','success');render();
    });
    $$('[data-del-adv]').forEach(b=>b.addEventListener('click',()=>{
      if(!confirm('Delete?'))return;
      DB.delAdv(b.dataset.delAdv);toast('Deleted.','success');render();
    }));
  }

  if(path==='admin/map-management'){
    const el=$('#adminMap');
    if(el&&typeof L!=='undefined'){
      setTimeout(()=>{
        const s=currentSession();
        const m=DB.muni(s.municipalityId);
        const map=L.map(el).setView([m.lat,m.lng],11);
        const tl=tileLayer();
        wireTileErrors(tl,$('#adminMapStatus'));
        tl.addTo(map);
        const markers={};
        DB.destByMuni(m.id).forEach(d=>{
          if(!d.lat||!d.lng)return;
          markers[d.id]=L.marker([d.lat,d.lng],{icon:pinIcon('dest')}).addTo(map).bindPopup(popupDest(d));
        });
        window._adminMap=map;window._adminMarkers=markers;
      },60);
    }
    $$('[data-save-coords]').forEach(b=>b.addEventListener('click',()=>{
      const id=b.dataset.saveCoords;
      const lat=parseFloat(document.querySelector(`[data-lat="${id}"]`).value);
      const lng=parseFloat(document.querySelector(`[data-lng="${id}"]`).value);
      const approx=document.querySelector(`[data-approx="${id}"]`).checked;
      if(!isFinite(lat)||!isFinite(lng)){toast('Enter valid coordinates.','danger');return}
      DB.updDest(id,{lat,lng,coordsApprox:approx});
      toast('Coordinates saved.','success');
      if(window._adminMarkers&&window._adminMarkers[id])window._adminMarkers[id].setLatLng([lat,lng]);
    }));
  }

  if(path==='admin/reports'||path==='super/reports'){
    const pr=$('#printReportBtn');
    if(pr)pr.addEventListener('click',()=>window.print());
    setTimeout(()=>{
      const inc=$('#incomeChart'),bk=$('#bookingsChart');
      const s2=currentSession();
      let books=[];
      if(s2&&s2.role==='municipality_admin')books=DB.bookByMuni(s2.municipalityId);
      else books=DB.book();
      const monthly=monthlyIncome(books,6);
      if(inc)drawBarChart(inc,monthly.map(m=>({label:m.label,value:m.income})),{prefix:'₱'});
      if(bk)drawBarChart(bk,monthly.map(m=>({label:m.label,value:m.count})));
    },80);
  }

  if(path==='admin/profile'){
    const f=$('#adminProfileForm');
    if(f)f.addEventListener('submit',e=>{
      e.preventDefault();
      const s2=currentSession();
      const me=DB.admins().find(a=>a.id===s2.adminId);
      if(!me)return;
      const email=$('#apEmail').value.trim().toLowerCase();
      const other=DB.findAdmin(email);
      if(other&&other.id!==me.id){toast('Email already used.','danger');return}
      const patch={fullName:$('#apName').value.trim(),email};
      const np=$('#apPass').value;
      if(np){if(np.length<6){toast('Password too short.','danger');return}patch.password=np}
      DB.updAdmin(me.id,patch);
      DB.setSession({...s2,name:patch.fullName,email:patch.email});
      toast('Profile updated.','success');refreshNav();
    });
  }

  /* SUPER ADMIN: municipal image edit */
  if(path==='super/munis'){
    const wrap=$('#muniEditWrap'),cb=$('#cancelMuniBtn'),sb=$('#saveMuniBtn');
    let picker=null;
    function mountPicker(img){
      $('#meImgWrap').innerHTML=imagePickerHTML('meImg',img||'','Municipality Image',true);
      picker=wireImagePicker('meImg');
    }
    mountPicker('');
    $$('[data-edit-muni]').forEach(b=>b.addEventListener('click',()=>{
      const m=DB.muni(b.dataset.editMuni);
      if(!m)return;
      $('#meMuniId').value=m.id;
      $('#meName').value=m.name||'';
      $('#meCat').value=m.category||'';
      $('#meDesc').value=m.description||'';
      $('#muniEditTitle').textContent='Edit Municipality: '+m.name;
      mountPicker(m.image||'');
      wrap.classList.remove('hidden');
      wrap.scrollIntoView({behavior:'smooth',block:'start'});
    }));
    if(cb)cb.addEventListener('click',()=>wrap.classList.add('hidden'));
    if(sb)sb.addEventListener('click',()=>{
      const id=$('#meMuniId').value;
      if(!id){toast('No municipality selected.','danger');return}
      const data=picker?picker.getData():null;
      const patch={name:$('#meName').value.trim(),category:$('#meCat').value.trim(),description:$('#meDesc').value.trim()};
      if(data&&data==='__REMOVE__')patch.image=null;
      else if(data)patch.image=data;
      DB.updMuni(id,patch);
      toast('Municipality updated.','success');
      render();
    });
  }

  /* SUPER ADMIN: site settings */
  if(path==='super/settings'){
    const st=DB.settings();
    let logoPicker=null,heroPicker=null;
    $('#ssLogoWrap').innerHTML=imagePickerHTML('ssLogo',st.logo||'','Logo (square recommended)',false);
    logoPicker=wireImagePicker('ssLogo');
    $('#ssHeroWrap').innerHTML=imagePickerHTML('ssHero',st.heroImage||'','Hero Image (landscape recommended, e.g. 1920×1080)',true);
    heroPicker=wireImagePicker('ssHero');
    const sb=$('#saveSettingsBtn');
    if(sb)sb.addEventListener('click',()=>{
      const patch={brandName:$('#ssBrandName').value.trim()||'Sulu Tourism',brandSubtitle:$('#ssBrandSubtitle').value.trim()||'Pearl of the South'};
      const l=logoPicker.getData();const h=heroPicker.getData();
      if(l==='__REMOVE__')patch.logo=null;else if(l)patch.logo=l;
      if(h==='__REMOVE__')patch.heroImage=null;else if(h)patch.heroImage=h;
      DB.setSettings(patch);
      toast('Settings saved.','success');
      applySiteSettings();
    });
    const rb=$('#resetSettingsBtn');
    if(rb)rb.addEventListener('click',()=>{
      if(!confirm('Reset logo and hero image to default?'))return;
      DB.setSettings({logo:null,heroImage:null});
      toast('Reset.','success');render();
    });
  }

  $$('[data-toggle-admin]').forEach(b=>b.addEventListener('click',()=>{
    const id=b.dataset.toggleAdmin;
    const a=DB.admins().find(x=>x.id===id);
    if(!a)return;
    if(a.role==='super_admin'){toast('Super admin cannot be deactivated.','danger');return}
    DB.updAdmin(id,{active:!a.active});
    toast('Admin '+(a.active?'deactivated':'activated')+'.','success');render();
  }));

  const rb=$('#resetBtn');
  if(rb)rb.addEventListener('click',()=>{
    if(!confirm('Reset ALL demonstration data? This cannot be undone.'))return;
    DB.reset();DB.clearSession();toast('Data reset. Please log in again.','success');
    setTimeout(()=>{location.hash='#home';refreshNav()},800);
  });
}

/* ==================== 11. BOOT ==================== */
function initNavbar(){
  const toggle=$('#navToggle'),menu=$('#navMenu');
  if(toggle&&menu){
    toggle.addEventListener('click',()=>{
      const open=menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded',open?'true':'false');
    });
    menu.addEventListener('click',e=>{
      if(e.target.closest('a'))menu.classList.remove('open');
    });
  }
}

function boot(){
  seed();
  document.getElementById('yr').textContent=new Date().getFullYear();
  initNavbar();
  window.addEventListener('hashchange',render);
  render();
}

if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);
else boot();

})();

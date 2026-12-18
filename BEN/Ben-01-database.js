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

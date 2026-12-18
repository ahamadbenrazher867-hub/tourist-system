'use strict';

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

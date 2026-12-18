'use strict';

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

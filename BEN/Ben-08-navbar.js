'use strict';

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

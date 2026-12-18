'use strict';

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
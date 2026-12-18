'use strict';

/* ==================== 4. AUTH ==================== */
function currentSession(){return DB.session()}
function requireRole(role,redirect='#login'){
  const s=currentSession();
  if(!s||s.role!==role){toast('Please log in to continue.','danger');location.hash=redirect;return null}
  return s;
}

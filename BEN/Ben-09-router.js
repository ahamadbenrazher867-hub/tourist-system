'use strict';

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

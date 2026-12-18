'use strict';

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

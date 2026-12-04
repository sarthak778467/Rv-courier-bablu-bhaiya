/* ================= admin pages ================= */

// professional SVG icon set (stroke inherits currentColor)
var ICONS = {
  home:'<svg class="si" viewBox="0 0 24 24"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h5v-6h4v6h5V9.5"/></svg>',
  users:'<svg class="si" viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5 6.5-5s5.7 1.5 6.5 5"/><circle cx="17.5" cy="9.5" r="2.5"/><path d="M16.5 14.5c2.5.3 4.3 1.8 5 4.5"/></svg>',
  client:'<svg class="si" viewBox="0 0 24 24"><circle cx="12" cy="7.5" r="3.5"/><path d="M4.5 20.5c1-4 4-6 7.5-6s6.5 2 7.5 6"/></svg>',
  branch:'<svg class="si" viewBox="0 0 24 24"><path d="M3 21V8l6-4 6 4v13"/><path d="M15 21V12h6v9"/><path d="M8.5 11h1M8.5 15h1M8.5 19h1"/></svg>',
  truck:'<svg class="si" viewBox="0 0 24 24"><path d="M1 6h13v11H1z"/><path d="M14 9h4l4 4v4h-8V9z"/><circle cx="5.5" cy="19" r="2.2"/><circle cx="18.5" cy="19" r="2.2"/></svg>',
  box:'<svg class="si" viewBox="0 0 24 24"><path d="M12 2 21 7v10l-9 5-9-5V7l9-5z"/><path d="M3.5 7.5 12 12l8.5-4.5"/><path d="M12 12v9.5"/></svg>',
  doc:'<svg class="si" viewBox="0 0 24 24"><path d="M6 2h8l5 5v15H6V2z"/><path d="M14 2v5h5"/><path d="M9 12h6M9 16h6"/></svg>',
  van:'<svg class="si" viewBox="0 0 24 24"><path d="M2 6h12v10H2z"/><path d="M14 9h5l3 4v3h-3V9"/><circle cx="6" cy="18" r="2.2"/><circle cx="17" cy="18" r="2.2"/></svg>',
  chart:'<svg class="si" viewBox="0 0 24 24"><path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/></svg>',
  print:'<svg class="si" viewBox="0 0 24 24"><path d="M7 8V3h10v5"/><path d="M5 8h14v7h-3v6H8v-6H5V8z"/><path d="M8 3h8M17 15h3"/></svg>',
  eye:'<svg class="si" viewBox="0 0 24 24"><path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  plus:'<svg class="si" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
  search:'<svg class="si" viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg>',
  edit:'<svg class="si" viewBox="0 0 24 24"><path d="M4 20h4L19.5 8.5a2.1 2.1 0 0 0-3-3L5 17l-1 4z"/><path d="M13.5 6.5l3 3"/></svg>',
  trash:'<svg class="si" viewBox="0 0 24 24"><path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="M6 7l1 14h10l1-14"/><path d="M10 11v6M14 11v6"/></svg>',
  close:'<svg class="si" viewBox="0 0 24 24"><path d="M5 5l14 14M19 5 5 19"/></svg>',
  menu:'<svg class="si" viewBox="0 0 24 24"><path d="M3 6h18M3 12h18M3 18h18"/></svg>',
  chev:'<svg class="si ch" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>',
  check:'<svg class="si" viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 6.5"/></svg>'
};

var MENU = [
  {label:'Workspace', icon:ICONS.home, link:'/dashboard'},
  {label:'Users & Permissions', icon:ICONS.users, link:'/team'},
  {label:'Client', icon:ICONS.client, link:'/client'},
  {label:'Branch', icon:ICONS.branch, link:'/branch'},
  {label:'Vendor', icon:ICONS.truck, link:'/vander'},
  {label:'Booking Master', icon:ICONS.box, link:'/shipment', sub:[
    ['Booking','/shipment/add'],['Booking Import','/shipment/import'],
    ['Booking Report','/shipment/shipment'],['Booking Update','/shipment/update']]},
  {label:'Manifest Master', icon:ICONS.doc, link:'/manifests', sub:[
    ['Manifest to Forwarder','/manifests/manifest-to-forworder'],
    ['Manifest to Branch','/manifests/manifest-to-branch'],
    ['Manifest DRS','/manifests/manifest-to-drs']]},
  {label:'Delivery Master', icon:ICONS.van, link:'/delivery', sub:[
    ['Delivery','/delivery/add'],['Delivery Import','/delivery/delivery-import'],
    ['Delivery Report','/delivery/delivery-report'],['Delivery Update','/delivery/delivery-update']]},
  {label:'Report', icon:ICONS.chart, link:'/report', sub:[
    ['Pickup Report','/report/picup-report'],['MIS Report','/report/mis-report'],
    ['Status Report','/report/status-report']]},
  {label:'Print', icon:ICONS.print, link:'/report', sub:[
    ['Receipt Report Print','/report/pickup-report-print'],
    ['MIS Report Print','/report/mis-report-print'],
    ['DRS Print','/report/drs-report']]},
  {label:'Views', icon:ICONS.eye, link:'/report/deliveries'}
];

function adminRoutesAll(){
  var r = [];
  MENU.forEach(function(m){
    r.push(m.link);
    (m.sub||[]).forEach(function(s){ r.push(s[1]); });
  });
  return r;
}

function pageAdmin(path){
  var user = authUser() || {};
  var menuHtml = MENU.map(function(m){
    if(m.sub){
      var isOpen = path.indexOf(m.link)===0;
      var subs = m.sub.map(function(s){
        return '<a href="'+s[1]+'" onclick="nav(\''+s[1]+'\');return false;" class="'+(path===s[1]?'active':'')+'">'+s[0]+'</a>';
      }).join('');
      return '<div class="side-group">'+
        '<a class="side-item" href="'+m.link+'" onclick="toggleSub(this,\''+m.link+'\');return false;">'+m.icon+'<span class="sl">'+m.label+'</span><span class="sarrow">'+ICONS.chev+'</span></a>'+
        '<div class="side-sub'+(isOpen?' open':'')+'">'+subs+'</div></div>';
    }
    return '<a class="side-item'+(path===m.link?' active':'')+'" href="'+m.link+'" onclick="nav(\''+m.link+'\');return false;">'+m.icon+'<span class="sl">'+m.label+'</span></a>';
  }).join('');

  var title = adminTitle(path);
  app.innerHTML =
  '<div class="admin">'+
  '<aside class="sidebar" id="sideBar">'+
    '<div class="side-brand">'+logoSvg()+' <span>RV Courier</span></div>'+
    '<nav class="side-menu">'+menuHtml+'</nav>'+
    '<div class="side-foot">'+
      '<button class="btn" onclick="doLogout()">Logout</button>'+
    '</div>'+
  '</aside>'+
  '<div>'+
    '<div class="topbar">'+
      '<button class="menu-toggle" onclick="document.getElementById(\'sideBar\').classList.toggle(\'open\')">'+ICONS.menu+'</button>'+
      '<h1>'+title+'</h1>'+
      '<div class="who">Signed in as <b>'+esc(user.username||'admin')+'</b></div>'+
      '<button class="btn sm logout" onclick="nav(\'/profile\')">Profile</button>'+
      '<button class="btn sm logout" onclick="doLogout()">Logout</button>'+
    '</div>'+
    '<div class="content fade" id="adminBody"></div>'+
  '</div></div>';
  // route dispatch handled by caller
}
function toggleSub(el, link){ nav(link); }
function adminTitle(path){
  var t = '';
  MENU.forEach(function(m){
    if(path===m.link) t=m.label;
    (m.sub||[]).forEach(function(s){ if(path===s[1]) t=m.label+' · '+s[0]; });
  });
  return t || 'Dashboard';
}
function A(){ return document.getElementById('adminBody'); }

function doLogout(){
  var key = authKey();
  if(key) api('POST','logout',{data:key}, function(){});
  clearAuth(); toast('Logged out.'); routeTo('/login');
}

// ---------- dashboard ----------
function pageDashboard(){
  var body = A();
  body.innerHTML = '<div class="stat-grid" id="dbStats">'+
    statCard(ICONS.box,'#eef3fa','…','Bookings')+
    statCard(ICONS.van,'#e8f8ef','…','Deliveries')+
    statCard(ICONS.doc,'#eef3fa','…','Manifests')+
    statCard(ICONS.truck,'#fdf1ea','…','Vendors')+
  '</div><div class="panel"><h2>Booking trend — last 7 days</h2><div id="dbTrend" class="chart-box" style="height:280px"></div></div>'+
  '<div class="panel"><h2>Delivery status mix</h2><div id="dbMix" class="legend-row"></div></div>'+
  '<div class="panel"><h2>Quick actions</h2><div class="toolbar">'+
    '<button class="btn sm" onclick="nav(\'/shipment/add\')">+ New Booking</button>'+
    '<button class="btn sm" onclick="nav(\'/delivery/add\')">+ New Delivery</button>'+
    '<button class="btn sm" onclick="nav(\'/manifests/manifest-to-forworder\')">Manifest to Forwarder</button>'+
    '<button class="btn sm" onclick="nav(\'/report/picup-report\')">Pickup Report</button>'+
  '</div></div>';
  // stats fetched from same-origin /rv-stats
  fetchStats();
}
function statCard(ic, bg, num, lab){
  return '<div class="stat-card"><div class="ic" style="background:'+bg+';color:#33517a">'+ic+'</div><div class="num">'+num+'</div><div class="lab">'+lab+'</div></div>';
}
function fetchStats(){
  var origin = location.origin;
  var url = origin + '/rv-stats';
  fetch(url).then(function(r){ return r.json(); }).then(function(s){
    var g = document.getElementById('dbStats');
    if(g && s){
      g.innerHTML =
        statCard(ICONS.box,'#eef3fa', s.bookings, 'Bookings')+
        statCard(ICONS.van,'#e8f8ef', s.deliveries, 'Deliveries')+
        statCard(ICONS.doc,'#eef3fa', s.manifests, 'Manifests')+
        statCard(ICONS.truck,'#fdf1ea', s.vendors, 'Vendors');
      // count-up animation on the live numbers
      g.querySelectorAll('.num').forEach(function(el){ countUp(el, el.textContent, 1100); });
    }
    var t = document.getElementById('dbTrend');
    if(t && s && s.trend){
      var max = 1; s.trend.forEach(function(d){ if(d.count>max) max=d.count; });
      t.innerHTML = s.trend.map(function(d, i){
        var h = Math.round(d.count/max*220);
        return '<div class="bar" style="height:'+Math.max(h,3)+'px;animation-delay:'+(i*0.07)+'s"><em>'+(d.count||'')+'</em><span>'+d.label+'</span></div>';
      }).join('');
    }
    var m = document.getElementById('dbMix');
    if(m && s && s.statusCounts){
      var colors = {Delivered:'#1e8e5a', in_transit:'#0d6efd', Pending:'#c98a00'};
      var rows = Object.keys(s.statusCounts).map(function(k){
        return '<span><span class="dot" style="background:'+(colors[k]||'#5a6b7d')+'"></span>'+esc(k)+': <b>'+s.statusCounts[k]+'</b></span>';
      }).join('');
      m.innerHTML = rows || '<span>No delivery data yet.</span>';
    }
  }).catch(function(){ /* stats optional */ });
}

// ---------- generic table panel ----------
function panelTbl(title, cols, rowsHtml, count, toolbar){
  return '<div class="panel"><h2>'+title+'</h2>'+
  (toolbar||'')+
  '<div class="tbl-wrap"><table class="dt"><thead><tr>'+cols.map(function(c){return '<th>'+c+'</th>';}).join('')+'<th style="width:110px">Actions</th></tr></thead>'+
  '<tbody>'+(rowsHtml || '<tr><td colspan="'+(cols.length+1)+'"><div class="empty">No records found.</div></td></tr>')+'</tbody></table></div>'+
  (count!=null ? '<div class="table-count">'+count+' record(s)</div>' : '')+
  '</div>';
}
function actBtns(id, onEdit, onDel, delPath){
  return '<button class="btn sm" onclick="'+onEdit+'('+id+')">Edit</button> '+
  (onDel ? '<button class="btn sm danger" onclick="'+onDel+'('+id+',\''+delPath+'\')">Delete</button>' : '');
}

// ---------- team / users ----------
function pageTeam(){
  var body = A();
  body.innerHTML = '<div class="toolbar" style="display:flex;gap:10px;margin-bottom:14px">'+
    '<button class="btn sm" onclick="memberForm()">+ Add Team Member</button></div><div id="teamTbl"></div>';
  refreshTeam();
}
function refreshTeam(){
  api('GET','team?type=main', null, function(res){
    var rows = (Array.isArray(res)?res:[]).map(function(u){
      return '<tr><td>'+esc(u.id)+'</td><td><b>'+esc(u.username)+'</b></td><td>'+esc(u.email||'—')+'</td>'+
      '<td>'+(u.type==3?'<span class="badge b-ok">Admin</span>':u.type==2?'<span class="badge b-info">Sub-user</span>':u.type==4?'<span class="badge b-warn">Branch</span>':'<span class="badge b-mut">'+esc(u.type)+'</span>')+'</td>'+
      '<td>'+actBtns(u.id,'memberEditForm',null)+'</td></tr>';
    }).join('');
    document.getElementById('teamTbl').innerHTML = panelTbl('Team members / users',
      ['ID','Username','Email','Type'], rows, (Array.isArray(res)?res.length:0));
  });
}
function memberForm(edit, data){
  var d = data || {userName:'',password:'',firstName:'',lastName:'',email:'',mobileNo:'',address:'',country:'India',state:'',city:'',role:1};
  var isEdit = !!edit;
  openModal('<div class="modal-head"><h3>'+(isEdit?'Edit team member':'Add team member')+'</h3><button class="modal-close" onclick="closeModal()">'+ICONS.close+'</button></div>'+
  '<div class="modal-body"><div class="fgrid">'+
    '<div><label>Username *</label><input id="mU" value="'+esc(d.userName)+'"></div>'+
    '<div><label>Password *</label><input id="mP" value="'+esc(d.password||'')+'"></div>'+
    '<div><label>First name</label><input id="mF" value="'+esc(d.firstName)+'"></div>'+
    '<div><label>Last name</label><input id="mL" value="'+esc(d.lastName)+'"></div>'+
    '<div><label>Email</label><input id="mE" value="'+esc(d.email)+'"></div>'+
    '<div><label>Mobile</label><input id="mM" value="'+esc(d.mobileNo)+'"></div>'+
    '<div><label>Country</label><input id="mC" value="'+esc(d.country)+'"></div>'+
    '<div><label>State</label><input id="mS" value="'+esc(d.state)+'"></div>'+
    '<div><label>City</label><input id="mCity" value="'+esc(d.city)+'"></div>'+
    '<div><label>Role (1=staff, 2=manager)</label><input id="mR" value="'+esc(d.role||1)+'"></div>'+
    '<div class="full"><label>Address</label><textarea id="mA" rows="2">'+esc(d.address)+'</textarea></div>'+
  '</div><div class="modal-actions">'+
    '<button class="btn gray" onclick="closeModal()">Cancel</button>'+
    '<button class="btn" onclick="memberSave('+(isEdit?edit:'null')+')">'+(isEdit?'Update':'Create')+'</button>'+
  '</div></div>');
}
function memberSave(id){
  var data = {userName:v('mU'),password:v('mP'),firstName:v('mF'),lastName:v('mL'),email:v('mE'),
    mobileNo:v('mM'),address:v('mA'),country:v('mC'),state:v('mS'),city:v('mCity'),role:v('mR')||1,profile_image:''};
  if(!data.userName || !data.password){ toast('Username and password are required.', true); return; }
  if(id){
    data.address2=''; data.pincode='';
    api('POST','updateMember',{data:{id:id,data:data}}, function(res){
      if(res.status==1){ toast(res.message); closeModal(); refreshTeam(); } else toast(res.message||'Update failed', true);
    });
  } else {
    api('POST','saveMember',{data:data}, function(res){
      if(res.status==200){ toast(res.message); closeModal(); refreshTeam(); } else toast(res.message||'Save failed', true);
    });
  }
}
function memberEditForm(id){
  api('POST','getMemberbyid',{data:id}, function(res){
    if(res.status==1 && res.data && res.data.length){ memberForm(id, res.data[0]); }
    else toast('Could not load member.', true);
  });
}

// ---------- clients ----------
function pageClients(){
  A().innerHTML = '<div class="toolbar" style="display:flex;gap:10px;margin-bottom:14px">'+
    '<button class="btn sm" onclick="clientForm()">+ Add Client</button></div><div id="clTbl"></div>';
  refreshClients();
}
function refreshClients(){
  api('GET','client?type=client', null, function(res){
    var list = Array.isArray(res)?res:[];
    var rows = list.map(function(c){
      return '<tr><td>'+esc(c.id)+'</td><td><b>'+esc(c.client_name)+'</b></td><td>'+esc(c.city||'—')+'</td><td>'+esc(c.mobile_no||'—')+'</td>'+
      '<td>'+esc(c.email||'—')+'</td><td>'+actBtns(c.id,'clientEditForm','genericDel','client?type=client')+'</td></tr>';
    }).join('');
    document.getElementById('clTbl').innerHTML = panelTbl('Clients', ['ID','Client','City','Mobile','Email'], rows, list.length);
  });
}
var CLIENT_FIELDS = ['client_name','client_description','client_address','client_address2','mobile_no','city','pincode','gst_no','email','bank_name','account_name','ifsc_code','account_number','bank_city','bank_state','bank_country','bank_pincode','bank_email','country','state','alias_name','branch_name','billing_company_name','billing_company_address'];
function clientForm(edit, data){
  var d = data || {};
  var isEdit=!!edit;
  function f(id,lab,val){ return '<div><label>'+lab+'</label><input id="'+id+'" value="'+esc(val||'')+'"></div>'; }
  openModal('<div class="modal-head"><h3>'+(isEdit?'Edit client':'Add client')+'</h3><button class="modal-close" onclick="closeModal()">'+ICONS.close+'</button></div>'+
  '<div class="modal-body"><div class="fgrid">'+
    f('cl_name','Client name *',d.client_name)+
    f('cl_desc','Description',d.client_description)+
    f('cl_addr','Address *',d.client_address)+
    f('cl_addr2','Address 2',d.client_address2)+
    f('cl_mob','Mobile *',d.mobile_no)+
    f('cl_city','City *',d.city)+
    f('cl_pin','Pincode *',d.pincode)+
    f('cl_gst','GST no',d.gst_no)+
    f('cl_email','Email *',d.email)+
    f('cl_country','Country',d.country)+
    f('cl_state','State',d.state)+
    '<div class="full"><label style="margin-top:18px;font-weight:700;color:var(--navy)">Bank details</label></div>'+
    f('cl_bank','Bank name *',d.bank_name)+
    f('cl_accname','Account name *',d.account_name)+
    f('cl_accno','Account number',d.account_number)+
    f('cl_ifsc','IFSC *',d.ifsc_code)+
  '</div><div class="modal-actions">'+
    '<button class="btn gray" onclick="closeModal()">Cancel</button>'+
    '<button class="btn" onclick="clientSave('+(isEdit?edit:'null')+')">'+(isEdit?'Update':'Create')+'</button>'+
  '</div></div>');
}
function clientSave(id){
  var data = {client_name:v('cl_name'),client_description:v('cl_desc'),client_address:v('cl_addr'),
    client_address2:v('cl_addr2'),mobile_no:v('cl_mob'),city:v('cl_city'),pincode:v('cl_pin'),
    gst_no:v('cl_gst'),email:v('cl_email'),bank_name:v('cl_bank'),account_name:v('cl_accname'),
    ifsc_code:v('cl_ifsc'),account_number:v('cl_accno'),country:v('cl_country'),state:v('cl_state'),
    alias_name:d(d,'alias_name'),branch_name:d(d,'branch_name'),billing_company_name:'',billing_company_address:''};
  var req = ['client_name','client_address','mobile_no','city','pincode','email','bank_name','account_name','ifsc_code'];
  for(var i=0;i<req.length;i++){ if(!data[req[i]]){ toast('Field "'+req[i].replace(/_/g,' ')+'" is required.', true); return; } }
  if(id){
    api('POST','editClient',{data:{id:id,data:data}}, function(res){
      if(res.status==1){ toast(res.message); closeModal(); refreshClients(); } else toast(res.message||'Update failed',true);
    });
  } else {
    api('POST','client?type=client',{data:data}, function(res){
      if(res && res.data && res.data.insertId){ toast('Client created'); closeModal(); refreshClients(); }
      else toast(res.message||'Save failed',true);
    });
  }
}
var _cd=null;
function d(o,k){ return o && o[k] ? o[k] : ''; }
function clientEditForm(id){
  api('POST','editData',{data:id}, function(res){
    if(res.status==1 && res.data && res.data.length){
      var rec = res.data[0]; _cd = rec;
      clientForm(id, rec);
    } else toast('Could not load client.', true);
  });
}
function genericDel(id, path){
  if(!confirm('Delete this record? This cannot be undone.')) return;
  api('DELETE', path + '&filter='+encodeURIComponent(JSON.stringify({id:id})), null, function(res){
    if(res.message && res.message.indexOf('deleted')>-1){ toast('Deleted.'); routeTo(location.pathname); render(); }
    else toast(res.message||'Delete failed.', true);
  });
}

// ---------- vendors ----------
function pageVendors(){
  A().innerHTML = '<div class="toolbar" style="display:flex;gap:10px;margin-bottom:14px">'+
    '<button class="btn sm" onclick="vendorForm()">+ Add Vendor</button></div><div id="vdTbl"></div>';
  refreshVendors();
}
function refreshVendors(){
  api('GET','vander?type=vander', null, function(res){
    var list = Array.isArray(res)?res:[];
    var rows = list.map(function(c){
      return '<tr><td>'+esc(c.id)+'</td><td><b>'+esc(c.vandor_name)+'</b></td><td>'+esc(c.city||'—')+'</td><td>'+esc(c.mobile_no||'—')+'</td>'+
      '<td>'+esc(c.email||'—')+'</td><td>'+esc(c.contact_person||'—')+'</td>'+
      '<td>'+actBtns(c.id,'vendorEditForm','genericDel','vander?type=vander')+'</td></tr>';
    }).join('');
    document.getElementById('vdTbl').innerHTML = panelTbl('Vendors / forwarders', ['ID','Vendor','City','Mobile','Email','Contact person'], rows, list.length);
  });
}
function vendorForm(edit, data){
  var d = data||{};
  var isEdit=!!edit;
  function f(id,lab,val){ return '<div><label>'+lab+'</label><input id="'+id+'" value="'+esc(val||'')+'"></div>'; }
  openModal('<div class="modal-head"><h3>'+(isEdit?'Edit vendor':'Add vendor')+'</h3><button class="modal-close" onclick="closeModal()">'+ICONS.close+'</button></div>'+
  '<div class="modal-body"><div class="fgrid">'+
    f('vd_name','Vendor name *',d.vandor_name)+
    f('vd_desc','Description',d.vander_description)+
    f('vd_addr','Address *',d.vander_address)+
    f('vd_addr2','Address 2',d.vander_address2)+
    f('vd_mob','Mobile *',d.mobile_no)+
    f('vd_city','City *',d.city)+
    f('vd_pin','Pincode *',d.pincode)+
    f('vd_gst','GST no',d.gst_no)+
    f('vd_email','Email *',d.email)+
    f('vd_cp','Contact person *',d.contact_person)+
    f('vd_country','Country',d.country)+
    f('vd_state','State',d.state)+
  '</div><div class="modal-actions">'+
    '<button class="btn gray" onclick="closeModal()">Cancel</button>'+
    '<button class="btn" onclick="vendorSave('+(isEdit?edit:'null')+')">'+(isEdit?'Update':'Create')+'</button>'+
  '</div></div>');
}
function vendorSave(id){
  var data = {vandor_name:v('vd_name'),vander_description:v('vd_desc'),vander_address:v('vd_addr'),
    vander_address2:v('vd_addr2'),mobile_no:v('vd_mob'),city:v('vd_city'),pincode:v('vd_pin'),
    gst_no:v('vd_gst'),email:v('vd_email'),contact_person:v('vd_cp'),country:v('vd_country'),state:v('vd_state'),
    account_number:'',account_name:'',ifsc_code:'',bank_name:''};
  var req = ['vandor_name','vander_address','mobile_no','city','pincode','email','contact_person'];
  for(var i=0;i<req.length;i++){ if(!data[req[i]]){ toast('Field "'+req[i].replace(/_/g,' ')+'" is required.', true); return; } }
  if(id){
    api('POST','updateVendorData',{data:{id:id,data:data}}, function(res){
      if(res.status==1){ toast(res.message); closeModal(); refreshVendors(); } else toast(res.message||'Update failed',true);
    });
  } else {
    api('POST','vander?type=vander',{data:data}, function(res){
      if(res && res.data && res.data.insertId){ toast('Vendor created'); closeModal(); refreshVendors(); }
      else toast(res.message||'Save failed',true);
    });
  }
}
function vendorEditForm(id){
  api('POST','editDataVendor',{data:id}, function(res){
    if(res.status==1 && res.data && res.data.length) vendorForm(id, res.data[0]);
    else toast('Could not load vendor.', true);
  });
}

// ---------- branches ----------
function pageBranches(){
  A().innerHTML = '<div class="toolbar" style="display:flex;gap:10px;margin-bottom:14px">'+
    '<button class="btn sm" onclick="branchForm()">+ Add Branch</button></div><div id="brTbl"></div>';
  refreshBranches();
}
function refreshBranches(){
  api('GET','branch?type=branch', null, function(res){
    var list = Array.isArray(res)?res:[];
    var rows = list.map(function(c){
      return '<tr><td>'+esc(c.id)+'</td><td><b>'+esc(c.branch_name)+'</b></td><td>'+esc(c.city||'—')+'</td>'+
      '<td>'+esc(c.mobile_no||'—')+'</td><td>'+esc(c.contact_person||'—')+'</td>'+
      '<td>'+actBtns(c.id,'branchEditForm',null)+'</td></tr>';
    }).join('');
    document.getElementById('brTbl').innerHTML = panelTbl('Branches', ['ID','Branch','City','Mobile','Contact person'], rows, list.length);
  });
}
function branchForm(edit, data){
  var d = data||{};
  var isEdit=!!edit;
  function f(id,lab,val){ return '<div><label>'+lab+'</label><input id="'+id+'" value="'+esc(val||'')+'"></div>'; }
  openModal('<div class="modal-head"><h3>'+(isEdit?'Edit branch':'Add branch')+'</h3><button class="modal-close" onclick="closeModal()">'+ICONS.close+'</button></div>'+
  '<div class="modal-body"><div class="fgrid">'+
    f('br_user','Branch login username *',d.user_name||d.username)+
    f('br_pass','Branch login password *',d.password)+
    f('br_name','Branch name *',d.branch_name)+
    f('br_desc','Description',d.branch_description)+
    f('br_addr','Address *',d.branch_address)+
    f('br_addr2','Address 2',d.branch_address2)+
    f('br_mob','Mobile *',d.mobile_no)+
    f('br_city','City *',d.city)+
    f('br_pin','Pincode *',d.pincode)+
    f('br_email','Email',d.email)+
    f('br_gst','GST no',d.gst_no)+
    f('br_cp','Contact person',d.contact_person)+
    f('br_country','Country',d.country)+
    f('br_state','State',d.state)+
  '</div><div class="modal-actions">'+
    '<button class="btn gray" onclick="closeModal()">Cancel</button>'+
    '<button class="btn" onclick="branchSave('+(isEdit?edit:'null')+')">'+(isEdit?'Update':'Create')+'</button>'+
  '</div></div>');
}
function branchSave(id){
  var data = {user_name:v('br_user'),password:v('br_pass'),branch_name:v('br_name'),branch_description:v('br_desc'),
    branch_address:v('br_addr'),branch_address2:v('br_addr2'),mobile_no:v('br_mob'),city:v('br_city'),
    pincode:v('br_pin'),email:v('br_email'),gst_no:v('br_gst'),contact_person:v('br_cp'),
    country:v('br_country'),state:v('br_state'),
    bank_name:'',account_name:'',ifsc_code:'',account_number:'',bank_city:'',bank_state:'',bank_country:'',bank_pincode:'',bank_email:'',branch:''};
  var req = ['user_name','password','branch_name','branch_address','mobile_no','city','pincode'];
  for(var i=0;i<req.length;i++){ if(!data[req[i]]){ toast('Field "'+req[i].replace(/_/g,' ')+'" is required.', true); return; } }
  if(id){
    api('POST','updateBranchData',{data:{id:id,data:data}}, function(res){
      if(res.status==1){ toast(res.message); closeModal(); refreshBranches(); } else toast(res.message||'Update failed',true);
    });
  } else {
    api('POST','saveBranchData',{data:data}, function(res){
      if(res.status==1){ toast(res.message); closeModal(); refreshBranches(); } else toast(res.message||'Save failed',true);
    });
  }
}
function branchEditForm(id){
  api('POST','editDataBranch',{data:id}, function(res){
    if(res.status==1 && res.data && res.data.length) branchForm(id, res.data[0]);
    else toast('Could not load branch.', true);
  });
}

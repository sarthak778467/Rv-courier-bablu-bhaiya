/* ================= admin: delivery, reports, profile ================= */

// ---------- delivery master ----------
var DEL_FIELDS = [['tracking_number','Tracking number *'],['origin','Origin'],['destination','Destination'],['consignee_name','Consignee name'],
  ['shipper','Shipper'],['forwarding_no','Forwarding no'],['forwarding_by','Forwarded by'],['booked_on','Booked on'],
  ['delivery_date','Delivery date'],['delivery_time','Delivery time (HH:MM)'],['received_by','Received by'],['relation','Relation'],
  ['mobile_number','Mobile number'],['landline_number','Landline'],['remark','Remark']];
var DEL_STATUS = ['Pending','In Transit','Delivered','Cancelled','Returned','Lost','Damaged'];

function pageDelivery(sub){
  if(sub==='/delivery/add'){ pageDeliveryAdd(); return; }
  if(sub==='/delivery/delivery-import'){ pageDeliveryImport(); return; }
  if(sub==='/delivery/delivery-update'){ pageDeliveryUpdate(); return; }
  pageDeliveryReport(); // report + views
}
function pageDeliveryReport(){
  A().innerHTML = '<div class="toolbar" style="display:flex;gap:10px;margin-bottom:14px;flex-wrap:wrap">'+
    '<input id="dvSearch" class="grow" placeholder="Search tracking / consignee / status…">'+
    '<button class="btn sm" onclick="nav(\'/delivery/add\')">+ New Delivery</button>'+
    '<button class="btn sm gray" onclick="exportDeliveryCsv()">Export CSV</button></div><div id="dvTbl"></div>';
  document.getElementById('dvSearch').addEventListener('input', drawDeliveries);
  api('GET','getDeliveryData', null, function(res){
    _delRows = (res.data||[]);
    drawDeliveries();
  });
}
var _delRows=[];
function drawDeliveries(){
  var q=(document.getElementById('dvSearch').value||'').toLowerCase();
  var list=_delRows.filter(function(d){ return !q || [d.tracking_number,d.consignee_name,d.status,d.destination].some(function(f){return String(f||'').toLowerCase().indexOf(q)>-1;}); });
  var rows = list.map(function(d){
    return '<tr><td><b>'+esc(d.tracking_number||'—')+'</b></td><td>'+esc(d.consignee_name||'—')+'</td><td>'+esc(d.destination||'—')+'</td>'+
    '<td>'+fmtDate(d.delivery_date)+'</td><td>'+esc(d.received_by||'—')+'</td><td>'+statusBadge(d.status)+'</td>'+
    '<td>'+actBtns(d.id,'deliveryEditForm','deliveryDel')+'</td></tr>';
  }).join('');
  document.getElementById('dvTbl').innerHTML = panelTbl('Delivery records', ['Tracking','Consignee','Destination','Delivery date','Received by','Status'], rows, list.length);
}
function deliveryForm(edit, data){
  var d = data||{};
  var isEdit=!!edit;
  var f = DEL_FIELDS.map(function(c){
    var val = d[c[0]]!=null?d[c[0]]:'';
    if((c[0]==='delivery_date'||c[0]==='booked_on')&&val) val=String(val).slice(0,10);
    if(c[0]==='delivery_time'&&val) val=String(val).slice(0,5);
    var type = (c[0]==='delivery_date'||c[0]==='booked_on')?'date':(c[0]==='delivery_time'?'time':'text');
    return '<div><label>'+c[1]+'</label><input id="dl_'+c[0]+'" type="'+type+'" value="'+esc(val)+'"></div>';
  }).join('');
  openModal('<div class="modal-head"><h3>'+(isEdit?'Edit delivery':'New delivery')+'</h3><button class="modal-close" onclick="closeModal()">'+ICONS.close+'</button></div>'+
  '<div class="modal-body"><div class="fgrid">'+f+
  '<div><label>Status</label><select id="dl_status">'+
  DEL_STATUS.map(function(s){ return '<option'+(String(d.status)===s?' selected':'')+'>'+s+'</option>'; }).join('')+'</select></div>'+
  '</div><div class="modal-actions">'+
  '<button class="btn gray" onclick="closeModal()">Cancel</button>'+
  '<button class="btn" onclick="deliverySave('+(isEdit?edit:'null')+')">'+(isEdit?'Update':'Save')+'</button>'+
  '</div></div>');
}
function deliverySave(id){
  var data = {}; DEL_FIELDS.forEach(function(c){ data[c[0]] = v('dl_'+c[0]); });
  data.status = document.getElementById('dl_status').value;
  if(!data.tracking_number){ toast('Tracking number is required.', true); return; }
  var cb = function(res){
    if(res.status==1){ toast(res.message); closeModal(); pageDeliveryReport(); }
    else toast(res.message||'Save failed', true);
  };
  if(id) api('POST','updateDeliverydata',{data:{nId:id,form:data}}, cb);
  else api('POST','saveDeliverydata',{data:data}, cb);
}
function deliveryEditForm(id){
  api('POST','getDeliveryDataDetails',{data:id}, function(res){
    if(res.status==1 && res.data && res.data.length) deliveryForm(id, res.data[0]);
    else toast('Could not load delivery.', true);
  });
}
function deliveryDel(id){
  if(!confirm('Delete this delivery record?')) return;
  api('POST','deleteDelivery',{data:id}, function(res){
    if(res.status==1){ toast('Deleted.'); pageDeliveryReport(); } else toast(res.message||'Delete failed.', true);
  });
}
function pageDeliveryAdd(){
  A().innerHTML = '<div class="panel"><h2>New delivery</h2>'+
  '<p style="color:var(--mut);font-size:13.5px;margin-bottom:6px">Record a delivery against an existing tracking number. You can pick a tracking number from current bookings below.</p>'+
  '<div id="addDeliveryHere"></div></div>';
  deliveryForm(null, {status:'Delivered'});
  var modal = document.getElementById('modalBox');
  document.getElementById('addDeliveryHere').innerHTML = modal.innerHTML; modal.innerHTML='';
  closeModal();
  // populate tracking suggestions
  api('GET','shipment?type=shipment', null, function(res){
    var sel = document.getElementById('dl_tracking_number');
    if(sel){ sel.setAttribute('list','trkList');
      var dl = document.createElement('datalist'); dl.id='trkList';
      dl.innerHTML = (Array.isArray(res)?res:[]).map(function(s){ return '<option value="'+esc(s.awb_no)+'">'; }).join('');
      sel.parentNode.appendChild(dl);
    }
  });
}
function pageDeliveryImport(){
  A().innerHTML = '<div class="panel"><h2>Delivery import (CSV)</h2>'+
  '<p style="color:var(--mut);font-size:13.5px;margin-bottom:10px">Upload a CSV to bulk-create delivery records. Expected columns (in order): tracking_number, status, delivery_date (YYYY-MM-DD), delivery_time (HH:MM:SS), received_by, relation, mobile_number, remark.</p>'+
  '<div class="toolbar" style="display:flex;gap:10px;flex-wrap:wrap">'+
    '<input type="file" id="csvFile" accept=".csv" style="flex:1 1 220px">'+
    '<button class="btn" onclick="importDeliveryCsv()">Upload &amp; Import</button>'+
  '</div><div class="form-err" id="csvErr"></div>'+
  '<div class="panel" style="margin-top:16px"><h2>Sample CSV</h2><pre style="font-size:12.5px;background:#f6f8fb;padding:12px;border-radius:8px;overflow-x:auto">tracking_number,status,delivery_date,delivery_time,received_by,relation,mobile_number,remark\n2100102,Delivered,2026-11-28,14:30:00,John Doe,Brother,9876543210,Left at reception</pre></div></div>';
}
function importDeliveryCsv(){
  var f = document.getElementById('csvFile').files[0];
  var err = document.getElementById('csvErr');
  err.className='form-err';
  if(!f){ err.textContent='Please choose a CSV file first.'; err.className='form-err show'; return; }
  var fd = new FormData();
  fd.append('filename', f);
  fd.append('type','delivery');
  fd.append('extance','csv');
  var xhr = new XMLHttpRequest();
  xhr.open('POST', API + 'importDeliveryFile');
  xhr.setRequestHeader('Authorization', authKey());
  xhr.onload = function(){
    var res={}; try{ res=JSON.parse(xhr.responseText);}catch(e){}
    if(res.status==200){ toast(res.message||'Delivery file imported!'); }
    else { err.textContent = res.message || 'Import failed.'; err.className='form-err show'; }
  };
  xhr.onerror = function(){ err.textContent='Upload failed — network error.'; err.className='form-err show'; };
  xhr.send(fd);
}
function pageDeliveryUpdate(){
  A().innerHTML = '<div class="panel"><h2>Delivery update</h2>'+
  '<p style="color:var(--mut);font-size:13.5px;margin-bottom:10px">Pick a delivery record to update its POD details or status.</p>'+
  '<div class="toolbar"><input id="duSearch" class="grow" placeholder="Search tracking / consignee…"></div><div id="duTbl"></div></div>';
  document.getElementById('duSearch').addEventListener('input', drawDelUpdate);
  api('GET','getDeliveryData', null, function(res){
    _delRows = (res.data||[]); drawDelUpdate();
  });
}
function drawDelUpdate(){
  var q=(document.getElementById('duSearch').value||'').toLowerCase();
  var list=_delRows.filter(function(d){ return !q || [d.tracking_number,d.consignee_name].some(function(f){return String(f||'').toLowerCase().indexOf(q)>-1;}); });
  var rows = list.map(function(d){
    return '<tr><td><b>'+esc(d.tracking_number)+'</b></td><td>'+esc(d.consignee_name||'—')+'</td><td>'+statusBadge(d.status)+'</td>'+
    '<td><button class="btn sm" onclick="deliveryEditForm('+d.id+')">Edit</button></td></tr>';
  }).join('');
  document.getElementById('duTbl').innerHTML = panelTbl('Pick a delivery to update', ['Tracking','Consignee','Status'], rows, list.length);
}
function exportDeliveryCsv(){
  if(!_delRows.length){ toast('Nothing to export.', true); return; }
  var head=['tracking_number','consignee_name','destination','delivery_date','received_by','status'];
  var csv=[head.join(',')].concat(_delRows.map(function(d){
    return head.map(function(h){ return '"'+String(d[h]||'').replace(/"/g,'""')+'"'; }).join(',');
  })).join('\n');
  var a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));
  a.download='deliveries.csv'; a.click();
  toast('CSV exported.');
}

// ---------- reports ----------
function pageReport(sub){
  if(sub==='/report/mis-report'||sub==='/report/mis-report-print'){ pageReportGrid('MIS Report','getFilterMISdata'); return; }
  if(sub==='/report/status-report'){ pageStatusReport(); return; }
  if(sub==='/report/pickup-report-print'){ pagePickupPrint(); return; }
  if(sub==='/report/drs-report'){ pageDrsPrint(); return; }
  if(sub==='/report/deliveries'){ pageDeliveryReport(); return; }
  pageReportGrid('Pickup Report','getFilterPicupdata'); // default + picup-report
}
function pageReportGrid(title, endpoint){
  A().innerHTML = '<div class="panel"><h2>'+title+'</h2>'+
  '<div class="toolbar" style="flex-wrap:wrap">'+
    '<label style="margin:0">From</label><input type="date" id="rpStart" style="width:auto">'+
    '<label style="margin:0">To</label><input type="date" id="rpEnd" style="width:auto">'+
    '<label style="margin:0">Client</label><input id="rpClient" placeholder="Client name" style="width:auto;flex:0 1 160px">'+
    '<button class="btn sm" onclick="runReport(\''+endpoint+'\')">Run</button>'+
    '<button class="btn sm gray" onclick="exportReportCsv(\''+endpoint+'\')">Export CSV</button>'+
    '<button class="btn sm gray" onclick="printReport(\''+endpoint+'\')">Print</button>'+
  '</div><div id="rpTbl"><div class="empty">Set filters and press Run.</div></div></div>';
}
function reportFilters(){
  var f={};
  if(v('rpStart')&&v('rpEnd')){ f.start=v('rpStart'); f.end=v('rpEnd'); }
  if(v('rpClient')) f.client=v('rpClient');
  return f;
}
var RP_COLS = ['forwarding_number','client_name','client_pincode','tracking_number','destination','destination_pincode','consignee_name','consignee_address','consignee_mobile_number','booking_date','weight','final_chargeable_wt','billing_service'];
var RP_LABELS = ['Fwd no','Client','Client PIN','Tracking','Destination','Dest PIN','Consignor','Address','Mobile','Booking date','Weight','Chargeable wt','Service'];
function runReport(endpoint){
  api('POST',endpoint,{data:reportFilters()}, function(res){
    var list=(res.data||[]);
    var rows = list.map(function(r){
      return '<tr>'+RP_COLS.map(function(c){ return '<td>'+esc(r[c]!=null?r[c]:'—')+'</td>'; }).join('')+'</tr>';
    }).join('');
    document.getElementById('rpTbl').innerHTML = panelTbl('&nbsp;', RP_LABELS, rows, list.length);
    _lastReport = list;
  });
}
var _lastReport=[];
function exportReportCsv(endpoint){
  if(!_lastReport.length){ runReport(endpoint); setTimeout(function(){ exportReportCsv(endpoint); }, 800); return; }
  var csv=[RP_COLS.join(',')].concat(_lastReport.map(function(r){
    return RP_COLS.map(function(c){ return '"'+String(r[c]||'').replace(/"/g,'""')+'"'; }).join(',');
  })).join('\n');
  var a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));
  a.download='report.csv'; a.click();
  toast('CSV exported.');
}
function printReport(endpoint){
  if(!_lastReport.length){ runReport(endpoint); setTimeout(function(){ printReport(endpoint); }, 800); return; }
  var w=window.open('','_blank');
  if(!w){ toast('Popup blocked — allow popups to print.', true); return; }
  var rows=_lastReport.map(function(r){ return '<tr>'+RP_COLS.map(function(c){ return '<td>'+esc(r[c]!=null?r[c]:'')+'</td>'; }).join('')+'</tr>'; }).join('');
  w.document.write('<html><head><title>Report</title><style>body{font-family:Arial;padding:20px;font-size:12px}table{width:100%;border-collapse:collapse}td,th{border:1px solid #999;padding:5px}</style></head><body>'+
  '<h2>RV Courier &amp; Logistics — Report</h2><table><tr>'+RP_LABELS.map(function(l){return '<th>'+l+'</th>';}).join('')+'</tr>'+rows+'</table><script>print()<\/script></body></html>');
  w.document.close();
}
function pageStatusReport(){
  A().innerHTML = '<div class="panel"><h2>Status Report</h2>'+
  '<div class="toolbar" style="flex-wrap:wrap">'+
    '<label style="margin:0">From</label><input type="date" id="rpStart" style="width:auto">'+
    '<label style="margin:0">To</label><input type="date" id="rpEnd" style="width:auto">'+
    '<button class="btn sm" onclick="runStatusReport()">Run</button>'+
    '<button class="btn sm gray" onclick="exportStatusCsv()">Export CSV</button>'+
  '</div><div id="rpTbl"><div class="empty">Set delivery-date filters and press Run.</div></div></div>';
}
function runStatusReport(){
  api('POST','getFilterStatusdata',{data:reportFilters()}, function(res){
    var list=(res.data||[]);
    var cols=['client','tracking_number','consignor_name','booking_date','destination','consignee_mobile_number','delivery_date','status'];
    var labs=['Client','Tracking','Consignor','Booking date','Destination','Mobile','Delivery date','Status'];
    var rows=list.map(function(r){ return '<tr>'+cols.map(function(c){ return '<td>'+esc(r[c]!=null?r[c]:'—')+'</td>'; }).join('')+'</tr>'; }).join('');
    document.getElementById('rpTbl').innerHTML=panelTbl('&nbsp;',labs,rows,list.length);
    _lastStatus=list;
  });
}
var _lastStatus=[];
function exportStatusCsv(){
  if(!_lastStatus.length){ toast('Run the report first.', true); return; }
  var cols=['client','tracking_number','consignor_name','booking_date','destination','consignee_mobile_number','delivery_date','status'];
  var csv=[cols.join(',')].concat(_lastStatus.map(function(r){ return cols.map(function(c){ return '"'+String(r[c]||'').replace(/"/g,'""')+'"'; }).join(','); })).join('\n');
  var a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'})); a.download='status-report.csv'; a.click();
}
function pagePickupPrint(){
  pageReportGrid('Receipt Report (printable)','getFilterPicupdata');
  setTimeout(function(){ if(_lastReport.length===0) runReport('getFilterPicupdata'); }, 100);
}
function pageDrsPrint(){
  A().innerHTML = '<div class="panel"><h2>DRS Print</h2>'+
  '<p style="color:var(--mut);font-size:13.5px;margin-bottom:10px">Enter a DRS sheet number to print its delivery run sheet.</p>'+
  '<div class="toolbar"><input id="drsSheetNo" placeholder="e.g. DRS-TEST-001" class="grow">'+
  '<button class="btn sm" onclick="drsPrint(v(\'drsSheetNo\'))">Print</button></div></div>';
}

// ---------- profile ----------
function pageProfile(){
  var user = authUser()||{};
  A().innerHTML = '<div class="panel"><h2>My profile</h2>'+
  '<div class="fgrid" style="max-width:640px">'+
    '<div><label>First name</label><input id="pfFirst" value="'+esc(user.username||'')+'" disabled></div>'+
    '<div><label>Username</label><input value="'+esc(user.username||'')+'" disabled></div>'+
    '<div><label>Email</label><input value="'+esc(user.email||'')+'" disabled></div>'+
    '<div><label>Role</label><input value="'+esc(user.type==3?'Administrator (type 3)':user.type==2?'Sub-user':'User type '+user.type)+'" disabled></div>'+
  '</div></div>'+
  '<div class="panel"><h2>Change password</h2>'+
  '<div class="fgrid" style="max-width:640px">'+
    '<div><label>New password *</label><input id="pwNew" type="password"></div>'+
    '<div><label>Confirm password *</label><input id="pwNew2" type="password"></div>'+
  '</div><div style="margin-top:16px"><button class="btn" onclick="changeMyPassword()">Update Password</button></div></div>';
}
function changeMyPassword(){
  var p1=v('pwNew'), p2=v('pwNew2');
  if(!p1){ toast('Enter a new password.', true); return; }
  if(p1!==p2){ toast('Passwords do not match.', true); return; }
  var user = authUser()||{};
  api('PUT','change_password',{data:{id:user.id,email:user.email,password:p1}}, function(res){
    if(res.error==0||res.status==1){ toast(res.message||'Password updated.'); document.getElementById('pwNew').value=''; document.getElementById('pwNew2').value=''; }
    else toast(res.message||'Password update failed.', true);
  });
}

// ---------- boot ----------
ADMIN_ROUTES = adminRoutesAll();
render();

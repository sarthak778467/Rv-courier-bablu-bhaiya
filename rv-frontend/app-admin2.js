/* ================= admin: bookings, manifests, delivery, reports, profile ================= */

function v(id){ var el=document.getElementById(id); return el?el.value.trim():''; }

// ---------- shipment / booking master ----------
var SHIP_COLS = [
  ['awb_no','AWB / Tracking no *','text'],['ref_no','Reference no','text'],['booking_date','Booking date *','date'],
  ['client','Client *','text'],['billing_service','Billing service','text'],['indent_no','Indent no','text'],
  ['pickup_point','Pickup point','text'],['consignor_name','Consignor name','text'],['company_name','Company name','text'],
  ['origin_city','Origin city','text'],['state','State','text'],['country','Country','text'],
  ['pin_code','PIN code','text'],['mobile_no','Mobile no','text'],['alt_mobile_no','Alt mobile no','text'],
  ['email_id','Email','text'],['gstin','GSTIN','text'],['aadhaar_no','Aadhaar no','text'],
  ['warehousing_receipt_no','Warehousing receipt no','text'],['challan_no','Challan no','text'],
  ['delivery_no','Delivery no','text'],['po_no','PO no','text'],['pkgs','Packages','number'],
  ['actual_weight','Actual weight','number'],['weight_unit','Weight unit','text'],
  ['length','Length (cm)','number'],['width','Width (cm)','number'],['height','Height (cm)','number'],
  ['divisor','Divisor','number'],['remark','Remark','text'],['type','Type (Domestic/International)','text']
];

function pageShipment(sub){
  var body = A();
  if(sub==='/shipment/add'){ pageShipmentAdd(); return; }
  if(sub==='/shipment/import'){ pageShipmentImport(); return; }
  if(sub==='/shipment/update'){ pageShipmentUpdate(); return; }
  // list/report
  body.innerHTML = '<div class="toolbar" style="display:flex;gap:10px;margin-bottom:14px;flex-wrap:wrap">'+
    '<input id="shSearch" class="grow" placeholder="Search AWB / client / consignor…">'+
    '<button class="btn sm" onclick="nav(\'/shipment/add\')">+ New Booking</button>'+
    '<button class="btn sm gray" onclick="exportShipmentCsv()">Export CSV</button></div>'+
    '<div id="shTbl"></div>';
  document.getElementById('shSearch').addEventListener('input', drawShipments);
  _shipRows = null;
  api('GET','shipment?type=shipment', null, function(res){
    _shipRows = Array.isArray(res)?res:[];
    drawShipments();
  });
}
var _shipRows = [];
function drawShipments(){
  var q = (document.getElementById('shSearch').value||'').toLowerCase();
  var list = _shipRows.filter(function(s){
    if(!q) return true;
    return [s.awb_no,s.client,s.consignor_name,s.origin_city,s.ref_no].some(function(f){ return String(f||'').toLowerCase().indexOf(q)>-1; });
  });
  var rows = list.map(function(s){
    return '<tr><td><b>'+esc(s.awb_no||'—')+'</b></td><td>'+esc(s.ref_no||'—')+'</td><td>'+fmtDate(s.booking_date)+'</td>'+
    '<td>'+esc(s.client||'—')+'</td><td>'+esc(s.consignor_name||'—')+'</td><td>'+esc(s.origin_city||'—')+'</td>'+
    '<td>'+esc(s.pin_code||'—')+'</td><td>'+esc(s.billing_service||'—')+'</td>'+
    '<td>'+actBtns(s.id,'shipmentEditForm','genericDel','shipment?type=shipment')+'</td></tr>';
  }).join('');
  document.getElementById('shTbl').innerHTML = panelTbl('Bookings', ['AWB','Ref','Booking date','Client','Consignor','Origin','PIN','Service'], rows, list.length);
}
function shipmentForm(edit, data){
  var d = data||{};
  var isEdit=!!edit;
  var fields = SHIP_COLS.map(function(c){
    var val = d[c[0]]!=null ? d[c[0]] : '';
    if(c[2]==='date' && val) val = String(val).slice(0,10);
    return '<div'+(c[0]==='remark'?' class="full"':'')+'><label>'+c[1]+'</label>'+
      '<input id="sf_'+c[0]+'" type="'+c[2]+'" value="'+esc(val)+'"></div>';
  }).join('');
  openModal('<div class="modal-head"><h3>'+(isEdit?'Edit booking ':'New booking (AWB)')+'</h3><button class="modal-close" onclick="closeModal()">'+ICONS.close+'</button></div>'+
  '<div class="modal-body"><div class="fgrid">'+fields+
  '<div class="full"><label style="font-weight:600;color:var(--mut)">Volumetric weight applies?</label>'+
  '<select id="sf_vw"><option value="0"'+(String(d.volumetric_weight)!=='1'?' selected':'')+'>No</option><option value="1"'+(String(d.volumetric_weight)==='1'?' selected':'')+'>Yes</option></select></div>'+
  '</div><div class="modal-actions">'+
    '<button class="btn gray" onclick="closeModal()">Cancel</button>'+
    '<button class="btn" onclick="shipmentSave('+(isEdit?edit:'null')+')">'+(isEdit?'Update':'Save Booking')+'</button>'+
  '</div></div>');
}
function shipmentSave(id){
  var data = {};
  SHIP_COLS.forEach(function(c){ data[c[0]] = v('sf_'+c[0]); });
  data.volumetric_weight = v('sf_vw');
  if(!data.awb_no){ toast('AWB / Tracking number is required.', true); return; }
  if(!data.booking_date){ data.booking_date = new Date().toISOString().slice(0,10); }
  if(id){
    api('POST','updateShipment',{data:{id:id,data:data}}, function(res){
      if(res.status==1){ toast(res.message); closeModal(); pageShipment('/shipment/shipment'); }
      else toast(res.message||'Update failed', true);
    });
  } else {
    api('POST','saveShipment',{data:data}, function(res){
      if(res.status==1){ toast(res.message||'Shipment saved!'); closeModal(); pageShipment('/shipment/shipment'); }
      else toast(res.message||'Save failed', true);
    });
  }
}
function shipmentEditForm(id){
  api('POST','getShipemntdata',{data:id}, function(res){
    if(res.status==1 && res.data && res.data.length) shipmentForm(id, res.data[0]);
    else toast('Could not load booking.', true);
  });
}
function pageShipmentAdd(){
  A().innerHTML = '<div class="panel"><h2>New booking</h2><p style="color:var(--mut);font-size:13.5px;margin-bottom:6px">Fill the consignment details to generate an AWB booking. Fields marked * are required.</p>'+
  '<div id="addBookingHere"></div></div>';
  shipmentForm(null, {booking_date:new Date().toISOString().slice(0,10), country:'India', weight_unit:'KG', type:'Domestic'});
  document.querySelector('.modal-back').classList.remove('show'); // render inline instead
  // move modal into panel
  var modal = document.getElementById('modalBox');
  var holder = document.getElementById('addBookingHere');
  holder.innerHTML = modal.innerHTML; modal.innerHTML='';
  // change buttons: save button calls shipmentSave(null) already
}
function pageShipmentImport(){
  A().innerHTML = '<div class="panel"><h2>Booking import</h2>'+
  '<p style="color:var(--mut);font-size:13.5px;margin-bottom:10px">Import bookings in bulk. Upload a CSV with one booking per row — the first row must be a header. Backend CSV import for bookings is currently limited; use Delivery Import for CSV-driven imports of tracking numbers and delivery records.</p>'+
  '<div class="toolbar"><button class="btn sm" onclick="nav(\'/delivery/delivery-import\')">Go to Delivery Import →</button>'+
  '<button class="btn sm gray" onclick="nav(\'/shipment/add\')">Create single booking</button></div></div>';
}
function pageShipmentUpdate(){
  A().innerHTML = '<div class="panel"><h2>Booking update</h2>'+
  '<p style="color:var(--mut);font-size:13.5px;margin-bottom:10px">Pick a booking below to edit its details.</p>'+
  '<div class="toolbar"><input id="suSearch" class="grow" placeholder="Search AWB / client…"></div><div id="suTbl"></div></div>';
  document.getElementById('suSearch').addEventListener('input', drawShipUpdate);
  api('GET','shipment?type=shipment', null, function(res){
    _suRows = Array.isArray(res)?res:[];
    drawShipUpdate();
  });
}
var _suRows=[];
function drawShipUpdate(){
  var q=(document.getElementById('suSearch').value||'').toLowerCase();
  var list=_suRows.filter(function(s){ return !q || [s.awb_no,s.client].some(function(f){return String(f||'').toLowerCase().indexOf(q)>-1;}); });
  var rows = list.map(function(s){
    return '<tr><td><b>'+esc(s.awb_no)+'</b></td><td>'+esc(s.client||'—')+'</td><td>'+fmtDate(s.booking_date)+'</td>'+
    '<td><button class="btn sm" onclick="shipmentEditForm('+s.id+')">Edit</button></td></tr>';
  }).join('');
  document.getElementById('suTbl').innerHTML = panelTbl('Pick a booking to update', ['AWB','Client','Booking date'], rows, list.length);
}
function exportShipmentCsv(){
  if(!_shipRows.length){ toast('Nothing to export.', true); return; }
  var head = ['awb_no','ref_no','booking_date','client','consignor_name','origin_city','pin_code','billing_service'];
  var csv = [head.join(',')].concat(_shipRows.map(function(s){
    return head.map(function(h){ return '"'+String(s[h]||'').replace(/"/g,'""')+'"'; }).join(',');
  })).join('\n');
  var a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([csv],{type:'text/csv'}));
  a.download = 'bookings.csv'; a.click();
  toast('CSV exported.');
}

// ---------- manifests ----------
function pageManifests(sub){
  if(sub==='/manifests/manifest-to-forworder'){ pageManifestFwd(); return; }
  if(sub==='/manifests/manifest-to-branch'){ pageManifestBranch(); return; }
  if(sub==='/manifests/manifest-to-drs'){ pageManifestDrs(); return; }
  pageManifestFwd();
}
function pageManifestFwd(){
  A().innerHTML = '<div class="toolbar" style="display:flex;gap:10px;margin-bottom:14px">'+
    '<button class="btn sm" onclick="manifestFwdForm()">+ New Forwarder Manifest</button></div><div id="mfTbl"></div>';
  api('GET','getManifestsToForworder', null, function(res){
    var list = (res.data||[]);
    var rows = list.map(function(m){
      return '<tr><td><b>'+esc(m.manifest_number)+'</b></td><td>'+esc(m.tracking_number||'—')+'</td><td>'+esc(m.reference_number||'—')+'</td>'+
      '<td>'+esc(m.consignee_name||'—')+'</td><td>'+esc(m.origin||'—')+'</td><td>'+fmtDate(m.date)+'</td>'+
      '<td>'+esc(m.forwarding_by||'—')+'</td><td>'+statusBadge(m.status)+'</td>'+
      '<td>'+actBtns(m.id,'manifestFwdEdit','manifestFwdDel')+'</td></tr>';
    }).join('');
    document.getElementById('mfTbl').innerHTML = panelTbl('Manifests to forwarder',
      ['Manifest no','Tracking','Ref no','Consignee','Origin','Date','Forwarded by','Status'], rows, list.length);
  });
}
var MF_FIELDS = [['manifest_number','Manifest number *'],['reference_number','Reference number'],['tracking_number','Tracking numbers (comma-sep) *'],['consignee_name','Consignee name'],['origin','Origin'],['date','Date *'],['forwarding_number','Forwarding number'],['forwarding_by','Forwarded by'],['status','Status'],['remarks','Remarks'],['driver_name','Driver name'],['driver_contact','Driver contact'],['vehicle_number','Vehicle number']];
function manifestFwdForm(edit, data){
  var d = data||{};
  var isEdit=!!edit;
  var f = MF_FIELDS.map(function(c){
    var val = d[c[0]]!=null?d[c[0]]:''; if(c[0]==='date'&&val) val=String(val).slice(0,10);
    return '<div><label>'+c[1]+'</label><input id="mf_'+c[0]+'" value="'+esc(val)+'"></div>';
  }).join('');
  openModal('<div class="modal-head"><h3>'+(isEdit?'Edit forwarder manifest':'New forwarder manifest')+'</h3><button class="modal-close" onclick="closeModal()">'+ICONS.close+'</button></div>'+
  '<div class="modal-body"><div class="fgrid">'+f+
  '<div><label>Status</label><select id="mf_status">'+
  ['in_transit','delivered','pending'].map(function(s){ return '<option'+(String(d.status)===s?' selected':'')+'>'+s+'</option>'; }).join('')+
  '</select></div></div><div class="modal-actions">'+
  '<button class="btn gray" onclick="closeModal()">Cancel</button>'+
  '<button class="btn" onclick="manifestFwdSave('+(isEdit?edit:'null')+')">'+(isEdit?'Update':'Save')+'</button>'+
  '</div></div>');
}
function manifestFwdSave(id){
  var data = {}; MF_FIELDS.forEach(function(c){ data[c[0]] = v('mf_'+c[0])==='status'?null:v('mf_'+c[0]); });
  data.status = document.getElementById('mf_status').value;
  if(!data.manifest_number || !data.tracking_number){ toast('Manifest number and tracking numbers are required.', true); return; }
  if(!data.date) data.date = new Date().toISOString().slice(0,10);
  if(id){ api('POST','updateForworderManifest',{data:{id:id,data:data}}, doneFwdSave); }
  else api('POST','saveManifestsToForworder',{data:data}, doneFwdSave);
}
function doneFwdSave(res){
  if(res.status==1){ toast(res.message); closeModal(); pageManifestFwd(); }
  else toast(res.message||'Save failed', true);
}
function manifestFwdEdit(id){
  api('POST','getManifestEditValueForworder',{data:id}, function(res){
    if(res.status==1 && res.data && res.data.length) manifestFwdForm(id, res.data[0]);
    else toast('Could not load manifest.', true);
  });
}
function manifestFwdDel(id){
  if(!confirm('Delete this forwarder manifest?')) return;
  api('POST','deleteManifestsToForworder',{data:id}, function(res){
    if(res.status==1){ toast('Deleted.'); pageManifestFwd(); } else toast(res.message||'Delete failed.', true);
  });
}
// branch manifests
function pageManifestBranch(){
  A().innerHTML = '<div class="toolbar" style="display:flex;gap:10px;margin-bottom:14px">'+
    '<button class="btn sm" onclick="manifestBrForm()">+ New Branch Manifest</button></div><div id="mbTbl"></div>';
  api('GET','getManifestsToBranch', null, function(res){
    var list = (res.data||[]);
    var rows = list.map(function(m){
      return '<tr><td><b>'+esc(m.manifest_number)+'</b></td><td>'+esc(m.tracking_number||'—')+'</td><td>'+esc(m.origin||'—')+'</td>'+
      '<td>'+esc(m.destination||'—')+'</td><td>'+esc(m.branch||'—')+'</td><td>'+esc(m.vendor||'—')+'</td>'+
      '<td>'+fmtDate(m.date)+'</td><td>'+statusBadge(m.status)+'</td>'+
      '<td>'+actBtns(m.id,'manifestBrEdit','manifestBrDel')+'</td></tr>';
    }).join('');
    document.getElementById('mbTbl').innerHTML = panelTbl('Manifests to branch',
      ['Manifest no','Tracking','Origin','Destination','Branch','Vendor','Date','Status'], rows, list.length);
  });
}
var MB_FIELDS = [['manifest_number','Manifest number *'],['reference_number','Reference number'],['tracking_number','Tracking numbers (comma-sep) *'],['consignee_name','Consignee name'],['origin','Origin *'],['date','Date *'],['forwarding_number','Forwarding number'],['forwarding_by','Forwarded by'],['branch','Branch'],['vendor','Vendor'],['driver_name','Driver name *'],['driver_contact','Driver contact *'],['vehicle_number','Vehicle number *'],['remarks','Remarks']];
function manifestBrForm(edit, data){
  var d = data||{};
  var isEdit=!!edit;
  var f = MB_FIELDS.map(function(c){
    var val = d[c[0]]!=null?d[c[0]]:''; if(c[0]==='date'&&val) val=String(val).slice(0,10);
    return '<div><label>'+c[1]+'</label><input id="mb_'+c[0]+'" value="'+esc(val)+'"></div>';
  }).join('');
  openModal('<div class="modal-head"><h3>'+(isEdit?'Edit branch manifest':'New branch manifest')+'</h3><button class="modal-close" onclick="closeModal()">'+ICONS.close+'</button></div>'+
  '<div class="modal-body"><div class="fgrid">'+f+
  '<div><label>Destination</label><select id="mb_destination">'+
  ['Vendor','Branch'].map(function(s){ return '<option'+(String(d.destination)===s?' selected':'')+'>'+s+'</option>'; }).join('')+'</select></div>'+
  '<div><label>Status</label><select id="mb_status">'+
  ['Pending','In Transit','Completed'].map(function(s){ return '<option'+(String(d.status)===s?' selected':'')+'>'+s+'</option>'; }).join('')+'</select></div>'+
  '</div><div class="modal-actions">'+
  '<button class="btn gray" onclick="closeModal()">Cancel</button>'+
  '<button class="btn" onclick="manifestBrSave('+(isEdit?edit:'null')+')">'+(isEdit?'Update':'Save')+'</button>'+
  '</div></div>');
}
function manifestBrSave(id){
  var data = {}; MB_FIELDS.forEach(function(c){ data[c[0]] = v('mb_'+c[0]); });
  data.destination = document.getElementById('mb_destination').value;
  data.status = document.getElementById('mb_status').value;
  if(!data.manifest_number || !data.origin){ toast('Manifest number and origin are required.', true); return; }
  if(!data.date) data.date = new Date().toISOString().slice(0,10);
  var cb = function(res){ if(res.status==1){ toast(res.message); closeModal(); pageManifestBranch(); } else toast(res.message||'Save failed', true); };
  if(id) api('POST','updateManifestBranchData',{data:{id:id,data:data}}, cb);
  else api('POST','saveManifestsToBranch',{data:data}, cb);
}
function manifestBrEdit(id){
  api('POST','getManifestEditValueBranch',{data:id}, function(res){
    if(res.status==1 && res.data && res.data.length) manifestBrForm(id, res.data[0]);
    else toast('Could not load manifest.', true);
  });
}
function manifestBrDel(id){
  if(!confirm('Delete this branch manifest?')) return;
  api('POST','deleteManifestBranch',{data:id}, function(res){
    if(res.status==1){ toast('Deleted.'); pageManifestBranch(); } else toast(res.message||'Delete failed.', true);
  });
}
// DRS
function pageManifestDrs(){
  A().innerHTML = '<div class="toolbar" style="display:flex;gap:10px;margin-bottom:14px">'+
    '<button class="btn sm" onclick="drsForm()">+ New DRS Sheet</button></div><div id="drTbl"></div>';
  api('GET','getDrsManifest', null, function(res){
    var list = (res.data||[]);
    var rows = list.map(function(m){
      return '<tr><td><b>'+esc(m.drs_sheet_no)+'</b></td><td>'+esc(m.manifest_number||'—')+'</td><td>'+fmtDate(m.drs_sheet_date)+'</td>'+
      '<td>'+esc(m.origin||'—')+'</td><td>'+esc(m.delivery_boys_name||'—')+'</td><td>'+esc(m.delivery_boys_contact||'—')+'</td>'+
      '<td>'+esc(m.tracking_number||'—')+'</td><td>'+statusBadge(m.shipment_status)+'</td>'+
      '<td>'+actBtns(m.id,'drsEdit','drsDel')+' <button class="btn sm gray" onclick="drsPrint(\''+esc(m.drs_sheet_no)+'\')">Print</button></td></tr>';
    }).join('');
    document.getElementById('drTbl').innerHTML = panelTbl('Delivery run sheets (DRS)',
      ['DRS sheet no','Manifest no','Date','Origin','Delivery boy','Contact','Tracking numbers','Status'], rows, list.length);
  });
}
var DRS_FIELDS = [['manifest_number','Manifest number'],['drs_sheet_no','DRS sheet no *'],['drs_sheet_date','DRS sheet date *'],['origin','Origin'],['delivery_boys_name','Delivery boy name'],['delivery_boys_contact','Delivery boy contact'],['tracking_number','Tracking numbers (comma-sep) *']];
function drsForm(edit, data){
  var d = data||{};
  var isEdit=!!edit;
  var f = DRS_FIELDS.map(function(c){
    var val = d[c[0]]!=null?d[c[0]]:''; if(c[0]==='drs_sheet_date'&&val) val=String(val).slice(0,10);
    if(c[0]==='tracking_number' && Array.isArray(val)) val = val.join(',');
    return '<div><label>'+c[1]+'</label><input id="dr_'+c[0]+'" value="'+esc(val)+'"></div>';
  }).join('');
  openModal('<div class="modal-head"><h3>'+(isEdit?'Edit DRS':'New DRS sheet')+'</h3><button class="modal-close" onclick="closeModal()">'+ICONS.close+'</button></div>'+
  '<div class="modal-body"><div class="fgrid">'+f+
  '<div><label>Shipment status</label><select id="dr_shipment_status">'+
  ['Pending','In Transit','Delivered','Cancelled','Returned','Lost','Damaged'].map(function(s){ return '<option'+(String(d.shipment_status)===s?' selected':'')+'>'+s+'</option>'; }).join('')+'</select></div>'+
  '</div><div class="modal-actions">'+
  '<button class="btn gray" onclick="closeModal()">Cancel</button>'+
  '<button class="btn" onclick="drsSave('+(isEdit?edit:'null')+')">'+(isEdit?'Update':'Save')+'</button>'+
  '</div></div>');
}
function drsSave(id){
  var data = {}; DRS_FIELDS.forEach(function(c){ data[c[0]] = v('dr_'+c[0]); });
  data.shipment_status = document.getElementById('dr_shipment_status').value;
  if(!data.drs_sheet_no || !data.tracking_number){ toast('DRS sheet no and tracking numbers are required.', true); return; }
  if(!data.drs_sheet_date) data.drs_sheet_date = new Date().toISOString().slice(0,10);
  var cb = function(res){
    if(res.status==200){ toast(res.message); closeModal(); pageManifestDrs(); }
    else toast(res.message||'Save failed', true);
  };
  if(id) api('POST','updateDRSDatamanifest',{data:{id:id,data:data}}, cb);
  else api('POST','saveDRSDatamanifest',{data:data}, cb);
}
function drsEdit(id){
  api('POST','getDRSManifestEditValue',{data:id}, function(res){
    if(res.status==200 && res.data && res.data.length) drsForm(id, res.data[0]);
    else toast('Could not load DRS.', true);
  });
}
function drsDel(id){
  if(!confirm('Delete this DRS sheet?')) return;
  api('POST','deleteDRSData',{data:id}, function(res){
    if(res.status==200){ toast('Deleted.'); pageManifestDrs(); } else toast(res.message||'Delete failed.', true);
  });
}
function drsPrint(sheetNo){
  api('POST','getDRSReportBySheetNo',{data:sheetNo}, function(res){
    if(res.status==200 && res.data && res.data.length){
      var w = window.open('','_blank');
      if(!w){ toast('Popup blocked — allow popups to print.', true); return; }
      var rows = res.data.map(function(r){
        return '<tr><td>'+esc(r.tracking_no)+'</td><td>'+esc(r.consignor_name||'—')+'</td><td>'+esc(r.consignee_address||'—')+'</td><td>'+statusBadge(r.status||'Pending')+'</td></tr>';
      }).join('');
      w.document.write('<html><head><title>DRS '+esc(sheetNo)+'</title><style>body{font-family:Arial;padding:24px}table{width:100%;border-collapse:collapse;margin-top:14px}td,th{border:1px solid #999;padding:7px;font-size:13px}h1{font-size:20px}p{font-size:13px;color:#333}</style></head><body>'+
      '<h1>Delivery Run Sheet — '+esc(sheetNo)+'</h1>'+
      '<p>Date: '+fmtDate(res.data[0].drs_sheet_date)+' · Boy: '+esc(res.data[0].delivery_boys_name)+' ('+esc(res.data[0].delivery_boys_contact||'')+')</p>'+
      '<table><tr><th>Tracking</th><th>Consignor</th><th>Address</th><th>Status</th></tr>'+rows+'</table>'+
      '<script>print()<\/script></body></html>');
      w.document.close();
    } else toast(res.message||'No DRS found for that sheet no.', true);
  });
}

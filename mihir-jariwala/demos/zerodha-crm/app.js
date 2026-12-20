'use strict';
const stages=['New','Contacted','Qualified','Converted'];
const pipeline=['Discovery','Proposal','In review','Won'];
const seed=[
 ['l1','Anaya Rao','Cedarline Studio','New','Web form','A. Shah','Design studio onboarding'],
 ['l2','Rohan Mehta','Pebble & Pine','Contacted','Referral','N. Patel','Follow-up on a sample inquiry'],
 ['l3','Isha Shah','Fieldstone Works','Qualified','Email','A. Shah','Review account setup requirements'],
 ['l4','Dev Kapoor','Meridian Kits','New','Web form','S. Rao','Asked about workflow support'],
 ['l5','Mira Desai','Copperline Studio','Converted','Referral','N. Patel','Moved to the sample deal board'],
 ['l6','Leena Joshi','Canopy Paper','Contacted','Email','S. Rao','Shared an onboarding checklist']
];
let records=seed.map(([id,name,org,status,source,owner,entry])=>({id,name,org,status,source,owner,entry,notes:[],kind:'leads'}));
records.push(...[
 ['d1','Cedarline onboarding','Cedarline Studio','Discovery',36000],
 ['d2','Fieldstone account set-up','Fieldstone Works','Proposal',72500],
 ['d3','Meridian annual support','Meridian Kits','In review',48000],
 ['d4','Copperline renewal','Copperline Studio','Won',58000]
].map(([id,name,org,status,value])=>({id,name,org,status,value,owner:'A. Shah',entry:'Sample opportunity created.',notes:[],kind:'deals'})));
const $=s=>document.querySelector(s);
const dialog=$('#record-dialog'), results=$('#results'), status=$('#status'), query=$('#query'), layoutBtn=$('#toggle-layout');
const labels={leads:'Leads',deals:'Deals',contacts:'Contacts'};
let active='leads', mode='board', selected=null, next=20;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>'₹'+Number(n).toLocaleString('en-IN');
const avatar=name=>'<span class="avatar" aria-hidden="true">'+esc(name.trim().split(/\s+/).slice(0,2).map(w=>w[0]).join(''))+'</span>';
function color(s){return ({Contacted:'blue',Qualified:'amber',Converted:'green',Discovery:'blue',Proposal:'purple','In review':'amber',Won:'green'})[s]??'grey'}
function pill(s){return '<span class="pill" data-tone="'+color(s)+'">'+esc(s)+'</span>'}
const options=xs=>xs.map(x=>'<option>'+esc(x)+'</option>').join('');
const phase=()=>active==='deals'?pipeline:stages;
function render(){
 const view=active==='contacts'?'leads':active;
 const term=query.value.toLowerCase().trim();
 const data=records.filter(r=>r.kind===view&&(!term||(r.name+' '+r.org).toLowerCase().includes(term))&&(active==='contacts'||!status.value||r.status===status.value));
 $('#result-count').textContent=data.length+' '+(active==='contacts'?'contact':active==='deals'?'deal':'lead')+(data.length===1?'':'s')+' · Sample records';
 if(active==='deals'&&mode==='board'){
  results.innerHTML='<div class="board">'+pipeline.filter(x=>!status.value||status.value===x).map(x=>{
   const rows=data.filter(r=>r.status===x);
   return '<section class="lane"><h2>'+esc(x)+' <span>'+rows.length+'</span></h2>'+rows.map(r=>'<button class="deal-card" data-id="'+esc(r.id)+'"><strong>'+esc(r.name)+'</strong><small>'+esc(r.org)+'</small><span>'+money(r.value)+'</span></button>').join('')+'</section>';
  }).join('')+'</div>';
 }else if(!data.length){results.innerHTML='<p class="empty">No records match. Try a different search.</p>';
 }else{
  const col=active==='deals'?['Deal','Organisation','Stage','Value','Owner']:active==='contacts'?['Contact','Organisation','Source','Owner']:['Lead','Organisation','Status','Source','Owner'];
  results.innerHTML='<div class="results-table"><table class="table"><thead><tr>'+col.map(x=>'<th scope="col">'+esc(x)+'</th>').join('')+'</tr></thead><tbody>'+data.map(r=>'<tr><td><button class="name-button" data-id="'+esc(r.id)+'">'+avatar(r.name)+esc(r.name)+'</button></td><td>'+esc(r.org)+'</td>'+(active==='contacts'?'':'<td>'+pill(r.status)+'</td>')+'<td>'+esc(active==='deals'?money(r.value):r.source)+'</td><td>'+esc(r.owner)+'</td></tr>').join('')+'</tbody></table></div>';
 }
}
function switchTab(){active=labels[location.hash.slice(1)]?location.hash.slice(1):'leads';$('#title').textContent=labels[active];$('#crumb').textContent=labels[active];document.querySelectorAll('[data-section]').forEach(a=>{if(a.dataset.section===active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});query.value='';status.hidden=active==='contacts';status.parentElement.hidden=status.hidden;status.innerHTML='<option value="">All '+(active==='deals'?'stages':'statuses')+'</option>'+options(phase());$('#new-record').hidden=active==='contacts';$('#new-record').textContent=active==='deals'?'New deal':'New lead';layoutBtn.hidden=active!=='deals';layoutBtn.textContent=mode==='board'?'List view':'Board view';render();}
function showRecord(id){selected=records.find(r=>r.id===id);const r=selected;if(!r)return;$('#dialog-kind').textContent=active==='contacts'?'Sample contact':r.kind==='leads'?'Sample lead':'Sample deal';$('#dialog-title').textContent=r.name;$('#record-body').innerHTML='<div class="record-detail"><section class="activity"><h3>Activity</h3><ul class="timeline"><li>'+esc(r.entry)+'</li>'+r.notes.map(n=>'<li>'+esc(n)+'</li>').join('')+'</ul><form id="note-form" class="form-stack"><label>Add a demo note<textarea name="note" maxlength="180" required placeholder="Use fictional details only"></textarea></label><button class="light">Add note</button></form></section><section class="record-fields"><h3>Details</h3><dl class="facts"><dt>Organisation</dt><dd>'+esc(r.org)+'</dd><dt>Owner</dt><dd>'+esc(r.owner)+'</dd>'+(r.kind==='deals'?'<dt>Sample value</dt><dd>'+money(r.value)+'</dd>':'<dt>Source</dt><dd>'+esc(r.source)+'</dd>')+'</dl><label>'+(r.kind==='deals'?'Stage':'Status')+'<select id="record-status">'+options(r.kind==='deals'?pipeline:stages)+'</select></label></section></div>';$('#record-status').value=r.status;if(!dialog.open)dialog.showModal();$('#record-status').addEventListener('change',e=>{r.status=e.currentTarget.value;r.notes.push('Moved to '+r.status+'.');render();showRecord(id)});$('#note-form').addEventListener('submit',e=>{e.preventDefault();let note=new FormData(e.currentTarget).get('note').trim();if(note){r.notes.push(note);showRecord(id)}})}
function create(){selected=null;let deal=active==='deals';$('#dialog-kind').textContent='Fictional data only';$('#dialog-title').textContent=deal?'New demo deal':'New demo lead';$('#record-body').innerHTML='<form id="create-form" class="form-stack"><label>'+ (deal?'Deal title':'Lead name')+'<input name="name" maxlength="55" required></label><label>Organisation<input name="org" required maxlength="55"></label>'+(deal?'<label>Sample value in rupees<input name="value" type="number" min="0" step="1" max="100000000" required></label>':'')+'<p class="micro">Stays in this tab and resets when you reload. Don’t enter real customer information.</p><button class="primary">Create sample record</button></form>';dialog.showModal();$('#create-form').addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.currentTarget),name=f.get('name').trim(),org=f.get('org').trim();if(!name||!org)return;records.unshift({id:'local'+next++,name,org,kind:active,status:deal?'Discovery':'New',source:'Demo entry',owner:'Demo owner',value:deal?Number(f.get('value')):0,entry:'Sample record added this session.',notes:[]});query.value='';status.value='';dialog.close();render()})}
results.addEventListener('click',e=>{const b=e.target.closest('[data-id]');if(b)showRecord(b.dataset.id)});window.addEventListener('hashchange',switchTab);query.addEventListener('input',render);status.addEventListener('change',render);$('#new-record').addEventListener('click',create);layoutBtn.addEventListener('click',()=>{mode=mode==='board'?'list':'board';layoutBtn.textContent=mode==='board'?'List view':'Board view';render()});switchTab();

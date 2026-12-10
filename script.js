'use strict';
const C=window.COSMIC_CONTENT;
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const params=new URLSearchParams(location.search);
const label=id=>C.categories.find(c=>c.id===id)?.label||id;
const safePath=p=>typeof p==='string'&&/^[a-zA-Z0-9_./-]+$/.test(p)&&!p.startsWith('/')&&!p.includes('..')?p:'';
const stateLabel=p=>p.kind==='client-work'?'Client commission':'Independent study';
const published=C.projects.filter(p=>p.publicationStatus==='approved');
const menu=$('.menu-toggle'),nav=$('#main-nav');
function closeMenu(){menu?.setAttribute('aria-expanded','false');if(menu)menu.textContent='Menu';nav?.classList.remove('open');}
menu?.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'Close':'Menu';nav.classList.toggle('open',open);});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
if($('#project-grid')){
 const grid=$('#project-grid');
 const filters=$('.filters');
 filters.innerHTML='<button data-filter="all" aria-pressed="true">All work</button>'+C.categories.map(c=>'<button data-filter="'+esc(c.id)+'" aria-pressed="false">'+esc(c.label)+'</button>').join('');
 const render=(category='all')=>{
  const items=published.filter(p=>category==='all'||p.categories.includes(category));
  grid.innerHTML=items.map(p=>{
   const img=p.media?.find(m=>safePath(m.src));
   return '<a class="project-card'+(p.featured?' is-featured':'')+'" href="project.html?id='+encodeURIComponent(p.id)+'"><div class="card-media has-image">'+(img?'<img src="'+esc(img.cover||img.src)+'" alt="'+esc(img.alt)+'" loading="lazy">':'<span>Film</span>')+'</div><div class="card-copy"><div><p class="work-kind">'+stateLabel(p)+'</p><h3>'+esc(p.title)+'</h3><p>'+esc(p.summary)+'</p></div><span class="card-category">'+p.categories.map(id=>esc(label(id))).join(' / ')+'</span></div></a>';
  }).join('')||'<div class="work-empty"><span class="empty-number">01 / WORK</span><h3>'+(category==='all'?'A new body of work.':esc(label(category))+' — coming into view.')+'</h3><p>'+(category==='all'?'Selected projects will appear here.':'No published projects in this category yet.')+'</p><a class="text-link" href="contact.html?type=project">Discuss a commission ↗</a></div>';
  $('#filter-status').textContent=items.length+' published '+(items.length===1?'project':'projects')+' shown.';
 };
 filters.addEventListener('click',e=>{const b=e.target.closest('[data-filter]');if(!b)return;filters.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));render(b.dataset.filter);});
 render();
}
if($('#tool-grid'))$('#tool-grid').innerHTML=C.tools.map(t=>'<article'+(t.interest?' class="development"':'')+'><span>'+esc(t.type)+'</span><h3>'+esc(t.name)+'</h3><p>'+esc(t.copy)+'</p><div class="tool-links"><a class="text-link" href="tool.html?id='+encodeURIComponent(t.id)+'">About '+esc(t.name)+' ↗</a><a class="text-link" href="contact.html?type=access&tool='+encodeURIComponent(t.name)+'">'+esc(t.cta)+' ↗</a></div></article>').join('');
if($('#project-detail')){
 const p=published.find(x=>x.id===params.get('id'));
 if(!p){document.title='Work — COSMIC HUMMING';$('#project-detail').innerHTML='<a class="back-link" href="index.html#work">← Back to work</a><h1>Not published yet.</h1><p class="project-summary">This project is not available to view.</p><a class="button" href="contact.html?type=project">Discuss a commission ↗</a>';}
 else{
 document.title=p.title+' — COSMIC HUMMING';
 const images=(p.media||[]).filter(x=>safePath(x.src)),film=safePath(p.film?.src);
 $('#project-detail').innerHTML='<a class="back-link" href="index.html#work">← Back to work</a><p class="eyebrow">'+p.categories.map(id=>esc(label(id))).join(' / ')+'</p><span class="project-state">'+stateLabel(p)+'</span><h1>'+esc(p.title)+'</h1><p class="project-summary">'+esc(p.summary)+'</p><div class="media-grid">'+images.map(x=>'<img src="'+esc(x.src)+'" alt="'+esc(x.alt)+'" loading="lazy">').join('')+'</div>'+(film?'<video class="film" controls playsinline preload="metadata" aria-label="'+esc(p.title)+' film"><source src="'+esc(film)+'"></video>':'')+'<p class="form-note">'+(p.kind==='client-work'?'Commissioned work for '+esc(p.client)+'.':'An independent study by COSMIC HUMMING.')+'</p><div class="detail-grid"><div><h2>Intent</h2><p>'+esc(p.intent||p.direction)+'</p></div><div><h2>Scope</h2><ul>'+p.scope.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ul></div><div><h2>Outputs</h2><ul>'+p.deliverables.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ul></div></div><div class="project-cta"><a class="button" href="contact.html?type=project&project='+encodeURIComponent(p.id)+'">Discuss a project ↗</a></div>';
 }
}
if($('#tool-detail')){
 const t=C.tools.find(x=>x.id===params.get('id'));
 if(!t){$('#tool-detail').innerHTML='<a class="back-link" href="index.html#tools">← Back to the rooms</a><h1>Room not found.</h1>';}
 else{
 document.title=t.name+' — COSMIC HUMMING';
 $('#tool-detail').innerHTML='<a class="back-link" href="index.html#tools">← Back to the rooms</a><p class="eyebrow">One universe. Independent rooms.</p><span class="project-state">'+esc(t.stage)+'</span><h1>'+esc(t.name)+'</h1><p class="project-summary">'+esc(t.copy)+'</p><div class="detail-grid"><div><h2>In the universe</h2><p>'+esc(t.role)+'</p><p class="tool-next">'+esc(t.next)+'</p></div><div><h2>'+(t.current.length?'Current scope':'Current status')+'</h2>'+(t.current.length?'<ul>'+t.current.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ul>':'<p>In development. Public access is not available yet.</p>')+'</div><div><h2>In development</h2><ul>'+t.planned.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ul></div></div><p class="form-note">Independent products. Connected handoffs are being developed. Availability is confirmed individually; an enquiry does not grant access.</p><div class="project-cta"><p>'+(t.interest?'Interested in what comes next?':'Tell us about your workflow.')+'</p><a class="button" href="contact.html?type=access&tool='+encodeURIComponent(t.name)+'">'+esc(t.cta)+' ↗</a></div>';
 }
}
const contact=C.contact||{};
const contactEmail=typeof contact.email==='string'&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email)?contact.email:null;
const emailLink=(subject,body='')=>'mailto:'+encodeURIComponent(contactEmail)+'?subject='+encodeURIComponent(subject)+(body?'&body='+encodeURIComponent(body):'');
if(contactEmail){document.querySelectorAll('[data-email-contact]').forEach(a=>{a.href=emailLink('Enquiry — COSMIC HUMMING');a.hidden=false;});}
const form=$('#enquiry-form');
if(form){
 const access=params.get('type')==='access';
 const project=published.find(p=>p.id===params.get('project'));
 const tool=C.tools.find(t=>t.name===params.get('tool')&&(t.access||t.interest));
 const fields=form.elements;
 document.querySelectorAll('[data-tab]').forEach(a=>{if(a.dataset.tab===(access?'access':'project'))a.setAttribute('aria-current','page')});
 $('#commission-fields').hidden=access;$('#commission-fields').disabled=access;
 $('#access-fields').hidden=!access;$('#access-fields').disabled=!access;
 if(access){
  document.title='Request access — COSMIC HUMMING';
  $('#contact-kicker').textContent='Tool access';
  $('#contact-title').textContent='Explore the rooms.';
  $('#contact-intro').textContent='Ask about a tool directly, or prepare an access request below.';
  $('#message-label').textContent='How would you use it?';
  fields.message.placeholder='The work you want to create and what you need from the tool.';
  $('#brief-tips').innerHTML='<li>The tool you want to try</li><li>Your current creative workflow</li><li>The work you want to create</li>';
  $('#contact-expectation').textContent='We’ll discuss availability and whether the tool fits your workflow. This is an access enquiry.';
  form.querySelector('[type=submit]').textContent='Prepare access enquiry ↗';
  if(tool)fields.product.value=tool.interest?'PicRoom — interest only':tool.name;
 }else if(project){
  fields.reference.value=project.title+' — '+stateLabel(project);
  fields.service.value='A connected campaign';
 }
 function updateToolNote(){
  if(!access)return;
  const interest=fields.product.value==='PicRoom — interest only';
  const privatePreview=fields.product.value==='TaleRoom';
  $('#tool-availability').textContent=interest?'PicRoom is in development. Prepare an interest enquiry; access is not available yet.':privatePreview?'TaleRoom is a private preview. AI story features are in development. Access availability will be confirmed.':'Access availability will be confirmed after your enquiry.';
  form.querySelector('[type=submit]').textContent=interest?'Prepare interest enquiry ↗':'Prepare access enquiry ↗';
 }
 fields.product.addEventListener('change',updateToolNote);updateToolNote();
 const clearValidity=e=>e.target.setCustomValidity('');
 for(const n of ['name','message'])fields[n].addEventListener('input',clearValidity);
 form.addEventListener('submit',e=>{
  e.preventDefault();
  for(const n of ['name','message']){fields[n].setCustomValidity(fields[n].value.trim()?'':'Please enter a value.');}
  if(!form.reportValidity())return;
  const data=new FormData(form),value=n=>String(data.get(n)||'').trim();
  const interest=access&&value('product')==='PicRoom — interest only';
  const lines=['Hello COSMIC HUMMING,','',interest?'PICROOM INTEREST ENQUIRY':access?'TOOL ACCESS ENQUIRY':'PROJECT ENQUIRY','Name: '+value('name')];
  for(const [n,l] of [['brand','Brand / company'],['email','Reply email']])if(value(n))lines.push(l+': '+value(n));
  if(access){lines.push('Tool: '+value('product'));if(value('workflow'))lines.push('Current workflow: '+value('workflow'));}
  else{
   lines.push('Project type: '+value('service'));
   if(value('reference'))lines.push('Reference: '+value('reference'));
   if(data.getAll('formats').length)lines.push('Deliverables: '+data.getAll('formats').join(', '));
   for(const [n,l] of [['timing','Timing'],['budget','Budget'],['usage','Usage']])if(value(n))lines.push(l+': '+value(n));
  }
  lines.push('',access?'Intended use:':'Brief:',value('message'));
  $('#prepared-brief').value=lines.join('\n');
  if(contactEmail){$('#email-brief').href=emailLink(interest?'PicRoom interest — COSMIC HUMMING':access?'Tool access — COSMIC HUMMING':'Project enquiry — COSMIC HUMMING',$('#prepared-brief').value);$('#email-brief').hidden=false;}
  $('#result-kicker').textContent=interest?'Interest enquiry':access?'Access request':'Project brief';
  $('#result-title').textContent='Your message is ready.';
  $('#brief-status').textContent='Nothing has been sent yet.';
  $('#copy-brief').textContent='Copy message';
  form.hidden=true;$('#brief-result').hidden=false;$('#result-title').focus();
 });
 $('#copy-brief').addEventListener('click',async()=>{
  try{await navigator.clipboard.writeText($('#prepared-brief').value);$('#copy-brief').textContent='Copied';$('#brief-status').textContent='Copied. Paste it into your Instagram DM to send.';}
  catch{$('#prepared-brief').focus();$('#prepared-brief').select();$('#brief-status').textContent='Select and copy the message, then paste it into your Instagram DM.';}
 });
 $('#edit-brief').addEventListener('click',()=>{$('#brief-result').hidden=true;form.hidden=false;fields.name.focus()});
 $('#reset-brief').addEventListener('click',()=>{form.reset();$('#prepared-brief').value='';$('#brief-result').hidden=true;form.hidden=false;if(tool)fields.product.value=tool.interest?'PicRoom — interest only':tool.name;if(project&&!access){fields.reference.value=project.title+' — '+stateLabel(project);fields.service.value='A connected campaign';}updateToolNote();fields.name.focus()});
 $('#download-brief').addEventListener('click',()=>{const blob=new Blob([$('#prepared-brief').value],{type:'text/plain;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=access?'cosmic-humming-access-request.txt':'cosmic-humming-project-brief.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)});
}

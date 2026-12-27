'use strict';
const $ = (q, base=document) => base.querySelector(q);
const $$ = (q, base=document) => [...base.querySelectorAll(q)];
const paths = {
 world: '<circle cx="12" cy="12" r="9.6"/><ellipse cx="12" cy="12" rx="4.2" ry="9.6"/><path d="M2.4 12h19.2"/>',
 mail: '<rect x="2" y="4.4" width="20" height="15.2" rx="2.3"/><path d="m3 6 9 7 9-7"/>',
 menu: '<path d="M3 5h18M3 12h18M3 19h18"/>',
 people: '<circle cx="9.3" cy="7.5" r="3.8"/><path d="M2 20.5v-1.7a5 5 0 0 1 5-5h4.6a5 5 0 0 1 5 5v1.7m0-16.5a3.7 3.7 0 0 1 0 7m2 3c2.6.7 3.7 2.5 3.7 5.5v1"/>',
 atom: '<circle cx="12" cy="12" r="1.35" fill="currentColor"/><ellipse cx="12" cy="12" rx="11.9" ry="4.65" transform="rotate(45 12 12)"/><ellipse cx="12" cy="12" rx="11.9" ry="4.65" transform="rotate(-45 12 12)"/>',
 file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zm0 0v6h6m-12 5h8m-8 4h6"/>',
 server: '<rect x="2.2" y="3" width="19.6" height="7" rx="1.6"/><rect x="2.2" y="14" width="19.6" height="7" rx="1.6"/><path d="M6 6.5h1M6 17.5h1m7-11h4m-4 11h4"/>',
 book: '<path d="M2 4q5-2 10 1 5-3 10-1v15q-5-2-10 1-5-3-10-1zm10 1v15"/>',
 photo: '<rect x="2.5" y="3" width="19" height="18" rx="2"/><circle cx="8" cy="8.5" r="1.6"/><path d="m3 18 6-5 4 3 4-5 4 5"/>',
 prev: '<path d="m14.5 6-6 6 6 6"/>',next: '<path d="m9.5 6 6 6-6 6"/>',down: '<path d="m6 9 6 6 6-6"/>',up:'<path d="m6 15 6-6 6 6"/>',
 plus:'<path d="M12 4v16M4 12h16"/>',close:'<path d="m6 6 12 12m0-12L6 18"/>',
 search:'<circle cx="10.5" cy="10.5" r="7.4"/><path d="m16 16 5.5 5.5"/>',
 copy:'<rect x="8" y="8" width="13" height="14" rx="2"/><path d="M4.5 16H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v.5"/>',
 link:'<path d="m10 14 4-4m-6 1-2 2a4 4 0 1 0 5 6l3-3m-4-8 3-3a4 4 0 1 1 6 6l-3 3"/>',
 pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/>',
 phone:'<path d="M6 2h2l2 6-3 2c1.5 3 3.5 5 7 7l2-3 6 2v2c0 2-2 4-4 4C11 21 3 13 2 6c0-2 2-4 4-4Z"/>',
 award:'<circle cx="12" cy="9" r="6.8"/><path d="m7 14-2 8 7-3 7 3-2-8"/>'
};
const icon = name => '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24">'+paths[name]+'</svg>';
$$('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
const esc = str => String(str ?? '').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;");
const {members, publications, photos, awards, news, copy, contact} = site;
const preview=Boolean(window.ASMD_PREVIEW_ASSETS);
$('#preview-notice').hidden=!preview;
let en=false, slide=0, page=1, group='masters', albumOpen=false, newsOpen=false, photoIndex=0;
const tr=(zh,english)=>en && english?.trim() ? english : zh || '';
const label=item=>tr(item.zh,item.en);
const field=key=>label(copy[key]);
const htmlField=key=>esc(field(key));
const localImage=src=>{ const path=String(src||'').replace(/^\//,''); return /^(?:assets|media)\/(?:[\w-]+\/)*[\w.-]+\.(?:webp|png|jpe?g|gif|avif)$/i.test(path) ? (window.ASMD_PREVIEW_ASSETS?.[path] || path) : ''; };
// ASMD_DYNAMIC_RESEARCH_V1
const legacyTopicPapers=[["10.1016/j.sna.2024.115179","10.1021/acsomega.0c04938"],["10.1016/j.ijhydene.2026.156950","10.1021/acsanm.6c01466"],["10.1039/d1cp01276b","10.1016/j.cej.2025.170510"],["10.1021/acsaem.5c02570","10.1016/j.ijhydene.2025.153002"]];
const subjectAreas=Array.isArray(site.research)?site.research:legacyTopicPapers.map((papers,i)=>{
 const key='topic'+(i+1),r={src:'assets/topic'+i+'.webp',papers};
 for(const part of ['Title','Caption','Body']){const item=copy[key+part]||{},base=part.toLowerCase();r[base+'Zh']=item.zh||'';r[base+'En']=item.en||'';}
 return r;
});
const topicImage=item=>localImage(item.src)||localImage('assets/lattice.webp');

function paperLink(p){
 const raw=p.link || (p.doi ? 'https://doi.org/'+p.doi : '');
 try{
   const url=new URL(raw);
   if(url.protocol==='https:' && !url.username && !url.password){
     return ' href="'+esc(url.href)+'" target="_blank" rel="noopener noreferrer"';
   }
 }catch{}
 return '';
}
function renderCopy(){
 const name=field('labName');
 document.title=(preview?tr('草稿預覽 · ','Draft preview · '):'')+tr(name+' | 逢甲大學 ASMD Lab','ASMD Lab | '+name+', Feng Chia University');
 $('meta[property="og:title"]').content=document.title;
 const description=field('intro').replace(/\s+/g,' ').slice(0,240);
 $('meta[name="description"]').content=$('meta[property="og:description"]').content=description;
 $$('[data-copy]').forEach(el=>el.textContent=field(el.dataset.copy));
 $$('[data-subtitle]').forEach(el=>{
   const {zh,en:subtitle}=copy[el.dataset.subtitle];
   el.hidden=!subtitle?.trim()||subtitle===zh;
   el.textContent=subtitle;
 });
 const {phone,ext,email}=contact;
 const number=phone.replace(/[^\d+]/g,'');
 $('#phone').parentElement.hidden=!number;
 $('#phone').href='tel:'+number+(ext?';ext='+ext.replace(/\D/g,''):'');
 $('#phone').textContent=phone+(ext?tr(' 分機 ',' ext. ')+ext:'');
 $('#map').href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(field('contactAddress'));
 $('#email').parentElement.hidden=$('#contact-action').hidden=!email;
 $('#email').textContent=email;
 $('#email').href=$('#contact-action').href='mailto:'+encodeURIComponent(email).replace('%40','@');
 $$('[data-contact-url]').forEach(a=>{
   let url; try{url=new URL(contact[a.dataset.contactUrl]);}catch{}
   const valid=url?.protocol==='https:'&&!url.username&&!url.password;
   a.hidden=!valid;
   if(valid)a.href=url.href;else a.removeAttribute('href');
 });
}
const search=$('#search'),year=$('#year'),dialog=$('#dialog'),modal=$('#modal');
function setSlide(n){
 slide=(n+3)%3;
 $$('.scene').forEach((img,i)=>img.classList.toggle('active',i===slide));
 $$('.slide').forEach((s,i)=>s.hidden=i!==slide);
 $$('[data-slide]').forEach((b,i)=>b.setAttribute('aria-pressed',i===slide));
}
$$('[data-shift]').forEach(b=>b.onclick=()=>setSlide(slide+Number(b.dataset.shift)));
$$('[data-slide]').forEach(b=>b.onclick=()=>setSlide(Number(b.dataset.slide)));
function swipe(el,action){
 let x=0,y=0;
 el.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});
 el.addEventListener('touchend',e=>{
   const dx=x-e.changedTouches[0].clientX,dy=y-e.changedTouches[0].clientY;
   if(Math.abs(dx)>65 && Math.abs(dx)>Math.abs(dy)*2) action(Math.sign(dx));
 },{passive:true});
}
swipe($('.hero'),d=>setSlide(slide+d));
function renderResearch(){
 $('#topics').innerHTML=subjectAreas.map((item,i)=>
   '<button class="topic" data-topic="'+i+'"><span class="photo-frame"><img src="'+topicImage(item)+'" alt=""></span>'+
   '<strong>'+esc(tr(item.titleZh,item.titleEn))+icon('plus')+'</strong><span class="detail">'+esc(tr(item.captionZh,item.captionEn))+'</span></button>'
 ).join('') || '<p class="note">'+tr('研究方向即將更新。','Research areas will be updated soon.')+'</p>';
}

function renderNews(){
 $('#news').hidden=!news.length;
 if(!news.length)return;
 const toggle=$('#expand-news');
 toggle.hidden=news.length<=3;
 toggle.setAttribute('aria-expanded',newsOpen);
 toggle.textContent=newsOpen?tr('收合消息','Fewer updates'):tr('所有消息','All news');
 $('#news-list').innerHTML=news.slice(0,newsOpen?news.length:3).map((item,i)=>{
   const src=localImage(item.src);
   const content='<time datetime="'+esc(item.date)+'">'+esc(item.date)+'</time><span>'+esc(label(item))+'</span>';
   if(!src&&!tr(item.bodyZh,item.bodyEn))return '<article class="news-item">'+content+'</article>';
   return '<button class="news-item" data-news="'+i+'">'+content+
     (src?'<img loading="lazy" src="'+src+'" alt="">':'')+icon('plus')+'</button>';
 }).join('');
}
$('#expand-news').onclick=()=>{newsOpen=!newsOpen;renderNews()};
function showNews(i){
 const item=news[i],src=localImage(item.src),body=tr(item.bodyZh,item.bodyEn);
 openModal('<article class="modal-text no-cover news-detail"><time>'+esc(item.date)+'</time>'+
   '<h2 id="modal-title">'+esc(label(item))+'</h2>'+
   (body?'<p>'+esc(body)+'</p>':'')+(src?'<img src="'+src+'" alt="">':'')+'</article>');
}
function renderMembers(){
 const groups=new Set(members.map(m=>m.group));
 if(!groups.has(group))group=members[0]?.group;
 $$('[data-group]').forEach(b=>{
   b.hidden=!groups.has(b.dataset.group);
   b.setAttribute('aria-pressed',group===b.dataset.group);
 });
 const list=members.filter(m=>m.group===group);
 const grid=ms=>'<div class="person-grid">'+ms.map(m=>{
   const src=localImage(m.photo);
   const name=label(m),otherName=en?m.zh:m.en;
   const avatar=src?'<img loading="lazy" src="'+src+'" alt="">':
     '<span class="initial" aria-hidden="true">'+esc([...name][0])+'</span>';
   return '<div class="member">'+avatar+'<div><strong>'+esc(name)+'</strong>'+
     (otherName&&name!==otherName?'<span>'+esc(otherName)+'</span>':'')+
     (group!=='alumni'&&m.cohort?'<small>'+esc(m.cohort)+'</small>':'')+'</div></div>';
 }).join('')+'</div>';
 $('#members').innerHTML=group!=='alumni'?grid(list):[...new Set(list.map(m=>m.cohort))].map(c=>
   '<div class="cohort"><h3>'+esc(c)+'</h3>'+grid(list.filter(m=>m.cohort===c))+'</div>'
 ).join('');
}
$$('[data-group]').forEach(b=>b.onclick=()=>{group=b.dataset.group;renderMembers()});
const fold = str => str.normalize('NFKC').toLowerCase().replace(/[–—‐‑−-]/g,'').replace(/\s+/g,' ');
const searchable = publications.map(p=>fold([p.title,p.authors,p.journal,p.doi,p.year].join(' ')));
const size=5;
function renderPapers(){
 const terms=fold(search.value.trim()).split(' ');
 const filtered=publications.filter((p,i)=>(!year.value||year.value==p.year)&&terms.every(t=>searchable[i].includes(t)));
 const total=filtered.length, end=Math.ceil(total/size), start=(page-1)*size;
 $('#result-count').textContent=tr('共 '+total+' 篇論文',total+' publication'+(total===1?'':'s'))+(total?tr('，顯示第 '+(start+1)+'–'+Math.min(total,start+size)+' 篇',' · Showing '+(start+1)+'–'+Math.min(total,start+size)):'');
 const authorName=copy.piName.en.replace(/^(?:(?:prof(?:essor)?|dr)\.?\s+)+/i,'').trim();
 $('#results').innerHTML=filtered.slice(start,start+size).map(p=>{
   const attrs=paperLink(p);
   const authors=authorName?p.authors.split(authorName).map(esc).join('<b>'+esc(authorName)+'</b>'):esc(p.authors);
   const ref=p.doi?'DOI':tr('連結','Link');
   const link=attrs?'<a class="doi"'+attrs+' aria-label="'+ref+' '+esc(p.doi||p.title)+'">'+icon('link')+' '+ref+'</a>':'';
   return '<article class="paper" lang="en"><time>'+esc(p.year)+'</time><div><a'+attrs+'>'+esc(p.title)+'</a><p>'+authors+'</p><cite>'+esc(p.journal)+'</cite></div>'+link+'</article>';
 }).join('')||'<div class="empty">'+tr('找不到符合條件的論文。請嘗試其他關鍵字或年份。','No papers match your search. Try a different term or year.')+'<button class="text-button" id="reset-search">'+tr('清除篩選','Reset filters')+'</button></div>';
 $('#pages').innerHTML='';
 if(end<=1)return;
 function pg(n,title,label){
   return '<button data-page="'+n+'" aria-label="'+label+'" '+(title==n&&page===n?'aria-current="page"':'')+(n<1||n>end?' disabled':'')+'>'+title+'</button>';
 }
 let html=pg(page-1,icon('prev'),tr('上一頁','Previous page'));
 for(let n=1;n<=end;n++){
   if(n===1||n===end||Math.abs(n-page)<=1||page===1&&n===3||page===end&&n===end-2) html+=pg(n,n,tr('第 '+n+' 頁','Page '+n));
   else if(!html.endsWith('</span>'))html+='<span>…</span>';
 }
 $('#pages').innerHTML=html+pg(page+1,icon('next'),tr('下一頁','Next page'));
}
search.oninput=year.onchange=()=>{page=1;renderPapers()};
$('#pages').onclick=e=>{
 const b=e.target.closest('[data-page]');
 if(!b||b.disabled)return;
 page=Number(b.dataset.page); renderPapers();
 $('#pages [aria-current]').focus({preventScroll:true});
 $('#papers').scrollIntoView();
};
$('#results').onclick=e=>{if(e.target.id==='reset-search'){search.value='';year.value='';search.oninput();search.focus()}};
const galleryPhotos=photos.filter(p=>localImage(p.src));
const awardPhotos=awards.filter(p=>localImage(p.src));
let currentAlbum=galleryPhotos;
function renderLife(){
 const gallery=$('#gallery');
 gallery.classList.toggle('compact',!albumOpen&&galleryPhotos.length>=3);
 gallery.innerHTML=galleryPhotos.slice(0,albumOpen?galleryPhotos.length:3).map((p,i)=>
   '<button class="gallery-item" data-photo="'+i+'"><span class="photo-frame"><img src="'+localImage(p.src)+'" loading="lazy" alt=""></span><span class="caption">'+esc(label(p))+'</span></button>'
 ).join('');
 $('#expand-album').hidden=galleryPhotos.length<=3;
 $('#expand-album').setAttribute('aria-expanded',albumOpen);
 $('#expand-album span').textContent=albumOpen?tr('收合相簿','Fewer photos'):tr('所有相片','All photos');
 $('.awards').hidden=!awards.length;
 let photo=0;
 $('#award-list').innerHTML=awards.map(p=>{
   const item=icon('award')+'<span>'+esc(label(p))+'</span>';
   return localImage(p.src)?'<button class="award" data-award="'+(photo++)+'">'+item+icon('plus')+'</button>':'<div class="award">'+item+'</div>';
 }).join('');
}
$('#expand-album').onclick=()=>{albumOpen=!albumOpen;renderLife()};
function openModal(html,light=false){
 dialog.classList.toggle('lightbox',light);
 modal.innerHTML=html;
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;
}
function openTopic(i){
 const item=subjectAreas[i];
 if(!item)return;
 const related=(item.papers||[]).map(doi=>publications.find(p=>String(p.doi||'').toLowerCase()===String(doi).toLowerCase())).filter(Boolean);
 const articles=related.map(p=>'<a'+paperLink(p)+'>'+esc(p.title)+'<span>'+esc(p.journal)+' · '+esc(p.year)+'</span></a>').join('');
 openModal('<img class="modal-cover" src="'+topicImage(item)+'" alt="'+tr('材料結構示意圖','Illustrative rendering')+'">'+
   '<div class="modal-text"><h2 id="modal-title">'+esc(tr(item.titleZh,item.titleEn))+'</h2><p>'+esc(tr(item.bodyZh,item.bodyEn))+'</p>'+
   (articles?'<h3>'+tr('相關論文','Related publications')+'</h3><div class="related">'+articles+'</div>':'')+'</div>');
}

// ASMD_INVESTIGATORS_V7
const investigators=Array.isArray(site.investigators)&&site.investigators.length?site.investigators:[{
 zh:copy.piName.zh,en:copy.piName.en,positionZh:copy.piPosition.zh,positionEn:copy.piPosition.en,
 bioZh:copy.piBio.zh,bioEn:copy.piBio.en,careerZh:copy.piCareer.zh,careerEn:copy.piCareer.en,
 educationZh:copy.piEducation.zh,educationEn:copy.piEducation.en,portrait:contact.portrait,
 facultyUrl:contact.facultyUrl,orcidUrl:contact.orcidUrl,websiteUrl:'',email:'',extraZh:'',extraEn:''
}];
function investigatorLink(url,text){
 const attrs=url?paperLink({link:url}):'';
 return attrs?'<a class="text-button"'+attrs+'>'+esc(text)+'</a>':'';
}
function investigatorTimeline(text){
 const lines=(text||'').split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
 return '<dl class="timeline">'+lines.map(line=>{
   const parts=line.match(/^(\d\S*)\s+(.+)$/);
   return '<div'+(parts?'':' class="undated"')+'><dt>'+esc(parts?.[1])+'</dt><dd>'+esc(parts?.[2]||line)+'</dd></div>';
 }).join('')+'</dl>';
}
function renderInvestigators(){
 const heading=tr('實驗室主持人',investigators.length>1?'Principal investigators':'Principal investigator');
 const navLabel=$('#nav a[href="#pi"]');if(navLabel)navLabel.textContent=tr('主持人',investigators.length>1?'Principal Investigators':'Principal Investigator');
 $('#pi').innerHTML=investigators.map((p,i)=>{
   const src=localImage(p.portrait),name=tr(p.zh,p.en),position=tr(p.positionZh,p.positionEn),bio=tr(p.bioZh,p.bioEn);
   const detail=tr(p.careerZh,p.careerEn)||tr(p.educationZh,p.educationEn)||tr(p.extraZh,p.extraEn);
   const detailButton=detail?'<button class="button outline" data-investigator="'+i+'">'+icon('file')+'<span>'+tr('完整學經歷','Education & career')+'</span></button>':'';
   const email=p.email&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email)?'<a class="text-button" href="mailto:'+esc(encodeURIComponent(p.email).replace('%40','@'))+'">'+icon('mail')+esc(tr('電子郵件','Email'))+'</a>':'';
   const actions=detailButton+investigatorLink(p.facultyUrl,tr('系所師資頁','Faculty profile'))+investigatorLink(p.orcidUrl,'ORCID')+investigatorLink(p.websiteUrl,tr('個人網站','Website'))+email;
   return '<div class="wrap pi-block section investigator-block'+(src?'':' no-portrait')+'">'+
      (src?'<img src="'+esc(src)+'" alt="'+esc(name)+'" width="750" height="750" loading="lazy">':'')+
      '<div class="bio">'+(i===0?'<div class="section-title"><h2>'+esc(heading)+'</h2><span>'+esc(investigators.length>1?'Principal Investigators':'Principal Investigator')+'</span></div>':'')+
      '<h3>'+esc(name)+'</h3>'+(position?'<p class="pi-pos">'+esc(position)+'</p>':'')+(bio?'<p class="bio-text">'+esc(bio)+'</p>':'')+
      (actions?'<div class="row-actions investigator-actions">'+actions+'</div>':'')+'</div></div>';
 }).join('');
}
function showInvestigator(index){
 const p=investigators[index];if(!p)return;
 const career=tr(p.careerZh,p.careerEn),education=tr(p.educationZh,p.educationEn),extra=tr(p.extraZh,p.extraEn);
 openModal('<div class="modal-text no-cover"><h2 id="modal-title">'+esc(tr(p.zh,p.en))+'</h2>'+
   (career?'<h3>'+tr('研究與教學經歷','Research and teaching')+'</h3>'+investigatorTimeline(career):'')+
   (education?'<h3>'+tr('學歷','Education')+'</h3>'+investigatorTimeline(education):'')+
   (extra?'<h3>'+tr('其他資訊','Additional information')+'</h3><p>'+esc(extra)+'</p>':'')+'</div>');
}
function timeline(key){
 const lines=field(key).split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
 return '<dl class="timeline">'+lines.map(line=>{
   const parts=line.match(/^(\d\S*)\s+(.+)$/);
   return '<div><dt>'+esc(parts?.[1])+'</dt><dd>'+esc(parts?.[2]||line)+'</dd></div>';
 }).join('')+'</dl>';
}
function showInfo(key){
 const compute='<div class="compute"><img src="'+localImage('assets/server.webp')+'" alt="'+tr('實驗室的機架式伺服器','Lab servers')+'">'+
   '<div><h2 id="modal-title">'+tr('運算資源','Computing resources')+'</h2><h3>'+tr('運算叢集','Computing cluster')+
   '</h3><p>'+htmlField('computeCluster')+'</p><h3>'+tr('模擬軟體','Simulation software')+'</h3><p>'+htmlField('computeSoftware')+'</p></div></div>';
 const bio='<h2 id="modal-title">'+htmlField('piName')+'</h2><h3>'+tr('研究與教學經歷','Research and teaching')+'</h3>'+
   timeline('piCareer')+'<h3>'+tr('學歷','Education')+'</h3>'+timeline('piEducation');
 openModal('<div class="modal-text no-cover">'+(key==='compute'?compute:bio)+'</div>');
}
function showPhoto(n,album=currentAlbum){
 if(!album[n])return;
 currentAlbum=album;
 photoIndex=n;
 const item=album[n],title=esc(label(item));
 const arrow=(d,name,text)=>album.length>1?'<button data-move="'+d+'" class="round" aria-label="'+text+'">'+icon(name)+'</button>':'';
 openModal('<img class="main-photo" src="'+localImage(item.src)+'" alt="'+title+'"><div class="photo-controls">'+
   arrow(-1,'prev',tr('上一張','Previous photo'))+'<div aria-live="polite"><h2 id="modal-title">'+title+'</h2>'+
   '<p>'+(n+1)+' / '+album.length+'</p></div>'+arrow(1,'next',tr('下一張','Next photo'))+'</div>',true);
}
function movePhoto(dir){
 const len=currentAlbum.length;
 if(len<2)return;
 const focus=document.activeElement.dataset.move;
 showPhoto((photoIndex+dir+len)%len);
 if(focus)$('[data-move="'+focus+'"]').focus({preventScroll:true});
}
dialog.onclick=e=>{
 if(e.target!==dialog)return;
 const r=dialog.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) dialog.close();
};
$('.close').onclick=()=>dialog.close();
dialog.addEventListener('close',()=>{modal.innerHTML=''});
swipe(dialog,d=>{if(dialog.classList.contains('lightbox'))movePhoto(d)});
document.addEventListener('click',e=>{
 const b=e.target.closest('button');
 if(b){
   const data=b.dataset;
   if(data.topic!==undefined)openTopic(Number(data.topic));
   if(data.modal)showInfo(data.modal);
   if(data.investigator!==undefined)showInvestigator(Number(data.investigator));
   if(data.news!==undefined)showNews(Number(data.news));
   if(data.photo!==undefined)showPhoto(Number(data.photo),galleryPhotos);
   if(data.award!==undefined)showPhoto(Number(data.award),awardPhotos);
   if(data.move)movePhoto(Number(data.move));
 }
 if(!e.target.closest('#menu'))setMenu(false);
});
function setMenu(open){
 if($('#nav').classList.contains('is-open')===open)return;
 $('#nav').classList.toggle('is-open',open);
 $('#menu').setAttribute('aria-expanded',open);
 $('#menu').innerHTML=icon(open?'close':'menu');
}
$('#menu').onclick=e=>{
 e.stopPropagation();
 const opening=!$('#nav').classList.contains('is-open');
 setMenu(opening);
 if(opening&&e.detail===0)$('#nav a').focus();
};
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&$('#nav').classList.contains('is-open')){setMenu(false);$('#menu').focus()}
 if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
 const dir=e.key==='ArrowLeft'?-1:1;
 if(dialog.open&&dialog.classList.contains('lightbox'))movePhoto(dir);
 else if(e.target.closest('.hero-controls'))setSlide(slide+dir);
});
document.addEventListener('focusin',e=>{if(!e.target.closest('header'))setMenu(false)});
let copyTimer;
$('#copy').onclick=async()=>{
 const status=$('.copy-status'),mail=contact.email;
 try{
   await navigator.clipboard.writeText(mail);
   status.textContent=tr('已複製','Copied');
 }catch{
   const range=document.createRange();
   range.selectNodeContents($('#copy').previousElementSibling);
   const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);
   status.textContent=document.execCommand('copy')?tr('已複製','Copied'):tr('已選取信箱','Email selected');
 }
 clearTimeout(copyTimer);copyTimer=setTimeout(()=>status.textContent='',2600);
};
for(const [key,empty] of [['team',!members.length],['papers',!publications.length],['life',!galleryPhotos.length&&!awards.length]]){
 if(!empty)continue;
 $('#'+key).hidden=true;
 $$('a[href="#'+key+'"]').forEach(a=>a.hidden=true);
}
// ASMD_CUSTOM_PAGES_V6
const customPages=(Array.isArray(site.customPages)?site.customPages:[]).filter(p=>p.published&&/^custom-[a-f0-9]{24}$/.test(p.id));
function mountCustomPages(){
 if(!customPages.length)return;
 const nav=$('#nav'),contactSection=$('#contact');
 $('header').classList.add('asmd-has-custom');
 const items=customPages.map(p=>'<a href="#'+p.id+'" data-en="'+esc(p.titleEn)+'">'+esc(p.titleZh)+'</a>').join('');
 nav.querySelector('.compact-contact').insertAdjacentHTML('beforebegin',items);
 contactSection.insertAdjacentHTML('beforebegin',customPages.map(p=>'<section id="'+p.id+'" class="wrap section custom-page" aria-labelledby="'+p.id+'-title"></section>').join(''));
}
function renderCustomPages(){
 for(const p of customPages){
   const intro=tr(p.introZh,p.introEn);
   const content=p.items.map(item=>{
     const src=localImage(item.src),body=tr(item.bodyZh,item.bodyEn);
     const attrs=item.link?paperLink({link:item.link}):'';
     const linkText=tr(item.linkZh,item.linkEn)||tr('查看詳細資訊','Learn more');
     return '<article class="custom-entry'+(src?' has-image':'')+'"><div class="custom-entry-text"><h3>'+esc(tr(item.titleZh,item.titleEn))+'</h3>'+
       (body?'<p>'+esc(body)+'</p>':'')+(attrs?'<a class="custom-entry-link text-button"'+attrs+'>'+esc(linkText)+icon('link')+'</a>':'')+'</div>'+
       (src?'<img class="custom-entry-image" loading="lazy" src="'+esc(src)+'" alt="'+esc(tr(item.titleZh,item.titleEn))+'">':'')+'</article>';
   }).join('');
   $('#'+p.id).innerHTML='<div class="heading"><div class="section-title"><h2 id="'+p.id+'-title">'+esc(tr(p.titleZh,p.titleEn))+'</h2>'+
      (p.titleEn?'<span>'+esc(p.titleEn)+'</span>':'')+'</div></div>'+
      (intro?'<p class="custom-intro">'+esc(intro)+'</p>':'')+
      (content?'<div class="custom-entries">'+content+'</div>':intro?'':'<p class="note">'+tr('內容即將更新。','Content will be updated soon.')+'</p>');
 }
}
function fitCustomNavigation(){
 if(!customPages.length)return;
 const header=$('header'),nav=$('#nav');
 const wasCompact=header.classList.contains('asmd-nav-compact');
 header.classList.remove('asmd-nav-compact');
 const compact=innerWidth>1080&&nav.scrollWidth>nav.clientWidth+1;
 header.classList.toggle('asmd-nav-compact',compact);
 if(wasCompact&&!compact&&innerWidth>1080)setMenu(false);
}
mountCustomPages();
if(customPages.length){
 window.addEventListener('resize',fitCustomNavigation);
 if(document.fonts?.ready)document.fonts.ready.then(fitCustomNavigation);
 window.addEventListener('load',()=>{
   const target=customPages.find(p=>'#'+p.id===window.location.hash);
   if(target)document.getElementById(target.id)?.scrollIntoView({behavior:'instant'});
 },{once:true});
}
const links=$$('nav a:not(.compact-contact), .contact-btn').filter(a=>!a.hidden);
const sections=links.map(a=>$(a.hash));
function markNav(){
 const pos=$('header').offsetHeight+Math.min(170,innerHeight*.27);
 let n=0;
 sections.forEach((sec,i)=>{if(sec.getBoundingClientRect().top<=pos)n=i});
 if(scrollY+innerHeight>=document.documentElement.scrollHeight-4)n=sections.length-1;
 if(links[n].hasAttribute('aria-current'))return;
 links.forEach((link,i)=>i===n?link.setAttribute('aria-current','location'):link.removeAttribute('aria-current'));
}
window.addEventListener('scroll',markNav,{passive:true});
window.addEventListener('resize',()=>{if(innerWidth>1080)setMenu(false);markNav()});
$$('[data-en]').forEach(el=>el.dataset.zh=el.textContent);
year.innerHTML='<option value=""></option>'+[...new Set(publications.map(p=>p.year))].sort((a,b)=>b-a).map(y=>'<option>'+esc(y)+'</option>').join('');
function render(){
 document.documentElement.lang=en?'en':'zh-Hant-TW';
 $$('[data-en]').forEach(el=>el.textContent=tr(el.dataset.zh,el.dataset.en));
 renderCopy();
 renderInvestigators();
 $('#lang span').textContent=tr('EN','繁中');
 search.placeholder=tr('搜尋論文、作者或期刊','Title, author or journal');
 year.options[0].textContent=tr('所有年份','All years');
 const labels=[
  ['#lang','Switch to English','切換至繁體中文'],['#nav','主選單','Main menu'],['#home','實驗室介紹','About the lab'],
  ['#menu','選單','Menu'],['#copy','複製信箱','Copy email address'],['.close','關閉','Close'],
  ['[data-shift="-1"]','上一張','Previous slide'],['[data-shift="1"]','下一張','Next slide'],
  ['[data-slide="0"]','實驗室簡介','Lab overview'],['[data-slide="1"]','材料模擬','Materials modeling'],['[data-slide="2"]','加入研究團隊','Join us'],
  ['#year','發表年份','Year published'],['#search','搜尋論文、作者或期刊','Search by title, author or journal']
 ];
 labels.forEach(([s,z,e])=>$(s).setAttribute('aria-label',tr(z,e)));
 renderResearch();renderNews();renderMembers();renderPapers();renderLife();renderCustomPages();fitCustomNavigation();markNav();
}
$('#lang').onclick=()=>{
 const current=sections[links.findIndex(a=>a.hasAttribute('aria-current'))];
 const prev=current?.getBoundingClientRect().top;
 en=!en;
 try{localStorage.setItem('asmd-language',en?'en':'zh')}catch{}
 render();
 if(current)window.scrollBy({top:current.getBoundingClientRect().top-prev,behavior:'instant'});
};
try{en=localStorage.getItem('asmd-language')==='en'}catch{}
render();


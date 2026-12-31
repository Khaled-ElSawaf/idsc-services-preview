// Apply local content before rendering. The public site needs no running server.
const contentManager=(()=>{
 const edits=window.siteContent||{},get=(key,value)=>edits[key]??value;
 const original=new WeakMap(),locale=0;
 for(const k of Object.keys(edits)){
 const m=k.match(/^org:(custom-[a-f0-9-]+):0$/);
 if(m)clientRecords[m[1]]=[edits[k],edits['org:'+m[1]+':1']||edits[k],m[1]];
 }
 const layout=serviceLayout(edits);
 const ordered=layout.flatMap(g=>g.items);
 catalog.sort((a,b)=>ordered.indexOf(a.id)-ordered.indexOf(b.id));
 for(const s of catalog){
 for(const [i,key] of ['ar','en'].entries()){
 s[key]=get('title:'+s.id+':'+i,s[key]);
 const k=i?'ei':'items',items=edits['offers:'+s.id+':'+i];if(items)s[k]=items.split('\n').map(v=>v.trim()).filter(Boolean)
 }
 let ids=edits['members:'+s.id];if(ids)clientsByService[s.id]=ids.split(',').filter(id=>Object.hasOwn(clientRecords,id));
 }
 for(const [id,row] of Object.entries(clientRecords))for(let i=0;i<2;i++)row[i]=get('org:'+id+':'+i,row[i]);
 sponsorTiers.forEach((t,i)=>t[4]=Number(get('price:'+i,t[4])));
 const base=(node,value)=>{if(!original.has(node))original.set(node,value);return original.get(node)};
 function apply(page,lang){
 const service=page?.id,scope=service||'home',seen=new Map();
 const root=service?document.querySelector('#detail'):document.querySelector('#main');
 const shared=[document.querySelector('header'),document.querySelector('#contact'),document.querySelector('footer')];
 for(const area of [root,...shared]){
 const group=area===root?scope:'shared';
 const walker=document.createTreeWalker(area,NodeFilter.SHOW_TEXT);
 let n;
 while(n=walker.nextNode()){
 const el=n.parentElement;
 if(el.closest('.project-meta')&&Object.values(clientRecords).some(r=>r[lang]===n.textContent.trim()))continue;
 if(!n.textContent.trim()||el.closest('script,style,svg,#lang,#placeChoices,#placeStatus,#serviceSelect,.client-logo span,.detail-hero h1,.sponsor-tiers strong,.project-card bdi,#sponsorTier,#contactEmail,a[href^="tel:"],.detail-grid > div:first-child ul:not(.track-list)'))continue;
 const old=base(n,n.textContent),v=old.trim();
 if(!/[\p{L}\p{N}]/u.test(v))continue;
 const card=el.closest('.service-entry');
 if(el.dataset.group||(card&&el.matches('strong')))continue;
 let key='txt:'+group+':'+lang+':'+(card?card.hash+':':'')+v;
 const count=seen.get(key)||0;seen.set(key,count+1);key+=':'+count;
 const value=get(key,v);
 n.textContent=old.replace(v,()=>value)
 }
 for(const img of area.querySelectorAll('img,video[poster]')){
 const poster=img.tagName==='VIDEO',attr=poster?'poster':'src',src=base(img,img.getAttribute(attr));
 if(!src?.startsWith('assets/'))continue;
 const url=get((poster?'poster:':'img:')+src,src);
 if(img.getAttribute(attr)!==url)img.setAttribute(attr,url);
 const a=img.closest('a.story-art');if(a)a.setAttribute('href',url);
 }
 for(const a of area.querySelectorAll('a[href]')){
 if(a.matches('.story-art,#contactEmail,[href^="tel:"],[href^="#"]')||a.closest('.map-tools'))continue;
 const href=base(a,a.getAttribute('href'));
 if(!href||!(/^(https?:|assets\/)/i.test(href)))continue;
 const url=get('link:'+href,href);
 if(url!==href&&/^https?:\/\//i.test(url)){
 a.setAttribute('href',url);const domain=a.querySelector('.project-meta bdi');if(domain)domain.textContent=new URL(url).hostname+' ↗'
 }
 }
 }
 for(const [name,selector,prefix] of [['phone','a[href^="tel:"]','tel:'],['email','#contactEmail','mailto:']]){
 const a=document.querySelector(selector),v=base(a,a.textContent.trim()),value=get('contact:'+name,v);
 a.textContent=value;a.setAttribute('href',prefix+(name==='phone'&&/^01\d{9}$/.test(value)?'+2':'')+value)
 }
 const hero=root.querySelector(service?'.detail-hero':'#home');
 const src=service?'assets/idsc-pattern.svg':'assets/idsc.jpeg';
 const bg=get('bg:'+scope,src);
 if(bg!==src){hero.style.backgroundImage='linear-gradient(90deg,#012e4299,#00364bde),url("'+bg+'")';hero.style.backgroundSize='cover';hero.style.backgroundPosition='center'}
 }
 return {apply,locale}
})();


const translations={meetingAddress:'Meeting address *',meetingMap:'Meeting location on Google Maps (optional)',findPlace:'Search',clearPlace:'Remove location',meetingDate:'Proposed meeting date *',meetingTime:'Proposed meeting time *',gov:'Cabinet of Ministers',center:'Information and Decision Support Center',home:'Home',services:'Services',contact:'Contact',request:'Request a service',eyebrow:'For organizations and institutions',headline:'IDSC Services',intro:'We bring research expertise, digital technology and visual creativity together to help your organization transform and make better decisions.',explore:'Explore services →',ctaHead:'Let’s discuss your organization’s needs',ctaSub:'Start with an inquiry or request a tailored proposal for one or several services.',cOver:'Client services',cSub:'Choose a service and describe your needs to prepare your request.',business:'Business Development Department',contactnote:'For service inquiries and proposals',name:'Name *',org:'Organization *',email:'Email *',phone:'Phone',reason:'Request type',chosen:'Requested service',notes:'Requirements *',formnote:'Prototype only: prepares a message in your email application without sending it. Help desk integration requires internal approval and technical work.',mail:'Send',download:'Save request as file',official:'Official IDSC website ↗',draft:'Unpublished prototype for internal review. Services, publication and pricing are subject to IDSC approval.'};
const translated=[...document.querySelectorAll('[data-t]')].map(el=>({el,ar:el.innerHTML,en:translations[el.dataset.t]}));
let lng=contentManager.locale;
const $=s=>document.querySelector(s), tr=(a,b)=>lng?b:a, label=s=>lng?s.en:s.ar, desc=s=>lng?s.e:s.a;
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const asset=s=>'assets/'+s;
function notify(x){$('#toast').textContent=x;$('#toast').classList.add('show');setTimeout(()=>$('#toast').classList.remove('show'),2500)}
function options(o){return Object.entries(o).map(([k,v])=>'<option value="'+k+'">'+v[lng]+'</option>').join('')}
function render(){document.documentElement.lang=lng?'en':'ar';document.documentElement.dir=lng?'ltr':'rtl';translated.forEach(({el,ar,en})=>el.innerHTML=lng?en:ar);$('#lang').textContent=lng?'AR':'EN';$('#services').setAttribute('aria-label',tr('خدمات المركز','IDSC Services'));let current=$('#serviceSelect').value;$('#serviceSelect').innerHTML='<option value="">'+tr('اختر الخدمة / عدة خدمات','Select service / multiple services')+'</option>'+catalog.map(s=>'<option value="'+s.id+'">'+esc(label(s))+'</option>').join('');$('#serviceSelect').value=current;let r=$('#reason').value;$('#reason').innerHTML='<option value="proposal">'+tr('طلب عرض فني ومالي','Request a proposal')+'</option><option value="inquiry">'+tr('استفسار','Inquiry')+'</option><option value="support">'+tr('متابعة خدمة قائمة','Follow up on an existing service')+'</option><option value="meeting">'+tr('طلب اجتماع تعريفي','Request an introductory meeting')+'</option>';if(r)$('#reason').value=r;syncMeetingFields();syncSponsor();renderCards();route(false)}
const serviceHints = {
  "virtual-tours": [
    "تصوير بانورامي وأفلام وثائقية",
    "360° photography and documentaries"
  ],
  "websites": [
    "مواقع رسمية وخدمات إلكترونية",
    "Institutional sites and online services"
  ],
  "systems": [
    "إدارة الموارد والمعرفة",
    "Resource and knowledge management"
  ],
  "smart-library": [
    "إدارة المكتبات وإتاحة المعرفة",
    "Library management and access to knowledge"
  ],
  "dashboards": [
    "تحليل البيانات ومتابعة الأداء",
    "Data analysis and performance tracking"
  ],
  "infrastructure": [
    "استشارات تقنية وشبكات وأمن معلومات",
    "IT consulting, networks and security"
  ],
  "hosting": [
    "استضافة المواقع والتطبيقات والبيانات",
    "Web, application and data hosting"
  ],
  "mobile": [
    "تطوير التطبيقات وربط الخدمات",
    "App development and integration"
  ],
  "documentation": [
    "رقمنة الوثائق وفهرستها وحفظها",
    "Document digitization and archiving"
  ],
  "polls": [
    "بحوث الرأي العام وقياس الرضا",
    "Public opinion and satisfaction surveys"
  ],
  "research": [
    "دراسات قطاعية وتقارير السوق",
    "Sector studies and market reports"
  ],
  "strategies": [
    "إعداد الخطط الوطنية ومتابعة التنفيذ",
    "National planning and monitoring"
  ],
  "training": [
    "تدريب وبناء قدرات",
    "Training and capacity building"
  ],
  "design": [
    "هويات بصرية وحملات رقمية ونشر إلكتروني",
    "Visual identities, digital campaigns and publishing"
  ],
  "sponsorship": [
    "فرص الرعاية والأسعار وخطوات المشاركة",
    "Opportunities, pricing and how to participate"
  ]
};
function renderCards(){
 const sections=serviceLayout(window.siteContent);
 $('#cards').innerHTML=sections.filter(g=>g.items.length).map(g=>{
   const links=g.items.map(id=>{
     const service=catalog.find(s=>s.id===id);
     return '<a class="service-entry" href="#service/'+id+'"><strong>'+esc(label(service))+'</strong><span>'+esc(serviceHints[id][lng])+'</span></a>';
   }).join('');
   return '<section class="service-group" aria-labelledby="group-'+g.id+'"><h2 id="group-'+g.id+'" data-group="'+g.id+'">'+esc(tr(g.ar,g.en))+'</h2><div class="group-items">'+links+'</div></section>';
 }).join('');
}
// Source pages are from the previous-projects brochure, except for the Academy catalogue.
function serviceOffer(s){
 if(s.id!=='training')return list(lng?s.ei:s.items);
 return '<ul class="track-list">'+academyTracks.map((t,i)=>'<li><button type="button" data-track="track-'+i+'">'+esc(t.title[lng])+'</button></li>').join('')+'</ul>';
}
function list(items){return '<ul>'+items.map(i=>'<li>'+esc(i)+'</li>').join('')+'</ul>'}
function route(scroll=true){document.querySelector('#detail video')?.pause?.();let hash=location.hash||'#home';if(hash==='#service/marketing'){hash='#service/design';history.replaceState(null,'',hash)}let m=hash.match(/^#service\/([\w-]+)$/);let s=m&&catalog.find(x=>x.id===m[1]);document.title=(s?label(s)+' | ':'')+tr('خدمات المركز','IDSC Services');if(s){$('#main').classList.add('hide');$('#detail').classList.add('open');$('#detail').innerHTML='<div class="detail-hero"><div class="wrap"><a class="back" href="#services">'+tr('← العودة إلى كل الخدمات','← Back to all services')+'</a><h1>'+esc(label(s))+'</h1><p>'+esc(desc(s))+'</p><div class="actions"><button class="btn" data-request="'+s.id+'">'+(s.id==='sponsorship'?tr('استفسر عن الرعاية','Inquire about sponsorship'):tr('اطلب هذه الخدمة','Request this service'))+'</button><button class="btn outline" id="share">'+tr('نسخ رابط الخدمة','Copy service link')+'</button></div></div></div>'
  + '<div class="wrap"><div class="detail-grid"><div><article class="detail-box"><h2>'+tr('ما الذي نقدمه؟','What we offer')+'</h2>'+serviceOffer(s)+'</article>'+'</div><aside><div class="detail-box"><h2>'+tr('لمن تناسب هذه الخدمة؟','Suitable organizations')+'</h2>'+list(s.sectors.map(k=>sectors[k][lng]))+'</div></aside></div>'
  +(s.id==='dashboards'?'<article class="detail-box"><h2>'+tr('مثال تفاعلي توضيحي','Interactive illustration')+'</h2><div class="mini-demo"><label for="period">'+tr('الفترة (بيانات افتراضية)','Period (synthetic data)')+'</label> <select id="period"><option>2025</option><option>2026</option></select><div class="bars" id="bars">'+[38,56,49,77,65,88].map(n=>'<div style="height:'+n+'%"></div>').join('')+'</div></div></article>':'')
  +(s.id==='sponsorship'?sponsorshipPage():serviceMaterials(s))+'</div>'
  +projectGallery(s.id)+clientSection(s.id);
$('#share').onclick=async()=>{try{await navigator.clipboard.writeText(location.href);notify(tr('تم نسخ الرابط','Link copied'))}catch{prompt(tr('انسخ الرابط التالي:','Copy this link:'),location.href)}};if($('#period'))$('#period').onchange=()=>{let v=$('#period').value==='2026'?[58,70,64,92,85,95]:[38,56,49,77,65,88];[...$('#bars').children].forEach((x,i)=>x.style.height=v[i]+'%')};if(scroll)window.scrollTo(0,0)}else{$('#main').classList.remove('hide');$('#detail').classList.remove('open');if(scroll){let id=hash.slice(1);setTimeout(()=>document.getElementById(id)?.scrollIntoView({behavior:'smooth'}),30)}}contentManager.apply(s,lng)}
let selectedPlace=null, placeRequest, pickerLanguage;
const searchBox=$('#placeSearch'), mapFrame=$('#placeMap'), choices=$('#placeChoices'), statusBox=$('#placeStatus');
function drawMap(query){
  mapFrame.src='https://www.google.com/maps?output=embed&gl=eg&hl='+tr('ar','en')+
    (query?'&q='+encodeURIComponent(query)+'&z=16':'&ll=26.82,30.80&z=5');
}
function showPicker(){
  if(pickerLanguage===lng)return;
  pickerLanguage=lng;
  placeRequest?.abort();
  searchBox.placeholder=tr('ابحث عن مكان داخل مصر','Search for a place in Egypt');
  choices.replaceChildren();
  statusBox.textContent=selectedPlace?placeMessage(selectedPlace):'';
  drawMap(selectedPlace?.query);
}
function placeMessage(place){
  return (place.byName?tr('تم الحفظ بالاسم فقط: ','Saved by name only: '):tr('تم تحديد الموقع: ','Selected location: '))+place.name;
}
function selectPlace(place){
  selectedPlace=place;
  searchBox.value=place.name;
  choices.replaceChildren();
  statusBox.textContent=placeMessage(place);
  $('#placeClear').hidden=false;
  drawMap(place.query);
}
function clearSelection(){
  placeRequest?.abort();
  choices.replaceChildren();
  statusBox.textContent='';
  $('#placeClear').hidden=true;
  if(selectedPlace||mapFrame.src.includes('&q='))drawMap();
  selectedPlace=null;
}
function placeOption(label,place){
  const btn=document.createElement('button');
  btn.type='button';
  btn.textContent=label;
  if(place)btn.onclick=()=>selectPlace(place);
  choices.append(btn);
  return btn;
}
// Configure a website-restricted Maps JavaScript key with Places API (New) on the hosted site.
const mapsBrowserKey='';
let placesLoader;
function loadPlaces(){
  if(!placesLoader)placesLoader=new Promise((resolve,reject)=>{
    const script=document.createElement('script');
    script.src='https://maps.googleapis.com/maps/api/js?'+new URLSearchParams({key:mapsBrowserKey,libraries:'places',region:'EG',language:tr('ar','en'),v:'weekly'});
    script.onload=()=>resolve(google.maps.importLibrary('places'));
    script.onerror=reject;
    document.head.append(script);
  });
  return placesLoader;
}
async function googleOptions(q,signal){
  const {AutocompleteSuggestion,AutocompleteSessionToken}=await loadPlaces();
  const {suggestions}=await AutocompleteSuggestion.fetchAutocompleteSuggestions({
    input:q,includedRegionCodes:['eg'],language:tr('ar','en'),sessionToken:new AutocompleteSessionToken()
  });
  if(signal.aborted)return false;
  for(const {placePrediction:prediction} of suggestions){
    if(!prediction)continue;
    const name=prediction.text.toString();
    const btn=placeOption(name,null);
    btn.onclick=async()=>{
      btn.disabled=true;
      try{
        const place=prediction.toPlace();
        await place.fetchFields({fields:['location','addressComponents']});
        if(signal.aborted||!btn.isConnected)return;
        const country=place.addressComponents.find(c=>c.types.includes('country'));
        if(country?.shortText!=='EG'||!place.location)throw Error();
        selectPlace({name,query:place.location.lat()+','+place.location.lng()});
      }catch{
        if(signal.aborted||!btn.isConnected)return;
        btn.disabled=false;
        statusBox.textContent=tr('تعذّر تأكيد الموقع داخل مصر. اختر نتيجة أخرى.','Could not verify this location in Egypt. Select another result.');
      }
    };
  }
  if(!choices.childElementCount)return false;
  const attribution=document.createElement('img');
  attribution.src='https://maps.gstatic.com/mapfiles/api-3/images/powered-by-google-on-white3.png';
  attribution.alt='Powered by Google';
  choices.append(attribution);
  statusBox.textContent=tr('اختر مكانًا داخل مصر','Select a location in Egypt');
  return true;
}
function placeKey(text){
  return text.toLowerCase().normalize('NFKD').replace(/[\u064B-\u065Fـ]/g,'').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[^a-z0-9ء-ي]+/g,' ').trim();
}
async function findPlace(){
  const q=searchBox.value.trim();
  clearSelection();
  if(!q){searchBox.focus();return}
  const key=placeKey(q);
  if(/^(?:(?:ال)?معهد (?:ال)?تخطيط (?:ال)?قومي|inp|(?:the )?institute (?:of|for) national planning|national planning institute)(?: (?:ب?مدينه نصر|ب?القاهره|مصر|nasr city|cairo|egypt|inp))*$/.test(key)){
    const name=tr('معهد التخطيط القومي، تقاطع الطيران وصلاح سالم، مدينة نصر، القاهرة','Institute of National Planning, Al Tayaran and Salah Salem, Nasr City, Cairo');
    const query='30.0796394,31.3173273';
    drawMap(query);
    placeOption(name,{name,query});
    statusBox.textContent=tr('اضغط على اسم المعهد لتأكيد موقع الاجتماع','Select the institute to confirm the meeting location');
    return;
  }
  if(/^(?:idsc|مركز (?:المعلومات|معلومات)(?: ودعم اتخاذ القرار)?(?: بمجلس الوزراء| مجلس الوزراء)?|information and decision support cent(?:er|re))$/.test(key)){
    const address='مركز المعلومات ودعم اتخاذ القرار، الحي الحكومي، العاصمة الإدارية الجديدة، مصر';
    const name=tr(address,'IDSC, Government District, New Administrative Capital, Egypt');
    placeOption(name,{name,query:address,byName:true});
    statusBox.textContent=tr('اختر عنوان المركز الرسمي واعرضه على الخريطة','Select the official IDSC address to view it on the map');
    return;
  }
  const request=placeRequest=new AbortController();
  let timedOut=false; const timeout=setTimeout(()=>{timedOut=true;request.abort()},20000);
  statusBox.textContent=tr('جارٍ البحث…','Searching…');
  try{
    if(mapsBrowserKey){
      try{if(await googleOptions(q,request.signal))return}catch{ /* Use the open geocoder if Places is unavailable. */ }
      if(request.signal.aborted)return;
    }
    const params=new URLSearchParams({q,limit:15,bbox:'24.69,21.70,36.90,31.80',lat:30.0444,lon:31.2357});
    if(lng)params.set('lang','en');
    const response=await fetch('https://photon.komoot.io/api/?'+params,{signal:request.signal,credentials:'omit',referrerPolicy:'no-referrer'});
    if(!response.ok)throw Error();
    const data=await response.json();
    if(request.signal.aborted)return;
    const tokens=key.split(' ').filter(t=>t.length>1);
    const matches=data.features.map(item=>{
      const p=item.properties;
      const words=placeKey([p.name,p.street,p.city,p.district,p.state,p.country].join(' '));
      const score=tokens.filter(t=>words.includes(t)).length;
      return {item,score,words};
    }).filter(({score,words})=>tokens.length<2||score>=Math.ceil(tokens.length*.6)||(/[ء-ي]/.test(key)&&!/[ء-ي]/.test(words)))
      .sort((a,b)=>b.score-a.score);
    for(const {item} of matches){
      const [lon,lat]=item.geometry.coordinates,p=item.properties;
      if(p.countrycode?.toUpperCase()!=='EG'||!Number.isFinite(lon)||!Number.isFinite(lat))continue;
      if(choices.childElementCount>=6)break;
      const name=[...new Set([p.name,p.housenumber,p.street,p.district,p.city,p.state,p.country].filter(Boolean))].join(tr('، ',', '));
      if(name)placeOption(name,{name,query:lat+','+lon});
    }
  }catch(e){
    if(request!==placeRequest||request.signal.aborted&&!timedOut)return;
    statusBox.textContent=tr('تعذّر الاتصال بخدمة البحث. حاول مرة أخرى أو اكتفِ بعنوان الاجتماع.','Search unavailable. Retry or enter just the meeting address.');
    return;
  }finally{clearTimeout(timeout)}
  if(choices.childElementCount){
    statusBox.textContent=tr('اختر مكانًا لتثبيته على الخريطة','Choose a result to pin it on the map');
  }else{
    statusBox.textContent=tr('لم نجد مكانًا مطابقًا داخل مصر. جرّب اسمًا أقصر مع المدينة أو المحافظة.','No matches in Egypt. Try a shorter name with the city or governorate.');
  }
}
$('#placeFind').onclick=findPlace;
searchBox.oninput=clearSelection;
searchBox.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();findPlace()}};
$('#placeClear').onclick=()=>{searchBox.value='';clearSelection();searchBox.focus()};


function syncMeetingFields(){
  const fields=$('#meetingFields');
  fields.hidden=fields.disabled=$('#reason').value!=='meeting';
  if(!fields.hidden)showPicker();
}
$('#serviceSelect').addEventListener('change',syncSponsor);
window.addEventListener('pageshow',syncSponsor);
$('#reason').addEventListener('change',syncMeetingFields);
window.addEventListener('pageshow',syncMeetingFields);
function meetingLines(){
  if($('#reason').value!=='meeting')return [];
  const lines=Array.from($('#meetingFields').querySelectorAll('input[required]'))
    .filter(input=>input.value.trim())
    .map(input=>input.labels[0].textContent.replace(/ (?:\*|\((?:اختياري|optional)\))$/, '')+': '+input.value.trim());
  if(selectedPlace)lines.push(tr('موقع الاجتماع','Meeting location')+': '+selectedPlace.name+'\nhttps://www.google.com/maps/search/?api=1&query='+encodeURIComponent(selectedPlace.query));
  return lines;
}
function formText(){let s=catalog.find(x=>x.id===$('#serviceSelect').value);return [tr('طلب خدمة من مركز المعلومات ودعم اتخاذ القرار','IDSC service request'),'',tr('الاسم','Name')+': '+$('#name').value,tr('الجهة','Organization')+': '+$('#org').value,tr('البريد الإلكتروني','Email')+': '+$('#email').value,tr('الهاتف','Phone')+': '+$('#phone').value,tr('نوع الطلب','Request type')+': '+$('#reason').selectedOptions[0].text,tr('الخدمة','Service')+': '+(s?label(s):tr('لم يتم التحديد','Not selected')),...meetingLines(),...sponsorLines(),tr('التفاصيل','Details')+': '+$('#notes').value].join('\n')}
$('#lang').onclick=()=>{lng=1-lng;render()};document.addEventListener('click',e=>{const track=e.target.closest('[data-track]');if(track){const card=document.getElementById(track.dataset.track);card.focus({preventScroll:true});card.scrollIntoView({block:'start'});return}let b=e.target.closest('[data-request]');if(b){$('#serviceSelect').value=b.dataset.request;syncSponsor();if(b.dataset.request==='sponsorship'){$('#reason').value='inquiry';syncMeetingFields()}$('#contact').scrollIntoView({behavior:'smooth'})}});window.addEventListener('hashchange',()=>route());$('#requestForm').onsubmit=e=>{e.preventDefault();location.href=$('#contactEmail').href+'?subject='+encodeURIComponent($('#serviceSelect').value==='sponsorship'?tr('استفسار عن الرعاية المؤسسية','Institutional sponsorship inquiry'):tr('طلب خدمة / عرض فني ومالي','Service / proposal request'))+'&body='+encodeURIComponent(formText());notify(tr('تم تجهيز الرسالة في برنامج البريد؛ راجعها قبل الإرسال.','Email draft prepared; review before sending.'))};$('#download').onclick=()=>{if(!$('#requestForm').reportValidity())return;let u=URL.createObjectURL(new Blob([formText()],{type:'text/plain;charset=utf-8'}));let a=document.createElement('a');a.href=u;a.download='IDSC-service-request.txt';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);notify(tr('تم حفظ ملف الطلب','Request file saved'))};render();route();

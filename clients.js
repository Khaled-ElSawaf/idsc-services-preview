// Confirmed service/client mappings from Previous Projects - Smart Solutions (pp. 8–18, 20–22).
// A missing logo is explicitly shown as text; the general client gallery is not used to infer services.
const clientRecords = {
  mwri:['وزارة الموارد المائية والري','Ministry of Water Resources and Irrigation','mwri'],
  ida:['الهيئة العامة للتنمية الصناعية','Industrial Development Authority','ida'],
  gasco:['الشركة المصرية للغازات الطبيعية (جاسكو)','Egyptian Natural Gas Company (GASCO)','gasco'],
  finance:['وزارة المالية','Ministry of Finance','finance'],
  eri:['معهد بحوث الإلكترونيات','Electronics Research Institute','eri.webp'],
  npc:['المجلس القومي للسكان','National Population Council','npc'],
  apparel:['غرفة صناعة الملابس الجاهزة والمفروشات','Chamber of Apparel and Home Textiles','apparel'],
  mfa:['وزارة الخارجية','Ministry of Foreign Affairs','mfa'],
  parliament:['مجلس النواب المصري','Egyptian House of Representatives','parliament'],
  azhar:['مشيخة الأزهر الشريف','Al-Azhar Al-Sharif','azhar'],
  ports:['الهيئة العامة لموانئ البحر الأحمر','Red Sea Ports Authority','ports'],
  gothi:['الهيئة العامة للمستشفيات والمعاهد التعليمية','General Organization for Teaching Hospitals and Institutes','gothi'],
  central:['الجهاز المركزي للتعمير','Central Agency for Reconstruction','central'],
  harmony:['الجهاز القومي للتنسيق الحضاري','National Organization for Urban Harmony','harmony'],
  housing:['صندوق تمويل المساكن','Housing Finance Fund','housing'],
  udf:['صندوق التنمية الحضرية','Urban Development Fund','udf'],
  able:['صندوق قادرون باختلاف','Differently Abled Fund','able'],
  rural:['صندوق دعم الصناعات الريفية والبيئية','Rural and Environmental Industries Support Fund','rural'],
  etf:['الاتحاد المصري للغرف السياحية','Egyptian Tourism Federation','etf'],
  tennis:['الاتحاد المصري للتنس','Egyptian Tennis Federation','tennis'],
  fencing:['الاتحاد المصري للسلاح','Egyptian Fencing Federation','fencing'],
  asyut:['محافظة أسيوط','Assiut Governorate','asyut.jpg'],
  sohag:['محافظة سوهاج','Sohag Governorate','sohag'],
  nppa:['هيئة المحطات النووية لتوليد الكهرباء','Nuclear Power Plants Authority','nppa'],
  redsea:['محافظة البحر الأحمر','Red Sea Governorate','redsea'],
  matrouh:['محافظة مطروح','Matrouh Governorate','matrouh'],
  southSinai:['محافظة جنوب سيناء','South Sinai Governorate','south-sinai'],
  aswan:['محافظة أسوان','Aswan Governorate','aswan'],
  portSaid:['محافظة بورسعيد','Port Said Governorate','port-said'],
  suez:['جامعة السويس','Suez University','suez-university'],
  dentistry:['كلية طب الأسنان – جامعة القاهرة','Faculty of Dentistry – Cairo University','cairo-dentistry'],
  meteorology:['الهيئة العامة للأرصاد الجوية','Egyptian Meteorological Authority','meteorology'],
  saudiGerman:['المستشفى السعودي الألماني','Saudi German Hospital','saudi-german'],
  beheira:['محافظة البحيرة','Beheira Governorate','beheira'],
  culture:['وزارة الثقافة','Ministry of Culture','culture'],
  youth:['وزارة الشباب والرياضة','Ministry of Youth and Sports','youth-sports'],
  northSinai:['محافظة شمال سيناء','North Sinai Governorate','north-sinai'],
  addiction:['صندوق مكافحة وعلاج الإدمان والتعاطي','Fund for Drug Control and Treatment of Addiction','addiction'],
  consumer:['جهاز حماية المستهلك','Consumer Protection Agency','consumer-protection'],
  iti:['معهد تكنولوجيا المعلومات','Information Technology Institute','iti'],
  localDev:['وزارة التنمية المحلية','Ministry of Local Development','local-development'],
  ict:['وزارة الاتصالات وتكنولوجيا المعلومات','Ministry of Communications and Information Technology','ict'],
  humanRights:['المجلس القومي لحقوق الإنسان','National Council for Human Rights','humanRights'],
  tourism:['وزارة السياحة والآثار','Ministry of Tourism and Antiquities','tourism-antiquities'],
  competition:['جهاز حماية المنافسة ومنع الممارسات الاحتكارية','Egyptian Competition Authority','competition'],
  planning:['وزارة التخطيط والتنمية الاقتصادية','Ministry of Planning and Economic Development','planning'],
  newValley:['محافظة الوادي الجديد','New Valley Governorate','new-valley'],
  tourismPromotion:['الهيئة المصرية العامة للتنشيط السياحي','Egyptian Tourism Authority','tourismPromotion'],
  cairo:['محافظة القاهرة','Cairo Governorate','cairo'],
  desert:['مركز بحوث الصحراء','Desert Research Center','desert'],
  library:['دار الكتب والوثائق القومية','National Library and Archives','library'],
  labor:['وزارة القوى العاملة (العمل حاليًا)','Ministry of Manpower (now Labour)','labor'],
  gharbia:['محافظة الغربية','Gharbia Governorate','gharbia'],
  sharqia:['محافظة الشرقية','Sharqia Governorate','sharqia'],
  criminology:['المركز القومي للبحوث الاجتماعية والجنائية','National Center for Social and Criminological Research','criminology'],
  sharjah:['غرفة تجارة وصناعة الشارقة','Sharjah Chamber of Commerce and Industry','sharjah-chamber'],
  sudanHealth:['وزارة الصحة الاتحادية بالسودان','Sudan Federal Ministry of Health','sudan-health'],
  medicalRisk:['صندوق التعويض عن مخاطر المهن الطبية','Medical Professions Risk Compensation Fund','medical-risk'],
  reconstruction:['صندوق وجهاز بحوث ودراسات التعمير','Reconstruction Research and Studies Fund and Authority','reconstruction'],
  arabAfrican:['معهد الدراسات العربية والإفريقية','Institute of Arab and African Studies']
};
// تعاقدات.xlsx — تظهر الجهة مرة واحدة لكل خدمة عبر السنوات المالية.
const serviceClientNotes = {
  training:{mwri:['مركز التدريب الإقليمي','Regional Training Center'],youth:['اتحاد بشبابها','Beshababha Union']},
  infrastructure:{criminology:['الإشراف والاستشارات','Supervision and consulting']},
  systems:{apparel:['نظام إدارة العملاء','Customer relationship management system'],youth:['نظام إدارة المنشآت الرياضية','Sports facilities management system']},
  research:{npc:['دراسة ميدانية','Field study']}
};
const clientsByService = {
  infrastructure:['criminology'],
  // تعاقدات.xlsx — الاستضافة وتجديد الاستضافة، 2020/2021 إلى 2026/2027
  hosting:['mfa','tourism','localDev','youth','parliament','azhar','ports','meteorology','gothi','competition','central','harmony','criminology','reconstruction','medicalRisk','udf','housing','able','rural','etf','tennis','fencing','matrouh','redsea','newValley','sharqia','gharbia'],
  websites:['southSinai','aswan','portSaid','suez','dentistry','medicalRisk','reconstruction','criminology','arabAfrican','culture'],
  systems:['iti','localDev','southSinai','ict','humanRights','tourism','competition','planning','newValley','aswan','tourismPromotion','cairo','desert','library','labor','gharbia','sharqia','criminology','northSinai','culture','sharjah','sudanHealth','apparel','youth'],
  dashboards:['culture','youth','southSinai','northSinai'],
  polls:['saudiGerman','beheira'],
  mobile:['culture','southSinai','consumer','youth','harmony','sharqia'],
  design:['southSinai','addiction','aswan','dentistry','finance','harmony','eri'],
  'virtual-tours':['tourism','meteorology','suez','southSinai','dentistry','aswan'],
  research:['npc'],
  strategies:[],
  training:['mwri','youth','ida','gasco'],
  marketing:['dentistry','aswan','southSinai'],
  documentation:['redsea','asyut','sohag','nppa']
};
// Use the Arabic institution type for a consistent order in both languages.
const clientGroupOrder=['وزارة','محافظة','هيئة','جهاز','اتحاد','صندوق'];
function clientGroupRank(client){
  if(client===clientRecords.parliament)return -1;
  const type=client[0].split(' ')[0].replace(/^ال/,'');
  const rank=clientGroupOrder.indexOf(type);
  return rank<0?clientGroupOrder.length:rank;
}
function clientSection(serviceId){
  const clients=(clientsByService[serviceId]||[]).map(id=>clientRecords[id]).filter(Boolean)
    .sort((a,b)=>clientGroupRank(a)-clientGroupRank(b));
  if(!clients.length)return '';
  const heading=tr('جهات استفادت من هذه الخدمة','Organizations that have used this service');
  const images=clients.filter(c=>c[2]), names=clients.filter(c=>!c[2]);
  const labels=new Map(Object.entries(serviceClientNotes[serviceId]||{}).map(([key,note])=>[clientRecords[key],note[lng]]));
  const logoFile=c=>c[2].includes('.')?c[2]:c[2]+'.png';
  const items=images.map(c=>'<li class="client-logo"><div class="client-logo-image"><img loading="lazy" src="assets/clients/'+logoFile(c)+'" alt="'+esc(c[lng])+'"></div><span>'+esc(c[lng])+(labels.has(c)?'<br><small>'+esc(labels.get(c))+'</small>':'')+'</span></li>').join('');
  const missing=names.length?'<div class="client-names"><ul>'+names.map(c=>'<li>'+esc(c[lng])+'</li>').join('')+'</ul></div>':'';
  return '<section class="client-section" aria-labelledby="client-section-title"><div class="wrap"><div class="client-heading"><h2 id="client-section-title">'+heading+'</h2></div>'+(items?'<ul class="client-logo-grid">'+items+'</ul>':'')+missing+'</div></section>';
}

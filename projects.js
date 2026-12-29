const tours = [
  ["جبل الطير","Gebel El Teir","jabal","tourism","https://www.experienceegypt.eg/Virtualtour/jabal_attayr/"],
  ["وادي النطرون","Wadi El Natrun","wadi","tourism","https://www.experienceegypt.eg/Virtualtour/Wadi_El_Natrun/"],
  ["الدلتا","Nile Delta","delta","tourism","https://www.experienceegypt.eg/Virtualtour/delta/"],
  ["متحف الأرصاد الجوية","Meteorological Museum","met","meteorology","https://virtualtour.idsc.gov.eg/mt_museum/index.htm"],
  ["جامعة السويس","Suez University","suez","suez","https://suezuni.edu.eg/virtual_tours/index.htm"],
  ["أسوان","Aswan","aswan","aswan","https://aswan.gov.eg/vt/"],
  ["شرم الشيخ","Sharm El Sheikh","sharm","southSinai","https://southsinai.gov.eg/SiteTour/"],
  ["كلية طب الأسنان","Faculty of Dentistry","dentistry","dentistry","https://dentistry.cu.edu.eg/virtualtour/"]
];
const websiteGroups = [
  {
    title:['المواقع الرسمية للمحافظات','Governorate portals'],
    description:['في ضوء اتجاه الدولة نحو التحول الرقمي وتماشيًا مع «رؤية مصر ٢٠٣٠»، حرص مركز المعلومات ودعم اتخاذ القرار التابع لمجلس الوزراء على تطوير البوابات الإلكترونية للمحافظات باستخدام أحدث التقنيات والتصميمات العصرية الجذابة، بما يتوافق مع احتياجات المحافظات من الإعلان عما تقوم به من أنشطة ومشروعات في مختلف المجالات، سعيًا منها لتقديم أفضل الخدمات للمواطنين، والدعاية السياحية والاستثمارية للمحافظة لجذب أنظار الوفود الأجنبية وتشجيع السياحة الداخلية والاستثمارات المحلية والأجنبية. كما يهدف تطوير البوابة إلى زيادة المحتوى الخدمي والمعلوماتي عن المحافظة.','The portals showcase governorate activities and projects, provide services to residents and highlight tourism and investment opportunities for visitors and investors.'],
    sites:[['southSinai','southsinai.gov.eg'],['aswan','aswan.gov.eg'],['portSaid','www.portsaid.gov.eg']]
  },
  {
    title:['المواقع الرسمية للجامعات والكليات','University and faculty websites'],
    description:['تم تطوير مواقع الجامعات والكليات بما يتوافق مع احتياجات الكلية من الإعلان عما تقوم به من أنشطة وخدمات في مختلف المجالات، سعيًا منها لتقديم أفضل الخدمات للطلبة والباحثين وهيئة التدريس بالكليات. كما يهدف تطوير البوابة إلى زيادة المحتوى الخدمي والمعلوماتي عن الكليات والجامعات.','The sites present academic activities and expand the information and services available to students, researchers and faculty.'],
    sites:[['suez','suezuni.edu.eg',['شمل المشروع الجامعة بجميع كلياتها الـ١٦.','The project covered the university and all 16 faculties.']],['dentistry','dentistry.cu.edu.eg']]
  },
  {
    title:['المواقع الرسمية للجهات والهيئات','Government and institutional websites'],
    description:['يُعد الموقع الإلكتروني أداة حيوية تعكس هوية المؤسسات، وتسهم في تعزيز التواصل مع العملاء. لقد قمنا بإنشاء مواقع إلكترونية مخصصة للجهات التالية، مما يزيد من فعالية التواصل ويحسّن من جودة الخدمات المقدمة. تُعد هذه المواقع وسيلة أساسية لتحسين مستوى الخدمات، وذلك من خلال توفير معلومات دقيقة، مما يعزز تجربة المستخدم ويسهّل الوصول إلى الخدمات العامة بشكل أكبر.','Each website reflects the organization’s identity, helps it communicate with the public and gives users easier access to accurate information and public services.'],
    sites:[['medicalRisk','www.mprcf.gov.eg'],['reconstruction','www.drso.gov.eg'],['criminology','www.ncscr.org.eg'],['arabAfrican',null],['culture','www.moc.gov.eg']]
  }
];
function projectCard(key, url, title, subtitle, photo) {
  const client=clientRecords[key];
  const logo=client[2]?'<img class="project-logo" src="'+asset('clients/'+client[2]+'.png')+'" alt="">':'';
  const preview=photo?'<div class="project-photo'+(photo==='suez'?' suez-preview':'')+'"><img src="'+asset('tours/'+photo+(['sharm','met','aswan','dentistry','suez'].includes(photo)?'.jpg':'.png'))+'" alt="">'+(photo!=='suez'?'':'<b dir="ltr">360°</b>')+'</div>':'';
  const link=url?'<bdi dir="ltr">'+esc(new URL(url).hostname)+' ↗</bdi>':'';
  const content=preview+'<div class="project-meta">'+logo+'<div><strong>'+esc(title)+'</strong>'+(subtitle?'<span>'+esc(subtitle)+'</span>':'')+link+'</div></div>';
  return url?'<a class="project-card" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+content+'</a>':'<div class="project-card">'+content+'</div>';
}
function projectGallery(id){
  if(id==='marketing')return publicationGallery();
  if(id==='virtual-tours'){
    const cards=tours.map(([ar,en,photo,key,url])=>{
      const prefix=key==='tourism'?tr('رحلة العائلة المقدسة – ','Holy Family Journey – '):'';
      return projectCard(key,url,prefix+tr(ar,en),clientRecords[key][lng],photo);
    });
    return '<section class="wrap project-gallery"><h2>'+tr('استكشف الجولات الافتراضية','Explore virtual tours')+'</h2><div class="project-grid">'+cards.join('')+'</div></section>';
  }
  if(id!=='websites')return '';
  return '<div class="wrap project-gallery">'+websiteGroups.map(group=>{
    const cards=group.sites.map(([key,domain,note])=>projectCard(key,domain&&'https://'+domain+'/',clientRecords[key][lng],note?.[lng]));
    return '<section><h2>'+group.title[lng]+'</h2><p>'+group.description[lng]+'</p><div class="project-grid">'+cards.join('')+'</div></section>';
  }).join('')+'</div>';
}

const onlineEditions=[
  ['Think_tanks/','01.png','Think Tanks in Brief','Think Tanks in Brief'],
  ['7/','02.jpg','آفاق استراتيجية','Strategic Horizons'],
  ['idsc_orientation_2023/','03.png','التوجهات الاستراتيجية للمركز 2023','IDSC Strategic Directions 2023'],
  ['annual_report_dentistry/','04.jpg','التقرير السنوي لكلية طب الأسنان – جامعة القاهرة','Faculty of Dentistry Annual Report – Cairo University','dentistry'],
  ['benfakr_lebaladna/','','بنفكر لبلدنا','Thinking for Egypt'],
  ['elp/','06.jpg','عرض تقديمي للبوابة القانونية','Legal Portal Presentation'],
  ['6/','07.jpg','التحول الرقمي بأسوان','Digital Transformation in Aswan','aswan'],
  ['ideathon/','08.jpg','Ideathon – بناء القدرات','Ideathon – Capacity Building'],
  ['idsc_calendar_2023/','09.jpg','تقويم المركز 2023','IDSC Calendar 2023'],
  ['ramadan_schedule_2023/','','إمساكية رمضان 2023','Ramadan Timetable 2023'],
  ['Cairo_Bookfair_2023/','','معرض القاهرة الدولي للكتاب 2023','Cairo International Book Fair 2023'],
  ['3/','12.jpg','البوابة القانونية للتشريعات المصرية','Egyptian Legislation Portal'],
  ['4/','13.png','الهوية البصرية لأسوان','Aswan Visual Identity','aswan'],
  ['2/','14.jpg','نشرة جنوب سيناء','South Sinai Bulletin','southSinai'],
  ['5','15.jpg','التسمم الغذائي','Food Poisoning']
];
const designSamples=[
  ['energy','آفاق الطاقة – العدد الثامن','Energy Horizons – Issue 8'],
  ['culture','آفاق – المجلة العربية للدراسات الثقافية – العدد الثاني','Afaq – Arab Journal of Cultural Studies – Issue 2'],
  ['investment','آفاق الاستثمار – العدد الأول','Investment Horizons – Issue 1'],
  ['climate','سياسات مناخية – العدد السابع','Climate Policies – Issue 7'],
  ['war','لماذا الحرب؟ ممكنة ومقبولة ومرغوبة – سؤال المعرفة (١)','Why War? Possible, Acceptable and Desirable – Knowledge Question (1)']
];
function publicationGallery(){
  const base=asset('publications/');
  const target='target="_blank" rel="noopener noreferrer"';
  function card(title,url,cover,client,pdf){
    const logo=client?'<img width="36" height="36" loading="lazy" src="'+asset('clients/'+client[2]+'.png')+'" alt="'+esc(client[lng])+'">':'';
    const preview=cover?'<img loading="lazy" src="'+esc(base+cover)+'" alt="">':'<span class="edition-type" aria-hidden="true">'+esc(title)+'</span>';
    return '<article class="edition"><a href="'+esc(url)+'" '+target+'><div class="edition-cover">'+preview+'</div><strong>'+logo+'<bdi>'+esc(title)+'</bdi></strong><span class="edition-open">'+(pdf?tr('تصفح تفاعلي','Interactive reader'):tr('تصفّح الإصدار','View publication'))+' ↗</span></a>'+
      (pdf?'<a class="edition-pdf" href="'+esc(pdf)+'" '+target+' aria-label="PDF – '+esc(title)+'">PDF ↗</a>':'')+'</article>';
  }
  const online=onlineEditions.map(([slug,cover,ar,en,key])=>card(tr(ar,en),'https://idsc.gov.eg/epub/'+slug,cover,clientRecords[key]));
  const samples=designSamples.map(([dir,ar,en])=>card(tr(ar,en),base+dir+'/reader/index.html',dir+'/cover.jpg',null,base+dir+'/issue.pdf'));
  return '<div class="wrap project-gallery"><section><h2>'+tr('النشر الإلكتروني','Digital publishing')+'</h2><div class="edition-grid">'+online.join('')+'</div></section>'+
    '<section id="design-samples"><h2>'+tr('نماذج تصميمية','Design samples')+'</h2><div class="edition-grid">'+samples.join('')+'</div></section></div>';
}

// Text and illustrations from Previous Projects pp. 8–11, 15–18 and Academy tracks.
function serviceMaterials(s){
 const clients=ids=>ids.split(' ').map(id=>clientRecords[id][lng]);
 const sections={
 systems:[
 {image:'memory',mark:true,title:tr('نظام وتطبيق الذاكرة المؤسسية','Institutional memory system and app'),
 body:tr('نظام إدارة المؤسسة هو أحد البرامج الرائدة والمتخصصة في الشرق الأوسط في مجال إدارة المؤسسات إلكترونيًا، من خلال ما يتيحه من أساليب لمتابعة الأداء الإداري وتطويره داخل المؤسسة. كما يساعد على تحويل البيانات إلى معلومات، والمعلومات إلى معرفة، والمعرفة إلى فعل، من خلال آلية تحليل البيانات واستخلاص النتائج، بما يساعد في التخطيط والمتابعة واتخاذ القرارات ورسم السياسات وتصحيح المسار.','The system supports electronic administration and helps organizations monitor and improve performance. It turns data into information, knowledge and action through analysis, supporting planning, monitoring, decision-making, policy development and corrective action.'),
 groups:[[tr('داخل مصر، ٥٢ جهة منها','52 organizations in Egypt, including'),clients('iti localDev southSinai ict humanRights tourism competition planning newValley aswan tourismPromotion')],[tr('خارج مصر، جهتان','Two organizations outside Egypt'),clients('sharjah sudanHealth')]]},
 {image:'finance',mark:true,title:tr('النظام المالي المتكامل','Integrated financial system'),
 body:tr('قام المركز بتصميم وتطوير النظام المالي لعدد من الجهات. ويقوم النظام المالي بتسهيل أعمال الإدارة العليا في متابعة الأداء المالي والإداري للمؤسسة، والاستخدام الأمثل لموارد المؤسسة البشرية والمالية، والارتقاء بالأداء المالي والإداري للمؤسسة. كما يقوم بتقديم الدعم المالي والإداري لجميع القطاعات والإدارات في الوقت المناسب، وذلك لتنفيذ خطط المؤسسة المختلفة.','IDSC designed and developed this system for several organizations. It helps senior management monitor financial and administrative performance, make effective use of human and financial resources, and provide timely support to all departments as they implement their plans.'),
 groups:[[tr('جهات تم التعامل معها','Organizations served'),clients('cairo localDev desert aswan library labor gharbia sharqia criminology northSinai')]]}],
 'smart-library':[
 {image:'library',mark:true,art:'slis-reader.jpg',title:tr('نظام المكتبة الذكي (SLIS)','Smart Library System (SLIS)'),
 body:tr('طوّر مركز المعلومات ودعم اتخاذ القرار نظام المكتبة الذكي لإدارة المكتبات إلكترونيًا وفق المعايير الدولية لإدارة معلومات المكتبات. يتيح النظام لأمناء المكتبات تنظيم المقتنيات وفهرستها ومتابعة الإعارة، وللقرّاء البحث في الفهرس والوصول إلى مصادر المعرفة.','IDSC developed the Smart Library System in line with international standards for managing library information. Librarians can catalog collections and manage loans. Readers can search the catalog and find resources.'),
 extra:tr('استخدمت ٢٥ جهة إصدارات سابقة من النظام. وطبّقت وزارتا الثقافة والتخطيط والتنمية الاقتصادية إصدار سبتمبر ٢٠٢٢.','Earlier versions were used by 25 organizations. The Ministry of Culture and the Ministry of Planning and Economic Development implemented the September 2022 release.')},
 {image:'slis-search',art:'slis-search.jpg',title:tr('بوابة مكتبة مركز المعلومات ودعم اتخاذ القرار','IDSC Library Portal'),
 body:tr('أنشأ المركز مكتبته عام ١٩٨٧ لدعم اتخاذ القرار. وتخدم المكتبة باحثي المركز والباحثين من خارجه، وتضم مصادر في التنمية الاقتصادية والاجتماعية والإدارة وتكنولوجيا المعلومات.','IDSC established its library in 1987 to support decision-making. Its collections cover economic and social development, management and information technology, serving both IDSC staff and external researchers.'),
 groups:[[tr('البحث في المقتنيات','Searching the collection'),[tr('البحث في الكتب والتقارير والدراسات والمراجع.','Find books, reports, studies and reference works.'),tr('البحث المتقدم في المصادر الإلكترونية وقواعد البيانات.','Use advanced search across digital resources and databases.')]],
 [tr('المعرفة من أجل التنمية','Knowledge for development'),[tr('تصفّح أحدث المقتنيات ومقترحات القراءة.','Browse new acquisitions and reading recommendations.'),tr('متابعة موضوعات الساعة ونشرات المكتبة وأخبارها وفعالياتها.','Explore current topics, library bulletins, news and events.')]]]}],
 dashboards:[{image:'dashboard',title:tr('نظام اللوحات المعلوماتية الذكية','Intelligent dashboards'),
 groups:[[tr('تجيب اللوحات المعلوماتية عن الأسئلة البحثية التالية','Questions answered by the dashboards'),lng?['What happened?','Why did it happen?','What is expected to happen?','What interventions are needed?']:['ماذا حدث؟','لماذا حدث؟','ماذا يُتوقع أن يحدث؟','وما التدخلات المطلوبة؟']]]}],
 polls:[{image:'polls',mark:true,title:tr('مركز استطلاعات وبحوث الرأي العام','Public Opinion Polling and Research Center'),
 body:tr('تم افتتاح مركز استطلاعات وبحوث الرأي العام بمركز المعلومات ودعم اتخاذ القرار بمجلس الوزراء في شهر يوليو عام ٢٠٠٣، كأول جهة مصرية حكومية متخصصة في قياسات الرأي العام، باستخدام الأساليب الحديثة في جمع البيانات لاستطلاع آراء المواطنين حول مختلف القضايا، وقياس اتجاهاتهم نحو القرارات والسياسات والقوانين المختلفة بحيادية ووفقًا للمعايير الدولية المُحكّمة.','IDSC opened the center in July 2003 as Egypt’s first government body specializing in public opinion measurement. It uses modern data collection methods to survey citizens on public issues and impartially assess attitudes towards decisions, policies and laws in line with international standards.')}],
 mobile:[{image:'mobile',title:tr('تطبيقات المحمول','Mobile applications'),
 body:tr('يمتلك مركز المعلومات نخبة من مطوري تطبيقات المحمول تمتاز بالخبرة والكفاءة وسرعة التطوير ودقة التنفيذ، واستخدام أحدث التكنولوجيات المستخدمة في بناء وتطوير تطبيقات المحمول.','IDSC’s experienced mobile development team uses modern technology to design and build applications quickly and accurately.'),
 groups:[[tr('نماذج من التطبيقات','Application examples'),lng?['Economic Conference','At Your Service','IDSC','Hewar platform','Sharek','Consumer Protection Agency']:['المؤتمر الاقتصادي','في خدمتك','IDSC','منصة حوار','شارك','جهاز حماية المستهلك']]]}],
 design:[{image:'newsletter',title:tr('الإصدارات والنشرات الإلكترونية','Digital publications and newsletters'),
 body:tr('تحويل مخرجات المؤسسة الورقية إلى إصدارات إلكترونية يسهل تداولها، وتوفر الكثير من الموارد المالية الخاصة بالطباعة والأوراق والأحبار.','Converting printed materials into digital editions makes them easier to distribute and reduces spending on printing, paper and ink.')}],
 'virtual-tours':[{image:'lens',title:tr('التصوير البانورامي','Panoramic photography'),
 body:tr('الجولات الافتراضية والتصوير البانورامي هدفها توفير بيئة ثلاثية الأبعاد تحيط بالمستخدم وتستجيب لأفعاله بطريقة طبيعية.','Virtual tours and panoramic photography create a three-dimensional environment that surrounds users and responds naturally to their actions.')}],
 training:academyTracks.map(t=>({file:t.file,title:t.title[lng],body:t.body[lng]}))
 };
 const entries=sections[s.id];
 if(!entries)return '';
 return '<section class="service-stories">'+(s.id==='smart-library'?'<video class="academy-video library-video" dir="ltr" controls playsinline preload="metadata" poster="assets/slis-cover.jpg" src="assets/slis.mp4" aria-label="'+tr('نظام المكتبة الذكي','Smart Library System')+'"></video>':'')+(s.id==='training'?'<video class="academy-video" dir="ltr" controls playsinline preload="none" poster="assets/academy-title.svg" src="assets/days-promo-hq.mp4" aria-label="IDSC Academy – Days Promo HQ"></video>'+completedAcademyPrograms()+'<h2>'+tr('مجالات ومسارات التدريب','Training fields and tracks')+'</h2>':'')+entries.map(({image,file,art,mark,title,body,extra,groups=[]},i)=>{
 const path=asset('examples/'+(art||file||image+'.png'));
 const target=file?' id="track-'+i+'" tabindex="-1"':'';
 const markHtml=mark?'<img class="story-mark" alt="" src="'+asset('examples/'+image+'-mark.png')+'">':'';
 const paragraphs=[body,extra].filter(Boolean).map(p=>'<p>'+esc(p)+'</p>').join('');
 const lists=groups.map(([label,items])=>'<h3>'+esc(label)+'</h3>'+list(items)).join('');
 return '<article class="service-story"'+target+'><div><div class="story-heading">'+markHtml+'<h2>'+esc(title)+'</h2></div>'+paragraphs+lists+'</div><a class="story-art" href="'+path+'" target="_blank" rel="noopener" aria-label="'+esc(tr('تكبير الصورة، ','Enlarge image, ')+title)+'"><img loading="lazy" src="'+path+'" alt="'+esc(title)+'"></a></article>';
 }).join('')+'</section>';
}


// IDSC Academy report, 2025 and 2026. Combine repeated deliveries of the same course.
const completedPrograms = [
  ['mwri', [
    ['2025','برنامج زيارة وفد الكونغو','Congo Delegation Visit Program']
  ]],
  ['youth', [
    ['2026','المحليات والإدارة المحلية','Local Authorities and Local Administration']
  ]],
  ['ida', [
    ['2025','كتابة التقارير والمراسلات','Report Writing and Correspondence'],
    ['2025','تنمية مهارات التسويق الصناعي والتواصل التسويقي الفعّال','Industrial Marketing Skills and Effective Marketing Communication'],
    ['2026','القيادة الاستراتيجية والتميز المؤسسي','Strategic Leadership and Institutional Excellence'],
    ['2026','تنمية القيادات الوسطى','Middle Management Development'],
    ['2026','فن التعامل مع المستثمرين','The Art of Working with Investors'],
    ['2026','تحليل البيانات الإحصائية','Statistical Data Analysis'],
    ['2026','الإتيكيت والبروتوكول الدولي','Etiquette and International Protocol'],
    ['2026','الاتفاقيات الدولية والشراكات الاستراتيجية','International Agreements and Strategic Partnerships'],
    ['2026','إدارة الأرشيف والملفات الحكومية','Government Archives and Records Management']
  ]],
  ['gasco', [
    ['2025','Photoshop','Photoshop'],
    ['2025، 2026','Power BI','Power BI'],
    ['2026','AI in Financial Solutions','AI in Financial Solutions'],
    ['2026','الذكاء الاصطناعي في الموارد البشرية','Artificial Intelligence in Human Resources']
  ]]
];
function completedAcademyPrograms(){
 const cards=completedPrograms.map(([id,courses])=>{
   const note=serviceClientNotes.training[id];
   const title=clientRecords[id][lng]+(note?' – '+note[lng]:'');
   const rows=courses.map(([year,ar,en])=>'<li><bdi>'+esc(tr(ar,en))+'</bdi><small dir="ltr">'+year.replace('،',',')+'</small></li>').join('');
   return '<article><h3>'+esc(title)+'</h3><ul>'+rows+'</ul></article>';
 }).join('');
 return '<section class="academy-history" aria-labelledby="academy-history-title"><h2 id="academy-history-title">'+tr('برامج تدريبية تم تنفيذها بالفعل','Delivered training programs')+'</h2><div>'+cards+'</div></section>';
}

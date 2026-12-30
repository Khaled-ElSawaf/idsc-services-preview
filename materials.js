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
 'smart-library':[{image:'library',mark:true,title:tr('نظام المكتبة الذكي (SLIS)','Smart Library Information System (SLIS)'),
 body:tr('يُعد نظام المكتبة الإلكتروني أحد المشروعات العربية الرائدة، وذلك لتوفير إدارة إلكترونية متكاملة للمكتبات، إذ تم تصميمه ليتناسب مع أحدث المعايير والمواصفات العالمية في مجال إدارة معلومات المكتبات. ويُعد النظام نقلة نوعية في نظم إدارة المكتبات، وتمثل الإصدارة الجديدة للنظام التزامًا من جانب مركز المعلومات ودعم اتخاذ القرار نحو المكتبة العربية لتصبح في موقع ريادي بين الدول.','This integrated electronic library management system was designed to meet international standards for library information management. The new release reflects IDSC’s commitment to advancing Arab libraries.'),
 extra:tr('تم توطين الإصدارات السابقة للنظام في ٢٥ جهة مختلفة.','Earlier versions were deployed at 25 organizations.'),
 groups:[[tr('جهات طُبّق بها إصدار سبتمبر ٢٠٢٢','September 2022 deployments'),clients('culture planning')]]}],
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
 return '<section class="service-stories">'+(s.id==='training'?'<video class="academy-video" dir="ltr" controls playsinline preload="none" poster="assets/academy-title.svg" src="assets/days-promo-hq.mp4" aria-label="IDSC Academy – Days Promo HQ"></video>'+completedAcademyPrograms()+'<h2>'+tr('مجالات ومسارات التدريب','Training fields and tracks')+'</h2>':'')+entries.map(({image,file,mark,title,body,extra,groups=[]},i)=>{
 const path=asset('examples/'+(file||image+'.png'));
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

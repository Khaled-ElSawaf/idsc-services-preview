const sponsorOptions=[
 ['الإصدارات والمطبوعات','Publications','دعم عدد من دورية أو تقرير أو سلسلة إصدارات، مع ذكر الراعي على الغلاف الداخلي أو في صفحة الشكر.','Support an issue, report or series with recognition on the inside cover or acknowledgements page.'],
 ['الفعاليات والمؤتمرات','Events and conferences','رعاية مؤتمر أو منتدى أو ورشة، مع ظهور الشعار في القاعة والمطبوعات ومقاعد للجهة حسب الاتفاق.','Sponsor a conference, forum or workshop with agreed seating and logo placement at the venue and in printed materials.'],
 ['المحتوى الرقمي والمنصات','Digital content and platforms','رعاية فيديو أو إنفوجرافيك أو صفحة تفاعلية، مع تعريف بالراعي في المحتوى أو على المنصة.','Support a video, infographic or interactive page with recognition in the content or on the platform.'],
 ['الدراسات والكراسي البحثية','Research and endowed chairs','دعم دراسة أو برنامج بحثي مع ذكر المساهمة في صفحة الشكر وإحاطة بالنتائج بعد النشر.','Fund a study or research programme with acknowledgement and a briefing after publication.'],
 ['المرافق والاستضافة','Venues and hosting','دعم استضافة فعالية بمقر المركز، مع ظهور الشعار عند مدخل القاعة وفي مواد الفعالية.','Support an event at IDSC with logo placement at the entrance and in event materials.'],
 ['التدريب وبناء القدرات','Training and capacity building','رعاية برنامج أو دفعة من المتدربين مع ذكر الراعي في مواد البرنامج.','Support a course or a cohort of trainees with recognition in course materials.'],
 ['استطلاعات الرأي','Opinion polls','دعم استطلاع أو محور منه، مع الإفصاح عن الرعاية في المنهجية وإحاطة بعد نشر النتائج.','Support a survey or topic, with disclosure in the methodology and a briefing after publication.'],
 ['النشرة البريدية','Newsletter','رعاية عدد واحد من النشرة أو سلسلة أعداد خلال فترة محددة.','Sponsor a single newsletter or a series over an agreed period.'],
 ['البودكاست','Podcast','رعاية حلقة محددة أو موسم كامل مع الاتفاق على موضع ذكر الراعي.','Support an episode or a full season with agreed sponsorship credits.']
];
const sponsorTiers=[
 ['ذهبي','Gold','ظهور في جميع المسارات و١٠ مقاعد. يمكن بحث حصرية قطاعية محدودة بموافقة خاصة.','Visibility across all tracks and 10 seats. Limited sector exclusivity requires separate approval.',600000],
 ['فضي','Silver','ظهور في مسارين تختارهما الجهة و٥ مقاعد في الفعاليات.','Visibility in two chosen tracks and 5 event seats.',350000],
 ['برونزي','Bronze','ظهور في مسار واحد ومقعدان في الفعاليات.','Visibility in one track and 2 event seats.',150000]
];
function sponsorPrice(tier){return tier[4].toLocaleString('en-US')+tr(' جنيه مصري',' EGP')}
function sponsorshipPage(){
 const steps=[
  ['اختر ما يناسب جهتك','Choose your scope','حدّد النشاط أو الإصدار والمدة ودرجة الرعاية. يمكن الجمع بين أكثر من نشاط في اتفاق واحد.','Identify the activity, duration and tier. One agreement may cover several activities.'],
  ['عرّفنا بجهتك','Introduce your organization','اذكر الاسم القانوني للجهة وقطاعها واسم مسؤول المتابعة وصفته وبيانات التواصل. جهّز الشعار الرسمي لاستخدامه بعد الموافقة.','Provide the legal name, sector, contact person, role and contact details. Prepare your official logo for use after approval.'],
  ['مراجعة الطلب','Review','تراجع الإدارة العامة لتنمية الأعمال مدى ملاءمة الطلب، ثم يخضع للمراجعة القانونية والمالية.','Business Development assesses the proposal before legal and financial review.'],
  ['الاتفاق والتوقيع','Agreement','يحدّد الاتفاق المقابل والمدة والمواعيد، ويوضّح الملحق مكان ظهور الشعار وحجمه وعدد مرات ظهوره.','The agreement sets the fee, duration and schedule. An annex specifies logo placement, size and frequency.'],
  ['التنفيذ وقياس الأثر','Delivery and reporting','بعد التوقيع، يوثّق المركز ما نُفّذ مقارنة بالاتفاق، ويعرض أرقام الحضور والوصول الرقمي في تقرير الأثر.','After signing, IDSC documents delivery against the agreement and reports attendance and digital reach.']
 ];
 const cards=rows=>rows.map(r=>'<article><h3>'+r[lng]+'</h3>'+(r[4]?'<strong>'+sponsorPrice(r)+'</strong>':'')+'<p>'+r[lng+2]+'</p></article>').join('');
 return `<div class="sponsor">
 <section class="sponsor-steps"><h2>${tr('كيف تشارك جهتك في برنامج الرعاية؟','How can your organization participate?')}</h2>
 <p>${tr('البرنامج قيد الاعتماد. يمكنك الاستفسار الآن عن فرص الرعاية. تبدأ إجراءات التقديم الرسمية بعد اعتماد البرنامج، ولا يُعدّ الاستفسار موافقة أو تعاقدًا.','The programme is pending approval. You can inquire now. Formal applications follow approval. An inquiry is not an acceptance or a contract.')}</p>
 <ol>${steps.map(r=>'<li><h3>'+r[lng]+'</h3><p>'+r[lng+2]+'</p></li>').join('')}</ol></section>
 <section><h2>${tr('فرص الرعاية المقترحة','Proposed sponsorship opportunities')}</h2>
 <p>${tr('تقترح المرحلة الأولى التركيز على الإصدارات والفعاليات.','The proposed first phase focuses on publications and events.')}</p>
 <div class="sponsor-start">${cards(sponsorOptions.slice(0,2))}</div>
 <details><summary>${tr('استكشف فرص التوسع في مراحل لاحقة','Explore potential future opportunities')}</summary>
 <div class="sponsor-more">${cards(sponsorOptions.slice(2))}</div></details></section>
 <section><h2>${tr('باقات الرعاية والأسعار المقترحة','Sponsorship tiers and proposed prices')}</h2>
 <p>${tr('الأسعار والمزايا تقديرية وغير معتمدة، وقد تتغير بحسب نطاق الرعاية ومدتها. يُحدَّد المقابل النهائي في الاتفاق قبل التوقيع.','Prices and benefits are indicative and pending approval. The final fee depends on scope and duration and is agreed before signing.')}</p>
 <div class="sponsor-tiers">${cards(sponsorTiers)}</div></section>
 <section class="detail-box"><h2>${tr('ضوابط الرعاية','Sponsorship safeguards')}</h2>
 <p>${tr('يحتفظ المركز باستقلاله في اختيار الباحثين والمتحدثين وتحديد المنهج ونشر النتائج. لا يحصل الراعي على بيانات المشاركين أو نتائج قبل نشرها، ولا يحق له تعديلها أو حجبها. تُعلن الرعاية بوضوح، ولا تمنح أفضلية في قرارات المركز أو حصرية شاملة.','IDSC independently selects researchers, speakers and methods and publishes its findings. Sponsors cannot access participant data or unpublished findings, change results or suppress them. Sponsorship is disclosed and grants no blanket exclusivity or preferential treatment.')}</p>
 <button type="button" class="btn" data-request="sponsorship">${tr('استفسر عن الرعاية','Inquire about sponsorship')}</button></section></div>`;
}
function syncSponsor(){
 const box=$('#sponsorFields');
 box.hidden=box.disabled=$('#serviceSelect').value!=='sponsorship';
 if(box.hidden)return;
 const tracks=[...box.querySelectorAll('input:checked')].map(el=>el.value);
 const tier=$('#sponsorTier')?.value||'';
 const duration=$('#sponsorDuration')?.value||'';
 box.innerHTML=`<legend>${tr('اهتمامات الرعاية (اختياري)','Sponsorship interests (optional)')}</legend>
 <div class="sponsor-picks">${sponsorOptions.map((r,i)=>'<label><input type="checkbox" value="'+i+'" '+(tracks.includes(String(i))?'checked':'')+'> '+r[lng]+'</label>').join('')}</div>
 <div class="fields"><div class="field"><label for="sponsorTier">${tr('درجة الرعاية','Sponsorship tier')}</label><select id="sponsorTier"><option value="">${tr('أحتاج إلى ترشيح','Please advise')}</option>${sponsorTiers.map((r,i)=>'<option value="'+i+'">'+r[lng]+' — '+sponsorPrice(r)+'</option>').join('')}</select></div>
 <div class="field"><label for="sponsorDuration">${tr('المدة المقترحة','Proposed duration')}</label><input id="sponsorDuration" dir="auto"></div></div>
 <small>${tr('اذكر في التفاصيل قطاع الجهة وصفتك واسم الإصدار أو النشاط الذي ترغب في رعايته.','Include your sector, role and the publication or activity of interest in the details below.')}</small>`;
 $('#sponsorTier').value=tier;
 $('#sponsorDuration').value=duration;
}
function sponsorLines(){
 if($('#serviceSelect').value!=='sponsorship')return [];
 const tracks=[...$('#sponsorFields').querySelectorAll('input:checked')].map(el=>sponsorOptions[el.value][lng]);
 const duration=$('#sponsorDuration').value.trim();
 return [tracks.length?tr('فرص الرعاية','Opportunities')+': '+tracks.join(tr('، ',', ')):'',
 tr('الباقة المقترحة','Proposed tier')+': '+$('#sponsorTier').selectedOptions[0].text,
 duration?tr('المدة','Duration')+': '+duration:''].filter(Boolean);
}


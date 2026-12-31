'use strict';
const serviceGroups = [
  {id:'decision',ar:'دعم القرار بالاعتماد على التقنيات الذكية',en:'Decision support with smart technologies',items:['dashboards']},
  {id:'digital',ar:'خدمات التكنولوجيا الرقمية',en:'Digital technology services',items:['websites','mobile','systems','smart-library','documentation']},
  {id:'research',ar:'الخدمات البحثية',en:'Research services',items:['polls','research']},
  {id:'security',ar:'البنية التحتية والأمن',en:'Infrastructure and security',items:['hosting','infrastructure']},
  {id:'campaigns',ar:'حملات التسويق الرقمي',en:'Digital marketing campaigns',items:['design','virtual-tours']},
  {id:'other',ar:'خدمات أخرى',en:'Other services',items:['strategies','training','sponsorship']}
];
function validLayout(rows){
  if(!Array.isArray(rows)||rows.length!==serviceGroups.length||!rows.every(Array.isArray))return false;
  const expected=serviceGroups.flatMap(g=>g.items),ids=rows.flat();
  return ids.length===expected.length && new Set(ids).size===ids.length && ids.every(id=>expected.includes(id));
}
function serviceLayout(data){
  let rows;
  try{rows=JSON.parse(data['layout:services'])}catch{}
  return serviceGroups.map((g,i)=>({...g,
    ar:data['group:'+g.id+':0']||g.ar,en:data['group:'+g.id+':1']||g.en,
    items:validLayout(rows)?rows[i]:g.items.slice()
  }));
}
if(typeof module!=='undefined'&&module.exports)module.exports={validLayout,serviceGroups};

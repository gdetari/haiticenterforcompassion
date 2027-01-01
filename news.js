// News page. To add an article: copy one block below, put it at the TOP of the list, and change the text.
{
const ARTICLES=[
 {date:'2026-11-08',img:'/group2.webp',
  title:{en:'35 educators complete the first Haiti Compassion Training',ht:'35 edikatè fini premye Haiti Compassion Training'},
  summary:{en:'Our first cohort finished 11 weeks of learning together in community.',ht:'Premye gwoup nou an fini 11 semèn aprantisaj ansanm an kominote.'},
  body:{en:['On November 8, 2026, 35 educators completed the first Haiti Compassion Training (HCT).','Over 11 weeks, drawing on CBCT® and SEE Learning®, they explored compassion in depth and built a personal practice for their own well-being.'],
        ht:['Nan dat 8 novanm 2026, 35 edikatè fini premye Haiti Compassion Training (HCT).','Pandan 11 semèn, sou baz CBCT® ak SEE Learning®, yo eksplore konpasyon an pwofondè epi yo bati yon pratik pèsonèl pou pwòp byennèt yo.']}},
 {date:'2026-12-18',img:'/sharing.webp',
  title:{en:'80 educators register for the second cohort',ht:'80 edikatè enskri pou dezyèm gwoup la'},
  summary:{en:'The next Haiti Compassion Training begins in January 2027.',ht:'Pwochen Haiti Compassion Training la kòmanse an janvye 2027.'},
  body:{en:['80 educators have registered for the second cohort of the Haiti Compassion Training, which begins in January 2027.'],
        ht:['80 edikatè enskri pou dezyèm gwoup Haiti Compassion Training la, ki kòmanse an janvye 2027.']}}
];
const MONTHS=['janvye','fevriye','mas','avril','me','jen','jiyè','out','septanm','oktòb','novanm','desanm'];
const day={en:d=>d.toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric'}),ht:d=>`${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`};
const langs=document.getElementById('l-ht')?['ht','en']:[document.body.dataset.l]; // the draft holds both languages
const say=(tag,f,cls='')=>langs.map(l=>`<${tag} lang="${l}"${cls}>${f(l)}</${tag}>`).join('');
const date=a=>say('time',l=>day[l](new Date(a.date+'T12:00:00')));
const grid=document.getElementById('nwgrid'),page=document.getElementById('nwread');
const list=[...ARTICLES].sort((a,b)=>b.date.localeCompare(a.date));
grid.innerHTML=list.map((a,i)=>`<button class="nwc io" data-i="${i}"><img src="${a.img}" alt=""><div>${date(a)}${say('h3',l=>a.title[l])}${say('p',l=>a.summary[l])}</div></button>`).join('');
grid.onclick=e=>{const b=e.target.closest('.nwc');if(!b)return;const a=list[b.dataset.i];
  page.innerHTML=`<button class="nwback">${say('span',l=>({en:'← All articles',ht:'← Tout atik yo'})[l])}</button>${date(a)}${say('h2',l=>a.title[l])}<img src="${a.img}" alt="">${langs.map(l=>a.body[l].map(p=>`<p lang="${l}">${p}</p>`).join('')).join('')}`;
  grid.hidden=true;page.hidden=false;page.scrollIntoView({behavior:'smooth'})};
page.onclick=e=>{if(e.target.closest('.nwback')){page.hidden=true;grid.hidden=false}};
}

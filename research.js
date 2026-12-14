const get=id=>document.getElementById(id);
const issues=[...researchIssues].sort((a,b)=>b.end.localeCompare(a.end));
const {entries,history:reviews}=indexResearch(issues,researchReviews,researchBaseline.items,additions);
const years=[...new Set(entries.map(e=>e.item.date.slice(0,4)))].sort().reverse();
const moves=monthlyMoves(entries,reviews,researchReviews);
const latest=researchReviews.at(-1)?.date;
const category=item=>item.type.split('·')[0].trim();
const el=(tag,text='',cls='')=>{
  const node=document.createElement(tag);
  node.className=cls;
  node.textContent=text;
  return node;
};
const link=(text,url)=>{
  const a=el('a',text);
  a.href=url;
  return a;
};
function rating(entry){
  const node=el('span','','rating');
  const icons=el('span','♥'.repeat(entry.score),'hearts');
  icons.append(el('span','♡'.repeat(5-entry.score),'unfilled'));
  icons.setAttribute('aria-label',entry.score+' 颗心');
  icons.setAttribute('role','img');
  node.append(icons,el('b',total(entry.points)+' 分'));
  return node;
}
function evidence(parent,list){
  const box=el('div','','sources');
  for(const [label,url] of list) box.append(link(label,url));
  parent.append(box);
}
function breakdown(entry) {
  const box=el('div','','scores');
  for(const [i,n] of entry.points.entries()){
    const line=el('div',axes[i]+' '+n+'/'+limits[i]);
    const bar=el('progress');
    bar.max=limits[i];bar.value=n;bar.setAttribute('aria-label',axes[i]);
    line.append(bar);box.append(line);
  }
  return box;
}
function detail(item,id,back){
  const card=el('details','','research-detail');
  card.id=id;
  const caption=el('summary',item.title);
  caption.append(el('small',item.team+' · '+item.date));
  const body=el('div','','article');
  for(const [label,value] of [['机制',item.mechanism],['证据',item.evidence],['初评判断',item.judgment]]){
    const line=el('p');
    line.append(el('strong',label),value); body.append(line);
  }
  evidence(body,item.sources);
  const trail=el('section','','review-history');
  trail.append(el('h3','评分记录'));
  const list=el('ol');
  for(const entry of [...reviews.get(item.id)].reverse().concat([{...item,points:firstRatings[item.id]}])){
    const li=el('li');
    const label=entry.id ? '首评 · '+(item.added?'补录于 '+item.added:'技术公开于 '+item.date) : '月度复评 · '+entry.date;
    li.append(el('strong',label),rating(entry),el('p',entry.why),breakdown(entry));
    if(!entry.id) evidence(li,entry.sources);
    list.append(li);
  }
  trail.append(list,link('↑ 返回当前榜单',back));
  body.append(trail);
  card.append(caption,body);
  return card;
}
let state;
function render(){
  const {kind,issue,year,back}=state;
  const weekly=kind==='weekly';
  const annual=kind==='annual';
  for(const k of ['weekly','overall','annual'])get(k+'-tab').setAttribute('aria-current',k===kind?'location':'false');
  get('weekly-controls').hidden=!weekly;
  get('year-controls').hidden=!annual;
  get('issues').value=issue.end;
  get('year').value=year;
  get('back').href=back;
  get('ranking-title').textContent=weekly?'每周影响力榜':annual?year+' 年度影响力榜':'技术影响力总榜';
  get('score-heading').textContent=(weekly?'首评':'当前')+'影响力与理由';
  get('overall-status').hidden=weekly;
  get('overall-status').textContent=(annual?'按首次公开年份筛选':'年度回顾精选 + 历期周刊 + 观察池转正')+
    (latest?' · 最近复评 '+latest:' · 尚无月度复评，沿用首评');
  const ranked=rankResearch(entries.filter(e=>weekly?e.issue===issue:!annual||e.item.date.startsWith(year)),weekly?null:reviews);
  const rows=get('research-rows'),notes=get('research-notes');
  rows.replaceChildren();notes.replaceChildren();
  const query=get('find').value.trim().toLowerCase();
  ranked.forEach(({item,assessment},index)=>{
    if(get('category').value && get('category').value!==category(item))return;
    if(get('top').checked&&assessment.score!==5)return;
    if(![item.title,item.summary,item.team,item.type].join(' ').toLowerCase().includes(query))return;
    const id=(weekly?'':annual?'annual-':'overall-')+'tech-'+item.id;
    const row=rows.insertRow();
    const [name,team,summary,score]=Array.from({length:4},()=>row.insertCell());
    name.append(el('b',String(index+1).padStart(2,'0'),'rank'),link(item.title,'#'+id),el('small',item.type));
    team.append(item.team,el('small',item.date));
    summary.textContent=item.summary;
    score.append(rating(assessment),el('small',assessment.why));
    const move=moves.get(item.id);
    if(!weekly&&move!==undefined)score.append(el('small','上次月评总榜 '+(move==='NEW'?'新入榜':move===0?'持平':(move>0?'↑ ':'↓ ')+Math.abs(move)+' 位'),'shift'));
    notes.append(detail(item,id,back));
  });
  get('issue-count').textContent=rows.children.length+' / '+ranked.length+' 项';
  get('research-empty').hidden=!!rows.children.length;
  get('research-empty').textContent=ranked.length?'没有匹配项，可更换筛选条件。':'本期没有达到收录标准的更新。';
  get('research-details').hidden=!rows.children.length;
}
function navigate(){
  const hash=location.hash.slice(1);
  const id=hash.match(/^(?:overall-tech-|annual-tech-|tech-|\d{4}-\d{2}-\d{2}-)(.+)$/)?.[1];
  const selected=entries.find(e=>e.item.id===id);
  const kind=hash.startsWith('annual')?'annual':hash.startsWith('overall')||selected?.issue===null?'overall':'weekly';
  const year=selected?.item.date.slice(0,4)??years.find(y=>hash==='annual-'+y)??years[0];
  const issue=selected?.issue??issues.find(x=>hash==='weekly-'+x.end)??issues[0];
  const back='#'+(kind==='annual'?'annual-'+year:kind==='weekly'?'weekly-'+issue.end:'overall');
  if(state?.back!==back||selected&&!get(hash)){
    get('category').value='';get('find').value='';get('top').checked=false;
    state={kind,issue,year,back};render();
  }
  const target=selected&&get((kind==='weekly'?'':kind+'-')+'tech-'+id);
  if(target){
    target.open=true;
    target.scrollIntoView();
  }else if(hash) get('research-overview').scrollIntoView();
}
get('issue-date').textContent=issues[0].start+' 至 '+issues[0].end;
for(const x of issues)get('issues').add(new Option(x.start+' 至 '+x.end,x.end));
for(const year of years)get('year').add(new Option(year,year));
for(const c of new Set(entries.map(e=>category(e.item))))get('category').add(new Option(c,c));
get('issues').onchange=e=>location.hash='weekly-'+e.target.value;
get('year').onchange=e=>location.hash='annual-'+e.target.value;
for(const id of ['category','find','top']) get(id).oninput=()=>{
  history.replaceState(null,'',state.back);render();
};
document.addEventListener('click',e=>{
  if(e.target.closest('a')?.hash===location.hash&&location.hash)navigate();
});
window.addEventListener('hashchange',navigate);
navigate();

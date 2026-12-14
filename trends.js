const {entries,history:reviews}=indexResearch(researchIssues,researchReviews,researchBaseline.items,additions);
const ranked=rankResearch(entries,reviews);
const moves=monthlyMoves(entries,reviews,researchReviews);
const get=id=>document.getElementById(id);
function node(tag,text=''){
  const n=document.createElement(tag);n.textContent=text;return n;
}
function link(text,href){
  const n=node('a',text);n.href=href;return n;
}
function tech(item){return link(item.title,'research.html#overall-tech-'+item.id);}
const until=[researchBaseline.through,...researchIssues.map(i=>i.end),...additions.map(i=>i.added)].sort().at(-1);
get('until').textContent=until;
const rising=ranked.filter(e=>moves.get(e.item.id)>0).sort((a,b)=>moves.get(b.item.id)-moves.get(a.item.id));
if(researchReviews.length>=2){
  get('change-period').textContent=researchReviews.slice(-2).map(r=>r.date).join(' → ')+' · 总榜名次';
  for(const {item,assessment} of rising.slice(0,5)){
    const line=node('p');
    line.append(node('b','↑ '+moves.get(item.id)+' 位 · '),tech(item),node('small',assessment.why));
    get('risers').append(line);
  }
  if(!rising.length)get('risers').append('本期没有可比名次上升的技术。');
}else{
  get('change-period').textContent='需要两次完整月评，目前已有 '+researchReviews.length+' 次。';
  get('risers').append(node('h3','近 30 天值得跟踪'));
  for(const {item,value} of ranked.filter(e=>e.item.date>=shift(until,-29)).slice(0,3)){
    const line=node('p');
    line.append(node('b',value+' 分 · '),tech(item),node('small',item.why));
    get('risers').append(line);
  }
}
get('window').textContent='近 90 天与前 90 天的精选条目数，仅反映本站选题。';
const counts=new Map();
for(const {item} of ranked){
  if(item.date<shift(until,-179))continue;
  const key=item.type.split('·')[0].trim();
  if(!counts.has(key))counts.set(key,{recent:[],past:[]});
  counts.get(key)[item.date>=shift(until,-89)?'recent':'past'].push(item);
}
const peak=Math.max(1,...Array.from(counts.values(),x=>Math.max(x.past.length,x.recent.length)));
for(const [key,{recent,past}] of [...counts].sort((a,b)=>b[1].recent.length-a[1].recent.length)){
  const line=node('div');
  line.append(node('strong',key),node('span',past.length+' → '+recent.length+' 项'));
  const bar=node('progress');
  bar.max=peak;bar.value=recent.length;bar.setAttribute('aria-label',key+'近期收录数');
  line.append(bar);
  if(recent.length)line.append(tech(recent[0]));
  get('signals').append(line);
}
for(const company of new Set(models.map(m=>m.company))){
  const box=node('article');
  box.append(node('h3',company));
  const list=models.filter(m=>m.company===company).sort((a,b)=>a.when.localeCompare(b.when));
  for(const m of list){
    const line=node('div');
    line.append(node('small',m.when+' · '+specs[m.name].branch),link(m.name,m.url));
    const tags=node('div');
    for(const id of m.tags){
      const tag=link(terms.find(t=>t.id===id).name,'./#'+id);
      tag.className='tag'; tags.append(tag);
    }
    if(!m.tags.length)tags.append(node('small','内部架构未披露'));
    line.append(tags);
    if(specs[m.name].cost)line.append(node('small',specs[m.name].cost));
    if(specs[m.name].research)line.append(link('技术解读 ↗','research.html#overall-tech-'+specs[m.name].research));
    box.append(line);
  }
  get('roadmap').append(box);
}

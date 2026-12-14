'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const {execFileSync}=require('node:child_process');
const read = f => fs.readFileSync(path.join(__dirname,f),'utf8');
const files=['catalog.js','research-data.js','research-baseline.js','research-rating.js','research-reviews.js','research-ranking.js'];
function load(reader){
  const ctx=vm.createContext({});
  for(const file of files)vm.runInContext(reader(file),ctx,{filename:file,timeout:2000});
  return vm.runInContext('({models,specs,terms,researchIssues,researchBaseline,firstRatings,researchReviews,additions,axes,limits,total,hearts,shift,naturalWeek,indexResearch,rankResearch,monthlyMoves})',ctx);
}
const data=load(read);
const {shift,naturalWeek,limits,total,hearts,indexResearch,rankResearch,monthlyMoves}=data;
const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai'}).format(new Date());
const flags=new Set(process.argv.slice(2));
const date=d=>typeof d==='string' && /^\d{4}-\d{2}-\d{2}$/.test(d)&&shift(d,0)===d;
const text=x=>typeof x==='string'&&x.trim().length>0;
function url(s){return text(s)&&new URL(s).protocol==='https:'}
function links(list,required=true,local=false){
  assert.ok(Array.isArray(list)&&(!required||list.some(p=>Array.isArray(p)&&String(p[1]).startsWith('https://')))&&list.every(pair=>
    Array.isArray(pair)&&pair.length===2&&text(pair[0])&&(local&&data.terms.some(t=>pair[1]==='./#'+t.id)||url(pair[1]))),'Missing or invalid HTTPS evidence');
}
function rating(id,points,entry){
  assert.ok(Array.isArray(points)&&points.length===5&&limits.every((max,i)=>
    Number.isInteger(points[i])&&points[i]>=0&&points[i]<=max),id+' invalid dimensions');
  assert.equal(hearts(total(points)),entry.score,id+' inconsistent heart rating');
}
function validate(d,now=today,strict=flags){
  const {models,specs,terms,researchIssues:issues,researchBaseline:base,firstRatings:ratings,researchReviews:reviews,additions}=d;
  const ids=new Map(),weekIds=new Set(),baseIds=new Set();
  const itemCheck=(i,start,end,added)=>{
    assert.ok(/^[a-z0-9-]+$/.test(i.id)&&date(i.date)&&i.date>=start&&i.date<=end&&end<=now,i.id+' invalid publication');
    for(const key of ['title','team','summary','why','mechanism','evidence','judgment','type'])assert.ok(text(i[key]),i.id+' missing '+key);
    links(i.sources,true,true);rating(i.id,ratings[i.id],i);
    if(ids.has(i.id)){
      const prev=ids.get(i.id).item;
      assert.ok(prev.date===i.date&&prev.team===i.team&&prev.title===i.title&&prev.score===i.score,'Conflicting annual and weekly record '+i.id);
    }else ids.set(i.id,{item:i,added});
  };
  assert.ok(date(base.start)&&date(base.through)&&base.through<=now&&base.start<=base.through);
  for(const item of base.items){
    assert.ok(!baseIds.has(item.id),'Duplicate annual ID');
    baseIds.add(item.id);
    itemCheck(item,base.start,base.through,base.through);
  }
  let last;
  for(const issue of issues){
    assert.ok(date(issue.start)&&date(issue.end)&&naturalWeek(issue.start).start===issue.start&&shift(issue.start,6)===issue.end&&issue.end<now,'Invalid or unfinished natural week');
    if(last)assert.equal(issue.start,shift(last,1),'Gap or duplicate week');
    last=issue.end;
    for(const i of issue.items){
      assert.ok(!weekIds.has(i.id),'Duplicate weekly ID');
      weekIds.add(i.id);
      const added=i.added??shift(issue.end,1);
      assert.ok(date(added)&&added>issue.end&&added<=now,'Invalid weekly inclusion date');
      itemCheck(i,issue.start,issue.end,added);
    }
  }
  assert.ok(last,'Missing issues');
  if(strict.has('--weekly'))assert.equal(last,shift(naturalWeek(now).start,-1),'Missing latest completed week');
  for(const i of additions){
    assert.ok(!ids.has(i.id)&&date(i.added)&&i.added<=now,'Duplicate or invalid promotion');
    itemCheck(i,'1900-01-01',i.added,i.added);
  }
  assert.equal(ids.size,Object.keys(ratings).length,'Orphaned first rating');
  const current=new Map(Object.entries(ratings));
  let previous='';
  for(const review of reviews){
    assert.ok(date(review.date)&&review.date<=now&&review.date.slice(0,7)>previous,'Invalid or repeated review month');
    previous=review.date.slice(0,7);
    for(const [id,entry] of Object.entries(review.entries)){
      assert.ok(ids.has(id)&&review.date>=ids.get(id).added&&review.date>=ids.get(id).item.date,id+' premature review');
      assert.ok(text(entry.why),'Missing reason '+id);
      rating(id,entry.points,entry);
      links(entry.sources,entry.points.some((n,i)=>n!==current.get(id)[i]));
      current.set(id,entry.points);
    }
    for(const [id,info] of ids)if(info.added<review.date)assert.ok(Object.hasOwn(review.entries,id),'Incomplete review '+id);
  }
  if(strict.has('--require-complete-review')){
    assert.equal(previous,now.slice(0,7),'Current month required');
    assert.equal(Object.keys(reviews.at(-1).entries).length,ids.size,'Review must cover every item');
  }
  const tags=new Set(terms.map(t=>t.id));
  assert.equal(tags.size,terms.length);
  for(const t of terms){links(t.sources);assert.ok([t.name,t.how,t.cn,t.flow,t.tradeoff].every(text))}
  assert.equal(new Set(models.map(m=>m.name)).size,models.length);
  const branches=new Set();
  for(const region of ['国内','国外'])assert.equal(new Set(models.filter(m=>m.region===region&&m.latest).map(m=>m.company)).size,4);
  for(const m of models){
    const s=specs[m.name];
    assert.ok(s&&text(s.branch)&&url(m.url)&&m.tags.every(t=>tags.has(t))&&(!s.ref||url(s.ref))&&(!s.research||ids.has(s.research)),m.name+' broken links');
    assert.ok(date(m.when)&&date(m.checked)&&m.when<=m.checked&&m.checked<=now,m.name+' invalid dates');
    if(m.open)assert.ok(text(m.license)&&url(m.licenseUrl));
    if(m.latest){
      const key=m.company+'/'+s.branch;
      assert.ok(!branches.has(key)&&!models.some(n=>n.company===m.company&&specs[n.name].branch===s.branch&&n.when>m.when),'Stale latest '+key);
      branches.add(key);
    }
  }
  return ids;
}
const ids=validate(data);
for(const f of ['app.js','research.js','trends.js'])new vm.Script(read(f),{filename:f});
for(const f of ['index.html','research.html','trends.html']){
  for(const [,asset] of read(f).matchAll(/(?:src|href)="([\w.-]+\.(?:js|css|html))"/g))read(asset);
}
function watch(list,now,selected){
  const seen=new Set(),due=[];
  for(const i of list){
    assert.ok(/^[a-z0-9-]+$/.test(i.id)&&!seen.has(i.id)&&url(i.url)&&text(i.reason)&&text(i.title)&&date(i.date)&&date(i.firstSeen)&&i.date<=i.firstSeen&&i.firstSeen<=now);
    seen.add(i.id);
    assert.ok(!i.status||['promoted','archived'].includes(i.status));
    assert.equal(selected.has(i.id),i.status==='promoted','Watch status mismatch '+i.id);
    let previous=i.firstSeen;
    for(const c of i.checks){
      assert.ok(date(c.date)&&c.date>=previous&&c.date<=now&&text(c.why));previous=c.date;
    }
    if(i.status){assert.ok(i.checks.length,'Record final decision');continue}
    for(const n of [30,90]){
      const target=shift(i.firstSeen,n);
      if(i.checks.some(c=>c.date>=target))continue;
      if(target<=now)due.push(i.id+' '+n+'d '+target);
      break;
    }
    if(previous>=shift(i.firstSeen,90)&&shift(previous,90)<=now)due.push(i.id+' follow-up');
  }
  return due;
}
if(fs.existsSync(path.join(__dirname,'watchlist.json'))){
  const due=watch(JSON.parse(read('watchlist.json').replace(/^\uFEFF/,'')),today,ids);
  console.log('Observation follow-ups:',due.join(', ')||'none');
  if(flags.has('--weekly')||flags.has('--require-complete-review'))assert.equal(due.length,0,'Pending follow-ups');
}else if(flags.has('--weekly')||flags.has('--require-complete-review'))throw Error('Local watchlist.json is required');
if(flags.has('--protect-history')){
  const old=load(file=>execFileSync('git',['show','HEAD:'+file],{cwd:__dirname,encoding:'utf8'}));
  for(const key of ['researchIssues','researchReviews','additions']){
    assert.equal(JSON.stringify(data[key].slice(0,old[key].length)),JSON.stringify(old[key]),'History changed '+key);
  }
  for(const [id,pts] of Object.entries(old.firstRatings))assert.equal(JSON.stringify(data.firstRatings[id]),JSON.stringify(pts),'First rating changed '+id);
}
// Regressions use in-memory fixtures only.
const weekly=data.researchIssues;
const later=shift(weekly.at(-1).end,22);
assert.throws(()=>validate({...data,researchIssues:[...weekly,{start:shift(later,-7),end:shift(later,-1),items:[]}]},later,new Set()),/Gap/);
const testReview=(id,entry,date=today)=>validate({...data,researchReviews:[{date,entries:{[id]:entry}}]},today,new Set());
const low={points:[1,1,1,1,1],score:1,why:'fixture',sources:[]};
assert.throws(()=>testReview('dflash',low),/evidence/);
assert.throws(()=>testReview('dflash',low,'2025-01-01'),/premature/);
assert.throws(()=>testReview('dflash',{...low,points:data.firstRatings.dflash,score:5}),/Incomplete/);
const candidate={id:'candidate',title:'Sample',date:'2026-10-01',firstSeen:'2026-10-01',url:'https://example.com',reason:'test',checks:[]};
assert.equal(watch([candidate],'2026-10-31',new Map()).length,1);
candidate.checks.push({date:'2026-11-01',why:'test'});
assert.equal(watch([candidate],'2026-12-30',new Map()).length,1);
assert.throws(()=>watch([{...candidate,status:'promoted'}],'2026-12-30',new Map()));
assert.equal(watch([{...candidate,status:'promoted'}],'2026-12-30',new Map([['candidate',1]])).length,0);
assert.equal(naturalWeek('2027-01-01').start,'2026-12-28');
const sample=[{date:'2026-12-01',entries:{dflash:low,engram:{points:[2,2,2,2,2]}}},{date:'2027-01-01',entries:{dflash:{points:[4,4,4,4,4]},engram:low}}];
const {entries,history}=indexResearch([],sample,data.researchBaseline.items);
const delta=monthlyMoves(entries,history,sample);
assert.equal(delta.get('dflash'),1);
assert.equal(delta.get('engram'),-1);
assert.equal(rankResearch(entries).find(e=>e.item.id==='dflash').value,total(data.firstRatings.dflash));
assert.equal(rankResearch(entries,history).find(e=>e.item.id==='dflash').value,20);
console.log('Checked',data.models.length,'models,',ids.size,'technologies,',weekly.length,'weeks and regression fixtures.');

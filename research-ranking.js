const axes = ['技术突破','实际收益','行业采用','通用性','证据可信度'];
const limits = [25,25,25,15,10];
const total = points => points.reduce((sum, n) => sum + n, 0);
const hearts = n => n >= 85 ? 5 : n >= 70 ? 4 : n >= 50 ? 3 : n >= 30 ? 2 : 1;

function shift(date, days) {
  const d = new Date(date+'T00:00:00Z');
  d.setUTCDate(d.getUTCDate()+days);
  return d.toISOString().slice(0,10);
}
function naturalWeek(date) {
  const start = shift(date, -(new Date(date+'T00:00:00Z').getUTCDay()+6)%7);
  return {start, end:shift(start,6)};
}
function indexResearch(issues, reviews, baselineItems = [], extra = []) {
  const combined = new Map([...baselineItems,...extra].map(item => [item.id,{item,issue:null}]));
  for (const issue of issues) {
    for (const item of issue.items) combined.set(item.id, {item,issue});
  }
  const entries = [...combined.values()];
  const history = new Map(entries.map(({item}) => [item.id, []]));
  for (const review of [...reviews].sort((a,b) => a.date.localeCompare(b.date))) {
    for (const [id, assessment] of Object.entries(review.entries)) {
      history.get(id)?.push({...assessment,date:review.date});
    }
  }
  return {entries,history};
}
function rankResearch(entries, history, cutoff = '9999-12-31') {
  return entries.map(entry => {
    const reviewed = history?.get(entry.item.id)?.findLast(r=>r.date<=cutoff);
    const assessment = reviewed ?? {...entry.item, points:firstRatings[entry.item.id]};
    return {...entry, assessment, reviewed, value:total(assessment.points)};
  }).sort((a,b) => b.value-a.value ||
    b.assessment.points[2]-a.assessment.points[2] ||
    b.assessment.points[4]-a.assessment.points[4] ||
    a.item.id.localeCompare(b.item.id));
}
// 只比较两期实际复评的名次，未复评的新技术不会挤掉历史名次。
function monthlyMoves(entries, history, reviews) {
  if (reviews.length<2) return new Map();
  const snapshots = [...reviews].sort((a,b)=>a.date.localeCompare(b.date)).slice(-2)
    .map(review=>rankResearch(entries.filter(e=>Object.hasOwn(review.entries,e.item.id)),history,review.date));
  const old = new Map(snapshots[0].map((e,i)=>[e.item.id,i+1]));
  return new Map(snapshots[1].map(({item},i)=>[item.id,old.has(item.id)?old.get(item.id)-i-1:'NEW']));
}

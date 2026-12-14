// All display text and links come from the reviewed local catalog.
const byId = id => document.getElementById(id);
const termById = new Map(terms.map(term => [term.id, term]));
function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}
function link(label, url, className) {
  const anchor = element('a', label, className);
  anchor.href = url;
  return anchor;
}
const lastChecked=models.map(m=>m.checked).sort().at(-1);
byId('verified').textContent='最近核实 '+lastChecked;
byId('verified').dateTime=lastChecked;
let region = '全部';
function renderTable() {
  const query=byId('model-search').value.trim().toLowerCase();
  const visible = models.filter(m => (!byId('latestOnly').checked||m.latest) &&
    [m.company,m.name,m.family,...m.tags.map(id=>termById.get(id).name)].join(' ').toLowerCase().includes(query) && (region === '全部' || m.region === region) && (!byId('openOnly').checked || m.open));
  const rows = byId('rows');
  rows.replaceChildren();
  for (const m of visible.sort((a,b)=>Number(b.latest)-Number(a.latest)||b.when.localeCompare(a.when))) {
    const row = rows.insertRow();
    const [provider, model, arch, license] = Array.from({length:4}, () => row.insertCell());
    provider.className = 'provider';
    provider.append(element('strong', m.company), element('small', m.region + ' · ' + m.family),element('small','核实 '+m.checked));
    model.className = 'model';
    model.append(link(m.name,m.url));
    if (m.latest) model.append(element('span',specs[m.name].branch+' 最新','latest'));
    model.append(element('small',m.when + ' · ' + m.description));
    for (const id of m.tags) arch.append(link(termById.get(id).name, '#' + id, 'tag'));
    if (!m.tags.length) arch.append(element('span','内部结构未披露','quiet'));
    license.className = 'license';
    license.append(element('span',m.open ? '开放权重' : (m.weightStatus || '未开放权重'),m.open ? 'status open' : 'status'));
    if (m.license) {
      const line = element('small');
      line.append(m.licenseUrl ? link(m.license,m.licenseUrl) : m.license);
      license.append(line);
    }
  }
  byId('count').textContent = new Set(visible.map(m=>m.company)).size + ' 家厂商 · ' + visible.length + ' 款模型';
  byId('empty').hidden = visible.length > 0;
}
for (const btn of document.querySelectorAll('[data-region]')) {
  btn.addEventListener('click', () => {
    region = btn.dataset.region;
    for (const item of btn.parentElement.children) item.setAttribute('aria-pressed',String(item === btn));
    renderTable();
  });
}
byId('latestOnly').onchange=renderTable;
byId('model-search').oninput=renderTable;
byId('openOnly').addEventListener('change',renderTable);
for (const t of terms) {
  const entry = element('details');
  entry.id = t.id;
  const title = element('summary',t.name);
  title.append(element('small',t.cn));
  const article = element('div',null,'article');
  article.append(element('p',t.flow,'flow'),element('p',t.how),element('p',t.tradeoff));
  const examples = models.filter(m => m.tags.includes(t.id));
  const related = element('p','见于 '+examples.map(m=>m.name).join('、'));
  const sources = element('div',null,'sources');
  for (const [title,url] of t.sources) sources.append(link(title,url));
  article.append(related,sources);
  entry.append(title,article);
  byId('terms').append(entry);
}
function revealTerm() {
  const target = byId(location.hash.slice(1));
  if (target?.tagName !== 'DETAILS') return;
  target.open = true;
  target.scrollIntoView({block:'start'});
}
document.addEventListener('click', event => {
  const anchor = event.target.closest('.tag');
  if (anchor && anchor.hash === location.hash) revealTerm();
});
window.addEventListener('hashchange',revealTerm);
renderTable();
revealTerm();

const choices = byId('choices');
const chosen = new Set();
const route = new URLSearchParams(location.search).getAll('m').filter(n=>models.some(m=>m.name===n));
for (const name of (route.length ? route : models.filter(m=>m.latest&&m.tags.length&&m.region==='国内').slice(0,3).map(m=>m.name)).slice(0,4)) chosen.add(name);
function drawComparison() {
  const list = [...chosen].map(name => models.find(m=>m.name===name));
  for (const box of choices.querySelectorAll('input')) {
    box.checked=chosen.has(box.value);
    box.disabled=!box.checked && list.length>=4;
  }
  byId('compare-count').textContent='已选 '+list.length+' / 4';
  const grid=byId('compare-table');
  grid.replaceChildren();
  if (!list.length) {
    grid.append(element('p','选中上方模型开始对比。'));
    return;
  }
  const keys=[
    ['架构',m=>m.tags.length?m.tags.map(id=>link(termById.get(id).name,'#'+id,'tag')):'未披露'],
    ['注意力','attention'],['参数口径','params'],['每 token 激活','active'],['上下文 / token','context'],
    ['缓存优化','cache'],['推理策略','inference'],['部署考量 · 解读','cost'],
    ['权重与许可',m=>m.open?link(m.license,m.licenseUrl):m.weightStatus||'未开放权重'],
    ['证据', (m,s)=>[link('官方资料',m.url),...(s.ref?[' · ',link('规格参考',s.ref)]:[])]],
    ['相关技术',(m,s)=>s.research?link('查看技术解读','research.html#overall-tech-'+s.research):'—']
  ];
  const table=element('table');
  const top=table.createTHead().insertRow();
  for (const title of ['对比维度',...list.map(m=>m.name)]) top.append(element('th',title));
  const body=table.createTBody();
  for(const [label,key] of keys) {
    const tr=body.insertRow();
    const th=element('th',label);
    th.scope='row';
    tr.append(th);
    for(const m of list) {
      const s=specs[m.name];
      const val=typeof key==='function'?key(m,s):s[key];
      const td=tr.insertCell();
      td.dataset.model=m.name;
      td.append(...(Array.isArray(val)?val:[val||element('span','未核实','quiet')]));
    }
  }
  grid.append(table);
}
function updateChoice() {
  const url=new URL(location.href);
  url.searchParams.delete('m');
  for(const name of chosen) url.searchParams.append('m',name);
  url.hash='compare';
  history.replaceState(null,'',url);
  drawComparison();
}
for(const m of models) {
  const label=element('label');
  const box=element('input');
  box.type='checkbox';box.value=m.name;
  box.onchange=()=>{if(box.checked) chosen.add(m.name); else chosen.delete(m.name); updateChoice();};
  label.append(box,' '+m.name);
  choices.append(label);
}
byId('clear').onclick=()=>{chosen.clear();updateChoice();};
drawComparison();

const vendors=byId('vendors');
for (const company of new Set(models.map(m=>m.company))) vendors.add(new Option(company,company));
function timeline(){
  const panel=byId('timeline');
  panel.replaceChildren();
  const list=models.filter(m=>!vendors.value||vendors.value===m.company).sort((a,b)=>b.when.localeCompare(a.when));
  for (const m of list) {
    const row=element('li');
    row.append(element('time',m.when),link(m.name,m.url),element('span',m.description));
    panel.append(row);
  }
}
vendors.onchange=timeline;
timeline();
if(['#compare','#evolution','#glossary'].includes(location.hash)) byId(location.hash.slice(1)).scrollIntoView();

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
let region = '全部';
function renderTable() {
  const visible = models.filter(m => (region === '全部' || m.region === region) && (!byId('openOnly').checked || m.open));
  const rows = byId('rows');
  rows.replaceChildren();
  for (const m of visible) {
    const row = rows.insertRow();
    const [provider, model, arch, license] = Array.from({length:4}, () => row.insertCell());
    provider.className = 'provider';
    provider.append(element('strong', m.company), element('small', m.region + ' · ' + m.family));
    model.className = 'model';
    model.append(link(m.name,m.url));
    if (m.latest) model.append(element('span','最新','latest'));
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
byId('rows').addEventListener('click', event => {
  const anchor = event.target.closest('.tag');
  if (anchor && anchor.hash === location.hash) revealTerm();
});
window.addEventListener('hashchange',revealTerm);
renderTable();
revealTerm();

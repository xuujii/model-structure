const get = id => document.getElementById(id);
const byDate = (a, b) => b.end.localeCompare(a.end);
const issues = [...researchIssues].sort(byDate);
const selector = get('issues');
const articleId = (issue, item) => issue.end + '-' + item.id;

function element(tag, content, className) {
  const node = document.createElement(tag);
  if (content) node.textContent = content;
  if (className) node.className = className;
  return node;
}
function link(label, url) {
  const anchor = element('a', label);
  anchor.href = url;
  return anchor;
}
function dateTag(date) {
  const node = element('time', date);
  node.dateTime = date;
  return node;
}
function rating(score) {
  const filled = element('span', '♥'.repeat(score));
  const unfilled = element('span', '♡'.repeat(5 - score), 'unfilled');
  filled.setAttribute('aria-hidden', 'true');
  unfilled.setAttribute('aria-hidden', 'true');
  const node = element('span', null, 'hearts');
  node.setAttribute('role', 'img');
  node.setAttribute('aria-label', score + ' 分，共 5 分');
  node.append(filled, unfilled);
  return node;
}
function renderIssue(issue) {
  selector.value = issue.end;
  const date = get('issue-date');
  date.dateTime = issue.end;
  date.textContent = issue.start + ' 至 ' + issue.end;
  get('issue-count').textContent = issue.items.length + ' 条更新';
  get('research-empty').hidden = issue.items.length > 0;
  const rows = get('research-rows');
  const notes = get('research-notes');
  rows.replaceChildren();
  notes.replaceChildren();
  const ranked = [...issue.items].sort((a, b) => b.score - a.score || b.date.localeCompare(a.date));
  for (const item of ranked) {
    const id = articleId(issue, item);
    const row = rows.insertRow();
    const [name, team, summary, assessment] = Array.from({length: 4}, () => row.insertCell());
    name.append(link(item.title, '#' + id), element('small', item.type));
    const timing = element('small');
    timing.append(dateTag(item.date));
    team.append(item.team, timing);
    summary.textContent = item.summary;
    assessment.append(rating(item.score), element('small', item.why));

    const detail = element('details', null, 'research-detail');
    detail.id = id;
    const caption = element('summary', item.title);
    caption.append(element('small', item.team));
    const body = element('div', null, 'article');
    for (const [label, explanation] of [['机制', item.mechanism], ['证据', item.evidence], ['判断', item.judgment]]) {
      const paragraph = element('p');
      paragraph.append(element('strong', label), explanation);
      body.append(paragraph);
    }
    const sources = element('div', null, 'sources');
    for (const [title, url] of item.sources) sources.append(link(title, url));
    body.append(sources);
    detail.append(caption, body);
    notes.append(detail);
  }
}
function renderLocation() {
  const id = location.hash.slice(1);
  const issue = issues.find(candidate => candidate.end === id || candidate.items.some(item => articleId(candidate, item) === id));
  if (issue && issue.end !== selector.value) renderIssue(issue);
  const target = get(id);
  if (target?.tagName === 'DETAILS') {
    target.open = true;
    target.scrollIntoView({block: 'start'});
  }
}
for (const issue of issues) {
  const option = element('option', issue.start + ' 至 ' + issue.end);
  option.value = issue.end;
  selector.append(option);
}
selector.addEventListener('change', () => {
  renderIssue(issues.find(issue => issue.end === selector.value));
  location.hash = selector.value;
});
get('research-rows').addEventListener('click', event => {
  if (event.target.closest('a')?.hash === location.hash) renderLocation();
});
window.addEventListener('hashchange', renderLocation);
renderIssue(issues[0]);
renderLocation();

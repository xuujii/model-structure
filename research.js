const get = id => document.getElementById(id);
const byDate = (a, b) => b.end.localeCompare(a.end);
const issues = [...researchIssues].sort(byDate);
const selector = get('issues');
const {entries, history: reviewHistory} = indexResearch(issues, researchReviews, researchBaseline.items);
const entryById = new Map(entries.map(entry => [entry.item.id, entry]));
const latestReview = researchReviews.map(review => review.date).sort().at(-1);
let renderedView = '';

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
function sourceLinks(list) {
  const sources = element('div', null, 'sources');
  for (const [title, url] of list) sources.append(link(title, url));
  return sources;
}
function renderRanking(overall, issue) {
  const ranked = overall ? rankResearch(entries, reviewHistory) :
    rankResearch(issue.items.map(item => entryById.get(item.id)));
  const prefix = overall ? 'overall-tech-' : 'tech-';
  get('weekly-controls').hidden = overall;
  if (issue) selector.value = issue.end;
  get('weekly-tab').setAttribute('aria-current', overall ? 'false' : 'location');
  get('overall-tab').setAttribute('aria-current', overall ? 'location' : 'false');
  get('ranking-title').textContent = overall ? '技术影响力总榜' : '每周影响力榜';
  get('score-heading').textContent = overall ? '当前影响力与理由' : '首评影响力与理由';
  get('overall-status').hidden = !overall;
  const coverage = '年度回顾 ' + researchBaseline.start + ' 至 ' + researchBaseline.through + ' · 持续纳入周刊';
  get('overall-status').textContent = coverage + (latestReview ?
    ' · 最近一次月度复评 ' + latestReview : ' · 首次月度复评前沿用初始评分');
  get('issue-count').textContent = ranked.length + ' 项技术';
  get('research-empty').hidden = ranked.length > 0;
  const rows = get('research-rows');
  const notes = get('research-notes');
  rows.replaceChildren();
  notes.replaceChildren();
  for (const {item, assessment, reviewed} of ranked) {
    const id = prefix + item.id;
    const row = rows.insertRow();
    const [name, team, summary, scoreCell] = Array.from({length: 4}, () => row.insertCell());
    name.append(link(item.title, '#' + id), element('small', item.type));
    const timing = element('small');
    timing.append(dateTag(item.date));
    team.append(item.team, timing);
    summary.textContent = item.summary;
    scoreCell.append(rating(assessment.score), element('small', assessment.why));
    if (overall && reviewed) {
      scoreCell.append(element('small', '初评 ' + item.score + ' 分 · ' + reviewed.date + ' 复评'));
    }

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
    body.append(sourceLinks(item.sources));
    const reviewSection = element('div', null, 'review-history');
    reviewSection.append(element('strong', '复评记录'));
    const reviews = reviewHistory.get(item.id);
    if (reviews.length) {
      const list = element('ul');
      for (const review of [...reviews].reverse()) {
        const entry = element('li');
        entry.append(dateTag(review.date), ' · ', rating(review.score), element('p', review.why), sourceLinks(review.sources));
        list.append(entry);
      }
      reviewSection.append(element('p', '初始评分 ' + item.score + ' / 5'), list);
    } else {
      reviewSection.append(element('p', '尚未进行月度复评。'));
    }
    body.append(reviewSection);
    detail.append(caption, body);
    notes.append(detail);
  }
}
function renderLocation() {
  const hash = location.hash.slice(1);
  if (hash === 'research-overview' && renderedView) return;
  const itemId = hash.match(/^(?:overall-tech-|tech-|\d{4}-\d{2}-\d{2}-)(.+)$/)?.[1];
  const selected = entryById.get(itemId);
  const overall = hash === 'overall' || hash.startsWith('overall-tech-') || selected?.issue === null;
  const issue = overall ? null : selected?.issue ??
    issues.find(candidate => hash === 'weekly-' + candidate.end) ?? issues[0];
  const view = overall ? 'overall' : issue.end;
  if (view !== renderedView) {
    renderRanking(overall, issue);
    renderedView = view;
  }
  const target = selected && get((overall ? 'overall-tech-' : 'tech-') + itemId);
  if (target?.tagName === 'DETAILS') {
    target.open = true;
    target.scrollIntoView({block: 'start'});
  }
}
const date = get('issue-date');
date.dateTime = issues[0].end;
date.textContent = issues[0].start + ' 至 ' + issues[0].end;
for (const issue of issues) {
  const option = element('option', issue.start + ' 至 ' + issue.end);
  option.value = issue.end;
  selector.append(option);
}
selector.addEventListener('change', () => {
  location.hash = 'weekly-' + selector.value;
});
get('research-rows').addEventListener('click', event => {
  if (event.target.closest('a')?.hash === location.hash) renderLocation();
});
window.addEventListener('hashchange', renderLocation);
renderLocation();

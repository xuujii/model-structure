function naturalWeek(date) {
  const monday = new Date(date + 'T00:00:00Z');
  monday.setUTCDate(monday.getUTCDate() - (monday.getUTCDay() + 6) % 7);
  const sunday = new Date(monday);
  sunday.setUTCDate(sunday.getUTCDate() + 6);
  return {start: monday.toISOString().slice(0, 10), end: sunday.toISOString().slice(0, 10)};
}

function indexResearch(issues, reviews, baselineItems = []) {
  const combined = new Map(baselineItems.map(item => [item.id, {item, issue: null}]));
  for (const issue of issues) {
    // A technology can appear in an annual review before its natural week ends.
    for (const item of issue.items) combined.set(item.id, {item, issue});
  }
  const entries = [...combined.values()];
  const history = new Map(entries.map(({item}) => [item.id, []]));
  for (const review of [...reviews].sort((a, b) => a.date.localeCompare(b.date))) {
    for (const [id, assessment] of Object.entries(review.entries)) {
      history.get(id)?.push({...assessment, date: review.date});
    }
  }
  return {entries, history};
}

function rankResearch(entries, history) {
  return entries.map(entry => {
    const reviewed = history?.get(entry.item.id)?.at(-1);
    return {...entry, assessment: reviewed ?? entry.item, reviewed};
  }).sort((a, b) => b.assessment.score - a.assessment.score ||
    b.item.date.localeCompare(a.item.date) || a.item.id.localeCompare(b.item.id));
}

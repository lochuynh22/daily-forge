const el = id => document.getElementById(id);
const topics = { java: 'Java backend', micro: 'Microservices' };

export function renderFeedback(card, round, records) {
  const revealed = Boolean(card && round.submitted);
  el('model').textContent = revealed ? card.answer : '';
  const reading = el('reading');
  reading.removeAttribute('href');
  reading.textContent = '';
  if (revealed) {
    reading.href = card.reading.url;
    reading.textContent = 'Đọc sâu · ' + card.reading.title + ' ↗';
  }
  const lesson = el('related-lesson');
  lesson.hidden = !revealed || !card.lessonId;
  if (lesson.hidden) lesson.removeAttribute('href');
  else lesson.href = './#' + card.lessonId;
  el('criteria').replaceChildren(...(revealed ? card.criteria : []).map((item, index) => {
    const li = document.createElement('li');
    const label = document.createElement('label');
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.value = index;
    input.checked = round.matched?.includes(index) || false;
    label.append(input, document.createTextNode(item));
    li.append(label);
    return li;
  }));
  el('rubric-status').textContent = revealed && round.matched ? round.matched.length + ' / ' + card.criteria.length + ' ý đã nêu.' : '';
  el('feedback').hidden = !revealed;
  const previous = revealed ? records[card.id]?.answer : '';
  el('previous').hidden = !previous;
  el('previous').open = false;
  el('old-answer').textContent = previous || '';
  const extra = revealed ? round.followup : null;
  el('deeper').open = Boolean(extra?.draft);
  el('extra-prompt').textContent = revealed ? card.followup : '';
  el('extra-draft').value = extra?.draft || '';
  el('extra-draft').readOnly = Boolean(extra?.submitted);
  el('extra-submit').disabled = !extra?.draft.trim();
  el('extra-submit').hidden = Boolean(extra?.submitted);
  el('extra-model').hidden = !extra?.submitted;
  el('extra-model').textContent = extra?.submitted ? card.followupAnswer : '';
}

export function renderQuestion(card, round) {
  const revealed = round.submitted;
  el('position').textContent = 'CÂU ' + (round.index + 1) + ' / ' + round.ids.length;
  el('round-progress').max = round.ids.length;
  el('round-progress').value = round.index;
  el('subject').textContent = topics[card.track];
  el('level').textContent = card.level;
  el('card-title').textContent = card.title;
  el('prompt').textContent = card.prompt;
  el('draft').value = round.draft;
  el('draft').readOnly = revealed;
  el('submit').hidden = revealed;
  el('submit').disabled = revealed || !round.draft.trim();
}

export function renderResults(round, records, byId) {
  const needsReview = round.ids.filter(id => records[id]?.rating === 'again').length;
  el('result').textContent = round.ids.length + ' câu đã luyện · ' + (round.ids.length - needsReview) + ' câu đã nắm · ' + needsReview + ' câu cần ôn.';
  el('results').replaceChildren(...round.ids.map(id => {
    const li = document.createElement('li');
    const record = records[id];
    li.textContent = byId.get(id).title + ' — ' + (record?.rating === 'known' ? 'Đã nắm' : 'Cần ôn lại');
    if (Number.isInteger(record?.dueDay)) {
      const date = new Date(record.dueDay * 86400000).toLocaleDateString('vi-VN', { timeZone: 'UTC' });
      li.append(document.createElement('br'), 'Ôn tiếp ngày ' + date);
    }
    return li;
  }));
  el('review').hidden = !needsReview;
}

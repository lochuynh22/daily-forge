import { calendarDay, eligibleCards } from './quiz-engine.js';
import { timerText } from './practice-timer.js';

const fold = value => value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replaceAll('đ', 'd');
const displayDate = day => new Date(day * 86400000).toLocaleDateString('vi-VN', { timeZone:'UTC', day:'numeric', month:'numeric' });
export function searchRecords(cards, records, query) {
  const terms = fold(query).trim().split(/\s+/);
  return cards.filter(card => {
    const row = records[card.id];
    if (!row) return false;
    const text = fold([card.title, card.prompt, row.answer, card.followup, row.followup?.draft].join(' '));
    return terms.every(term => text.includes(term));
  }).sort((a,b) => (records[a.id].dueDay ?? Infinity) - (records[b.id].dueDay ?? Infinity));
}

export function reviewWeek(records, today = calendarDay()) {
  const buckets = Array(7).fill(0);
  for (const row of Object.values(records)) {
    if (!Number.isInteger(row.dueDay)) continue;
    const index = Math.max(0, row.dueDay - today);
    if (index < buckets.length) buckets[index]++;
  }
  return buckets;
}

function element(tag, text) {
  const node = document.createElement(tag);
  node.textContent = text;
  return node;
}

export function interviewJournal(cards, getRecords, startReview) {
  const el = id => document.getElementById(id);
  function list() {
    const records = getRecords();
    const matched = searchRecords(cards, records, el('search-records').value);
    el('found').textContent = matched.length ? matched.length + ' tình huống' : 'Chưa tìm thấy câu phù hợp.';
    el('record-list').replaceChildren(...matched.map(card => {
      const record = records[card.id];
      const item = document.createElement('details');
      const heading = element('summary',card.title);
      const rating = record.rating === 'known' ? 'Đã nắm' : 'Cần ôn';
      const stats = element('small', rating + ' · ' + record.attempts + ' lượt');
      heading.append(stats);
      const ownAnswer = element('p', record.answer);
      item.append(heading, element('h4','Bạn đã trả lời'), ownAnswer);
      if (record.timer) item.append(element('small', 'Thời gian trả lời: ' + timerText(record.timer.elapsed)));
      if (record.matched) {
        const missing = card.criteria.filter((_, i) => !record.matched.includes(i));
        if (missing.length) {
          const ul = document.createElement('ul');
          ul.append(...missing.map(text => element('li', text)));
          item.append(element('h4','Ý cần bổ sung'), ul);
        } else {
          item.append(element('p', 'Bạn đã đối chiếu đủ ' + card.criteria.length + ' ý.'));
        }
      }
      if (record.followup?.draft) item.append(element('h4', card.followup), element('p', record.followup.draft));
      const retry = element('button','Thử trả lời lại');
      retry.type = 'button';
      retry.className = 'secondary';
      retry.onclick = () => startReview([card.id]);
      item.append(retry);
      return item;
    }));
  }
  el('search-records').oninput = list;
  el('due-now').onclick = () => {
    const due = eligibleCards(cards, getRecords(), {mode:'due'});
    due.sort((a,b) => getRecords()[a.id].dueDay - getRecords()[b.id].dueDay);
    if (due.length) startReview(due.slice(0, 10).map(card => card.id));
  };
  return function render(active) {
    const records = getRecords();
    el('journal').hidden = active || !Object.keys(records).length;
    if (el('journal').hidden) {
      el('record-list').replaceChildren();
      return;
    }
    const today = calendarDay();
    const week = reviewWeek(records, today);
    el('due-now').hidden = !week[0];
    el('due-now').textContent = 'Ôn ' + Math.min(week[0], 10) + ' câu đến hạn';
    el('week-strip').replaceChildren(...week.map((count,i) => {
      const cell = document.createElement('li');
      if (i === 0) cell.className = 'today';
      cell.append(element('span', i === 0 ? 'Hôm nay' : displayDate(today+i)), element('strong',count + ' câu'));
      return cell;
    }));
    list();
  };
}

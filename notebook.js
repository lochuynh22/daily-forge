export function buildNotebook(cards, records) {
  const lines = ['# Sổ ôn phỏng vấn · Daily Forge', ''];
  for (const [rating, title] of [['again', 'Cần ôn lại'], ['known', 'Đã nắm vững']]) {
    const group = cards.filter(card => records[card.id]?.rating === rating);
    if (!group.length) continue;
    lines.push('## ' + title, '');
    for (const card of group) {
      const record = records[card.id];
      lines.push('### ' + card.title, '', card.prompt, '',
        'Số lần luyện: ' + record.attempts, '', '**Câu trả lời gần nhất**', '',
        ...record.answer.split(/\r?\n/).map(line => '> ' + line), '',
        '**Đáp án tham khảo**', '', card.answer, '',
        ...card.criteria.map((item, index) => {
          if (!record.matched) return '- ' + item;
          return (record.matched.includes(index) ? '- [x] ' : '- [ ] ') + item;
        }), '');
      if (record.followup?.draft) {
        lines.push('**Câu hỏi đào sâu**', '', card.followup, '',
          ...record.followup.draft.split(/\r?\n/).map(line => '> ' + line), '');
        if (record.followup.submitted) lines.push(card.followupAnswer, '');
      }
    }
  }
  return lines.join('\n');
}

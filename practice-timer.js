const goals = [120, 300];
const maxTime = 24 * 60 * 60 * 1000;

export function restoreTimer(input) {
  if (!input || !goals.includes(input.goal) ||
      !Number.isSafeInteger(input.elapsed) || input.elapsed < 0 || input.elapsed > maxTime) return null;
  if (input.since !== null && (!Number.isSafeInteger(input.since) || input.since < 0)) return null;
  return {goal:input.goal, elapsed:input.elapsed, since:input.since};
}

export function elapsedTime(timer, now = Date.now()) {
  const delta = timer.since === null ? 0 : Math.max(0, now - timer.since);
  return Math.min(maxTime, timer.elapsed + delta);
}

export function pauseTimer(timer, now = Date.now()) {
  return {...timer, elapsed:elapsedTime(timer, now), since:null};
}

export function timerText(milliseconds) {
  const seconds = Math.floor(milliseconds / 1000);
  return String(Math.floor(seconds / 60)).padStart(2, '0') + ':' + String(seconds % 60).padStart(2, '0');
}

export function practiceClock(getRound, save) {
  const el = id => document.getElementById(id);
  let interval;
  let announced = false;

  function tick() {
    const timer = getRound()?.timer;
    if (!timer) return;
    const spent = elapsedTime(timer);
    const exceeded = spent >= timer.goal * 1000;
    el('time-value').textContent = timerText(spent) + ' / ' + timerText(timer.goal * 1000);
    if (exceeded && !announced) {
      el('time-message').textContent = 'Đã hết thời gian mục tiêu. Bạn vẫn có thể viết tiếp.';
      announced = true;
    }
  }

  function render() {
    clearInterval(interval);
    const round = getRound();
    const active = round && round.index < round.ids.length;
    const timer = active ? round.timer : null;
    el('clock').hidden = !active || (round.submitted && !timer);
    el('clock').open = Boolean(timer);
    el('time-goal-label').hidden = Boolean(timer);
    el('time-value').hidden = !timer;
    el('time-switch').hidden = !active || round.submitted;
    el('time-switch').textContent = !timer ? 'Bắt đầu bấm giờ' : timer.since === null ? 'Tiếp tục bấm giờ' : 'Tạm dừng';
    el('time-message').textContent = '';
    announced = false;
    if (timer) {
      tick();
      if (timer.since !== null && !round.submitted) interval = setInterval(tick, 500);
    }
  }
  el('time-switch').onclick = () => {
    const round = getRound();
    if (!round || round.submitted || round.index >= round.ids.length) return;
    const now = Date.now();
    if (!round.timer) round.timer = {goal:Number(el('time-goal').value), elapsed:0, since:now};
    else if (round.timer.since === null) round.timer = {...round.timer, since:now};
    else round.timer = pauseTimer(round.timer, now);
    save();
    render();
  };
  return render;
}

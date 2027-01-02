import assert from 'node:assert/strict';
import { once } from 'node:events';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { chromium, firefox, webkit } from 'playwright-core';
import { studyServer } from '../server.js';

const live = process.argv.includes('--live');
const server = live ? null : studyServer();
const require = createRequire(import.meta.url);
async function checkAccessibility(page) {
  await page.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
  const issues = await page.evaluate(async () => {
    const report = await window.axe.run(document, {runOnly:{type:'tag', values:['wcag2a','wcag2aa','wcag21aa']}});
    return report.violations.map(issue => ({rule:issue.id, targets:issue.nodes.map(node => node.target)}));
  });
  assert.deepEqual(issues, [], 'Accessibility issues: ' + JSON.stringify(issues));
}
if (server) {
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
}
let browser;
try {
  const base = live ? 'https://lochuynh22.github.io/daily-forge' : 'http://127.0.0.1:' + server.address().port;
  const engine = process.argv.slice(2).find(arg => arg !== '--live') || 'chromium';
  const browserType = {chromium, firefox, webkit}[engine];
  assert.ok(browserType, 'Supported engines: chromium, firefox, webkit');
  browser = await browserType.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 850 } });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const field = id => page.locator('#' + id);
  await page.goto(base + '/traces.html#division/-7/3');
  await field('guess').fill('-3');
  await page.locator('#grade button').click();
  assert.match(await field('feedback').innerText(), /Kết quả là -2/);
  await field('guess').fill('-2');
  await page.locator('#grade button').click();
  await page.reload();
  await page.waitForFunction(() => document.getElementById('score').textContent === '1 / 875');
  await checkAccessibility(page);
  await page.goto(base + '/drills.html#dedup-8');
  await field('guess').fill('0');
  await page.locator('#grade button').click();
  assert.match(await field('result').innerText(), /Kết quả đúng là -5/);
  await field('guess').fill('-5');
  await page.locator('#grade button').click();
  await page.reload();
  await page.waitForFunction(() => document.getElementById('score').textContent === '1 / 96');
  await checkAccessibility(page);
  await page.goto(base + '/');
  await field('title').waitFor();
  await page.goto(base + '/#java-11');
  await field('interview-link').click();
  await page.waitForFunction(() => !document.getElementById('quiz-filters').disabled);
  assert.equal(await field('track').inputValue(), 'micro');
  await page.goto(base + '/');
  await field('reply').fill('Một câu trả lời độc lập.');
  await field('reveal').click();
  assert.ok(await field('answer').innerText());
  await checkAccessibility(page);
  await field('note').fill('Ôn lại');
  await page.reload();
  assert.equal(await field('note').inputValue(), 'Ôn lại');
  assert.ok(await field('answer').isVisible());
  await page.getByRole('link', { name: 'Quiz phỏng vấn' }).click();
  await field('size').selectOption('3');
  await field('track').selectOption('micro');
  await field('mode').selectOption('review');
  assert.ok(await field('start').isDisabled());
  await field('mode').selectOption('mix');
  await field('start').click();

  for (let i = 0; i < 3; i++) {
    assert.equal(await field('model').textContent(), '');
    assert.equal(await field('reading').getAttribute('href'), null);
    assert.equal(await field('subject').innerText(), 'Microservices');
    await field('draft').fill('   ');
    assert.ok(await field('submit').isDisabled());
    await field('draft').fill('Câu trả lời thứ ' + i);
    if (i === 0) {
      await field('clock').locator('summary').click();
      await field('time-switch').click();
      assert.equal(await field('time-switch').innerText(), 'Tạm dừng');
      await field('time-switch').click();
      await page.reload();
      assert.equal(await field('draft').inputValue(), 'Câu trả lời thứ 0');
      assert.equal(await field('track').inputValue(), 'micro');
      assert.equal(await field('time-switch').innerText(), 'Tiếp tục bấm giờ');
      await field('time-switch').click();
    }
    await field('submit').click();
    await field('feedback').waitFor();
    assert.equal(await field('criteria').locator('li').count(), 3);
    assert.ok((await field('reading').getAttribute('href')).startsWith('https://'));
    await field('criteria').getByRole('checkbox').first().check();
    if (i === 0) {
      await page.reload();
      await field('feedback').waitFor();
      assert.ok(await field('criteria').getByRole('checkbox').first().isChecked());
      assert.equal(await field('draft').getAttribute('readonly'), '');
      assert.ok(await field('time-switch').isHidden());
      await field('deeper').locator('summary').click();
      assert.ok(await field('extra-submit').isDisabled());
      await field('extra-draft').fill('Tôi sẽ đo lại khi thử ở tải cao.');
      await field('extra-submit').click();
      await page.reload();
      await field('extra-model').waitFor();
      assert.ok(await field('extra-model').innerText());
      await checkAccessibility(page);
    }
    await field(i === 0 ? 'retry' : 'master').click();
  }

  await field('summary').waitFor();
  await checkAccessibility(page);
  assert.equal(await field('again').innerText(), '1');
  assert.equal(await field('known').innerText(), '2');
  const downloaded = page.waitForEvent('download');
  await field('export').click();
  const download = await downloaded;
  assert.match(await readFile(await download.path(), 'utf8'), /Câu trả lời thứ 0/);
  await field('review').click();
  assert.equal(await field('draft').inputValue(), '');
  assert.equal(await field('old-answer').textContent(), '');
  await field('draft').fill('Tôi bổ sung cách kiểm chứng.');
  await field('submit').click();
  assert.equal(await field('old-answer').textContent(), 'Câu trả lời thứ 0');
  await field('master').click();
  assert.equal(await field('again').innerText(), '0');

  await field('mode').selectOption('due');
  assert.ok(await field('start').isDisabled());
  await field('mode').selectOption('mix');
  await field('difficulty').selectOption('Chuyên sâu');
  await field('start').click();
  assert.equal(await field('level').innerText(), 'Chuyên sâu');
  await field('draft').fill('Giữ lại nếu hủy kết thúc phiên.');
  page.once('dialog', dialog => dialog.dismiss());
  await field('stop').click();
  assert.ok(await field('draft').isVisible());
  page.once('dialog', dialog => dialog.accept());
  await field('stop').click();
  await field('welcome').waitFor();
  assert.equal(await field('seen').innerText(), '3');
  await field('journal').waitFor();
  assert.equal(await field('week-strip').locator('li').count(), 7);
  await field('search-records').fill('toi bo sung');
  assert.equal(await field('record-list').locator('details').count(), 1);
  await field('record-list').locator('summary').click();
  await field('record-list').getByRole('button', {name:'Thử trả lời lại'}).click();
  assert.ok(await field('journal').isHidden());
  assert.equal(await field('model').textContent(), '');
  page.once('dialog', dialog => dialog.accept());
  await field('stop').click();

  await page.goto(base + '/data.html');
  const downloading = page.waitForEvent('download');
  await field('download').click();
  const backup = await (await downloading).path();
  const freshContext = await browser.newContext();
  const fresh = await freshContext.newPage();
  await fresh.goto(base + '/data.html');
  await fresh.locator('#backup-file').setInputFiles(backup);
  await fresh.locator('#preview').waitFor();
  assert.match(await fresh.locator('#current-counts').innerText(), /Câu đã tự đánh giá\s+0/);
  // A quota failure on the second key must leave both keys as they were.
  await fresh.evaluate(() => {
    const setItem = Storage.prototype.setItem;
    Storage.prototype.setItem = function(key, value) {
      if (key === 'daily-forge-quiz-v1') {
        Storage.prototype.setItem = setItem;
        throw new DOMException('Full', 'QuotaExceededError');
      }
      return setItem.call(this, key, value);
    };
  });
  await fresh.locator('#restore').click();
  assert.match(await fresh.locator('#data-status').innerText(), /không thể lưu/);
  assert.equal(await fresh.evaluate(() => localStorage.getItem('daily-forge-progress-v1')), null);
  await fresh.locator('#restore').click();
  assert.match(await fresh.locator('#current-counts').innerText(), /Câu đã tự đánh giá\s+3/);
  await checkAccessibility(fresh);
  const secondTab = await fresh.context().newPage();
  await secondTab.goto(base + '/quiz.html');
  assert.equal(await secondTab.locator('#seen').innerText(), '3');
  await fresh.locator('#undo').click();
  assert.match(await fresh.locator('#current-counts').innerText(), /Câu đã tự đánh giá\s+0/);
  await secondTab.waitForFunction(() => document.getElementById('seen').textContent === '0');
  await secondTab.goto(base + '/quiz.html?question=java-money');
  await secondTab.locator('#daily').click();
  assert.equal(await secondTab.locator('#card-title').innerText(), 'Đối soát hai số tiền bằng nhau');
  assert.equal(await secondTab.locator('#position').innerText(), 'CÂU 1 / 1');
  assert.equal(await secondTab.locator('#model').textContent(), '');
  secondTab.once('dialog', dialog => dialog.accept());
  await secondTab.locator('#stop').click();
  await fresh.locator('#offline-save').click();
  await fresh.getByRole('button', {name:'Cập nhật bộ bài ngoại tuyến'}).waitFor();
  await freshContext.setOffline(true);
  await secondTab.goto(base + '/');
  await secondTab.locator('#note').fill('Ghi chú khi không có mạng');
  await secondTab.reload();
  assert.equal(await secondTab.locator('#note').inputValue(), 'Ghi chú khi không có mạng');
  await secondTab.getByRole('link', {name:'Quiz phỏng vấn'}).click();
  await secondTab.locator('#daily').click();
  await secondTab.locator('#draft').fill('Tôi đang luyện ngoại tuyến.');
  await secondTab.locator('#submit').click();
  assert.ok(await secondTab.locator('#model').innerText());
  await freshContext.setOffline(false);
  await fresh.context().close();

  for (const width of [320, 390, 768, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    for (const path of ['/', '/quiz.html', '/data.html', '/drills.html', '/traces.html']) {
      await page.goto(base + path);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Overflow at ' + width + ' on ' + path);
    }
  }
  assert.deepEqual(errors, []);
  await page.emulateMedia({colorScheme:'dark'});
  for (const path of ['/', '/quiz.html', '/data.html']) {
    await page.goto(base + path);
    assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).colorScheme), 'dark');
    await checkAccessibility(page);
  }
  const midnight = await browser.newContext({timezoneId:'Asia/Ho_Chi_Minh'});
  await midnight.clock.install({time:new Date('2027-01-01T23:58:00+07:00')});
  const late = await midnight.newPage();
  await late.goto(base + '/quiz.html');
  await late.locator('#daily').click();
  await late.locator('#draft').fill('Tôi trả lời trước nửa đêm.');
  await late.locator('#submit').click();
  await late.locator('#master').click();
  await late.locator('#mode').selectOption('due');
  assert.ok(await late.locator('#start').isDisabled());
  await midnight.clock.fastForward('03:00');
  assert.ok(await late.locator('#start').isEnabled());
  await late.locator('#due-now').click();
  assert.equal(await late.locator('#position').innerText(), 'CÂU 1 / 1');
  await midnight.close();
  console.log(engine + ' checks passed: lessons, interviews, spaced reviews, accessibility, backups and offline practice.');
} finally {
  await browser?.close();
  server?.close();
}

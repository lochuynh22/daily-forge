import assert from 'node:assert/strict';
import { once } from 'node:events';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { chromium } from 'playwright-core';
import { studyServer } from '../server.js';

const server = studyServer();
const require = createRequire(import.meta.url);
async function checkAccessibility(page) {
  await page.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
  const issues = await page.evaluate(async () => {
    const report = await window.axe.run(document, {runOnly:{type:'tag', values:['wcag2a','wcag2aa','wcag21aa']}});
    return report.violations.map(issue => ({rule:issue.id, targets:issue.nodes.map(node => node.target)}));
  });
  assert.deepEqual(issues, [], 'Accessibility issues: ' + JSON.stringify(issues));
}
server.listen(0, '127.0.0.1');
await once(server, 'listening');
let browser;
try {
  const base = 'http://127.0.0.1:' + server.address().port;
  browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 850 } });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const field = id => page.locator('#' + id);
  await page.goto(base);
  await field('title').waitFor();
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
    assert.equal(await field('subject').innerText(), 'Microservices');
    await field('draft').fill('   ');
    assert.ok(await field('submit').isDisabled());
    await field('draft').fill('Câu trả lời thứ ' + i);
    if (i === 0) {
      await page.reload();
      assert.equal(await field('draft').inputValue(), 'Câu trả lời thứ 0');
      assert.equal(await field('track').inputValue(), 'micro');
    }
    await field('submit').click();
    await field('feedback').waitFor();
    assert.equal(await field('criteria').locator('li').count(), 3);
    if (i === 0) {
      await page.reload();
      await field('feedback').waitFor();
      assert.equal(await field('draft').getAttribute('readonly'), '');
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
  await fresh.locator('#restore').click();
  assert.match(await fresh.locator('#current-counts').innerText(), /Câu đã tự đánh giá\s+3/);
  await checkAccessibility(fresh);
  const secondTab = await fresh.context().newPage();
  await secondTab.goto(base + '/quiz.html');
  assert.equal(await secondTab.locator('#seen').innerText(), '3');
  await fresh.locator('#undo').click();
  assert.match(await fresh.locator('#current-counts').innerText(), /Câu đã tự đánh giá\s+0/);
  await fresh.context().close();

  for (const width of [320, 390, 768, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    for (const path of ['/', '/quiz.html', '/data.html']) {
      await page.goto(base + path);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Overflow at ' + width + ' on ' + path);
    }
  }
  assert.deepEqual(errors, []);
  console.log('Browser checks passed: lesson, quiz, drafts, review, export, accessibility and responsive layouts.');
} finally {
  await browser?.close();
  server.close();
}

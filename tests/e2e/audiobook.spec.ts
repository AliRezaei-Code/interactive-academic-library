import { test, expect, type Page } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { gotoHash, trackErrors, waitForAudioReady, setRange } from './helpers';

const LECTURE = 'least-action';
const BOOK = 'landau-mechanics';
const stamps = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'public/audio', BOOK, `${LECTURE}.json`), 'utf8')) as {
  duration: number;
  segments: { id: string; start: number; end: number; duration: number }[];
};

async function getAudioState(page: Page) {
  return page.evaluate(() => {
    const a = document.querySelector('audio') as HTMLAudioElement;
    return { paused: a.paused, currentTime: a.currentTime, duration: a.duration, rate: a.playbackRate, volume: a.volume, src: a.src };
  });
}

test.describe('audiobook & lecture mode', () => {
  test('audiobook library lists all 120 lectures and plays generated audio in the persistent player', async ({ page }) => {
    const errors = trackErrors(page);
    await gotoHash(page, '/audiobook');
    await expect(page.locator('.audio-hero h1')).toContainText('University lectures');
    await expect(page.locator('.lecture-card')).toHaveCount(120);
    await expect(page.getByText('Generated MP3').first()).toBeVisible();
    const playBtn = page.locator('.lecture-card').filter({ hasText: 'The Principle of Least Action' }).getByRole('button', { name: /Play The Principle of Least Action/ }).first();
    await playBtn.click();
    const player = page.locator('.player');
    await expect(player).toBeVisible();
    await waitForAudioReady(page);
    await page.waitForFunction(() => {
      const a = document.querySelector('audio');
      return Boolean(a && !a.paused && a.currentTime > 0.25 && a.duration > 100);
    }, undefined, { timeout: 10_000 });
    await expect(page.locator('.player-badge')).toContainText('Audio');
    await expect(page.locator('.player-meta .t')).toHaveText('The Principle of Least Action');
    await expect(page.locator('.player-meta .s')).not.toBeEmpty();
    // Pause via the player button
    await page.locator('.player').getByRole('button', { name: 'Pause', exact: true }).click();
    await page.waitForFunction(() => Boolean((document.querySelector('audio') as HTMLAudioElement)?.paused));
    expect(errors, errors.join('\n')).toEqual([]);
  });

  test('player transport, speed, volume, seek, skip, repeat, queue, sleep timer and bookmarks work', async ({ page }) => {
    const errors = trackErrors(page);
    await gotoHash(page, `/lecture/${BOOK}/${LECTURE}`);
    await waitForAudioReady(page);
    // Opening lecture page loads paused player
    await expect(page.locator('.player')).toBeVisible();
    let st = await getAudioState(page);
    expect(st.paused).toBe(true);
    expect(st.src).toContain(`/audio/${BOOK}/${LECTURE}.mp3`);
    // Play
    await page.locator('.player').getByRole('button', { name: 'Play', exact: true }).click();
    await page.waitForFunction(() => {
      const a = document.querySelector('audio') as HTMLAudioElement;
      return !a.paused && a.currentTime > 0.15;
    });
    // speed
    await page.locator('.player-select').selectOption('1.5');
    await page.waitForTimeout(100);
    expect((await getAudioState(page)).rate).toBe(1.5);
    // volume
    await setRange(page.locator('.player-volume input[type="range"]'), 0.4);
    await page.waitForTimeout(100);
    expect((await getAudioState(page)).volume).toBeCloseTo(0.4, 2);
    // skip forward 15 s
    const t0 = (await getAudioState(page)).currentTime;
    await page.getByRole('button', { name: 'Forward 15 seconds' }).click();
    await page.waitForTimeout(300);
    const t1 = (await getAudioState(page)).currentTime;
    expect(t1).toBeGreaterThan(t0 + 10);
    // skip backward 15 s
    await page.getByRole('button', { name: 'Back 15 seconds' }).click();
    await page.waitForTimeout(300);
    const t2 = (await getAudioState(page)).currentTime;
    expect(t2).toBeLessThan(t1 - 10);
    // seek via range
    await setRange(page.locator('.player input.seek'), 120);
    await page.waitForTimeout(250);
    const t3 = (await getAudioState(page)).currentTime;
    expect(t3).toBeGreaterThan(115);
    expect(t3).toBeLessThan(126);
    // repeat cycle changes title
    const repeatBtn = page.getByRole('button', { name: 'Cycle repeat mode' });
    await expect(repeatBtn).toHaveAttribute('title', /Repeat: off/);
    await repeatBtn.click();
    await expect(repeatBtn).toHaveAttribute('title', /Repeat: lecture/);
    await repeatBtn.click();
    await expect(repeatBtn).toHaveAttribute('title', /Repeat: segment/);
    await repeatBtn.click();
    await expect(repeatBtn).toHaveAttribute('title', /Repeat: off/);
    // pause before panels
    await page.locator('.player').getByRole('button', { name: 'Pause', exact: true }).click();
    // queue panel
    await page.getByRole('button', { name: 'Lecture queue' }).click();
    const queuePanel = page.getByRole('dialog', { name: 'Lecture queue' });
    await expect(queuePanel).toBeVisible();
    await expect(queuePanel.locator('.queue-item').first()).toBeVisible();
    await queuePanel.getByRole('button', { name: '+ Queue current' }).click();
    await expect(queuePanel.locator('.queue-item')).toHaveCount(1);
    await queuePanel.getByRole('button', { name: 'Close queue' }).click();
    // sleep timer panel
    await page.getByRole('button', { name: 'Sleep timer' }).click();
    const sleepPanel = page.getByRole('dialog', { name: 'Sleep timer' });
    await expect(sleepPanel).toBeVisible();
    await sleepPanel.getByRole('button', { name: '5 min', exact: true }).click();
    await expect(sleepPanel.getByText(/Playback pauses in/)).toBeVisible();
    await sleepPanel.getByRole('button', { name: 'Off' }).click();
    await expect(sleepPanel.getByText(/Fade out/)).toBeVisible();
    await sleepPanel.getByRole('button', { name: /Close sleep timer/ }).click();
    // bookmark current timestamp
    await page.getByRole('button', { name: 'Bookmark current timestamp' }).click();
    await gotoHash(page, '/bookmarks');
    await expect(page.getByText('Saved timestamps')).toBeVisible();
    await expect(page.locator('.lecture-card').filter({ hasText: 'The Principle of Least Action' }).first()).toContainText(/\d+:\d+/);
    expect(errors, errors.join('\n')).toEqual([]);
  });

  test('lecture page transcript, modes, contextual controls, synchronized visual pinning and audio-only view', async ({ page }) => {
    const errors = trackErrors(page);
    await gotoHash(page, `/lecture/${BOOK}/${LECTURE}`);
    await waitForAudioReady(page);
    await expect(page.locator('.transcript .segment')).toHaveCount(stamps.segments.length);
    // Clicking play-from-here on a later segment seeks the audio there and highlights it
    const target = stamps.segments[4];
    const seg = page.locator(`.transcript [data-seg-id="${target.id}"]`);
    await seg.scrollIntoViewIfNeeded();
    await seg.locator('button[title="Play from this segment"]').click();
    await page.waitForFunction((start) => {
      const a = document.querySelector('audio') as HTMLAudioElement;
      return a && Math.abs(a.currentTime - start) < 2.5;
    }, target.start);
    await expect(seg).toHaveClass(/active/);
    await page.locator('.player').getByRole('button', { name: 'Pause', exact: true }).click();

    // Listening modes filter queue
    await page.locator('.mode-pill').filter({ hasText: 'Active recall' }).click();
    await expect(page.locator('.mode-description')).toContainText('4 segments');
    expect(await page.locator('.transcript .segment.dimmed').count()).toBeGreaterThan(5);
    await page.locator('.mode-pill').filter({ hasText: 'Revision' }).click();
    await expect(page.locator('.mode-description')).toContainText('2 segments');
    await page.locator('.mode-pill').filter({ hasText: 'Intuition first' }).click();
    await expect(page.locator('.mode-description')).toContainText(/segments? in this mode/);
    await page.locator('.mode-pill').filter({ hasText: 'Complete lecture' }).click();
    expect(await page.locator('.transcript .segment.dimmed').count()).toBe(0);

    // Transcript search filters
    const search = page.getByLabel('Search transcript');
    await search.fill('Euler');
    await expect.poll(async () => page.locator('.transcript .segment').count()).toBeLessThan(stamps.segments.length);
    await expect(page.locator('.transcript')).toContainText('Euler');
    await search.fill('');
    await expect(page.locator('.transcript .segment')).toHaveCount(stamps.segments.length);

    // Contextual controls on the opening segment
    const opening = page.locator('.transcript [data-seg-id="s01-opening"]');
    await opening.scrollIntoViewIfNeeded();
    await opening.locator('.segment-control-btn').first().click();
    await expect(opening.locator('.segment-extra')).toBeVisible();
    expect((await opening.locator('.segment-extra').innerText()).length).toBeGreaterThan(20);
    await opening.locator('.segment-control-btn').first().click();
    await expect(opening.locator('.segment-extra')).toHaveCount(0);

    // Synchronized visual pane: activate a segment that links to a widget
    const openingSeg = page.locator('.transcript [data-seg-id="s01-opening"]');
    await openingSeg.scrollIntoViewIfNeeded();
    await openingSeg.locator('button[title="Play from this segment"]').click();
    await page.waitForFunction((start) => { const a = document.querySelector('audio') as HTMLAudioElement; return a && Math.abs(a.currentTime - start) < 2.5; }, stamps.segments[0].start);
    await page.locator('.player').getByRole('button', { name: 'Pause', exact: true }).click();
    const sideWidget = page.locator('.lecture-side [data-widget] .widget, .lecture-side .widget').first();
    await expect(sideWidget).toBeVisible();
    await expect(page.locator('.lecture-side').getByText('Auto-follow on')).toBeVisible();
    const range = sideWidget.locator('input[type="range"]').first();
    await range.click({ position: { x: 20, y: 8 } });
    await expect(page.locator('.lecture-side').getByRole('button', { name: /Resume sync/ })).toBeVisible();
    await page.locator('.lecture-side').getByRole('button', { name: /Resume sync/ }).click();
    await expect(page.locator('.lecture-side').getByText('Auto-follow on')).toBeVisible();

    // Download link serves a real MP3
    const dl = page.locator('.hero-actions a[download]');
    await expect(dl).toBeVisible();
    const href = await dl.getAttribute('href');
    expect(href).toContain(`/audio/${BOOK}/${LECTURE}.mp3`);
    const resp = await page.request.get(href as string);
    expect(resp.ok()).toBe(true);
    expect(resp.headers()['content-type']).toContain('audio/mpeg');
    expect((await resp.body()).length).toBeGreaterThan(1_000_000);

    // Audio-only view hides transcript and shows now-playing card; returns to both
    await page.getByRole('button', { name: 'Audio only' }).click();
    await expect(page.locator('.transcript')).toHaveCount(0);
    await expect(page.getByText(/Audio-only mode is designed to be understood/)).toBeVisible();
    await page.locator('.seg-control').getByRole('button', { name: 'Transcript + visuals' }).click();
    await expect(page.locator('.transcript')).toBeVisible();
    expect(errors, errors.join('\n')).toEqual([]);
  });

  test('closing the audiobook player stops playback, saves position, and can be reopened', async ({ page }) => {
    const errors = trackErrors(page);
    await gotoHash(page, `/lecture/${BOOK}/${LECTURE}`);
    await waitForAudioReady(page);
    await expect(page.locator('.player')).toBeVisible();
    await expect(page.locator('.app-main.has-player')).toHaveCount(1);
    await page.locator('.player').getByRole('button', { name: 'Play', exact: true }).click();
    await page.waitForFunction(() => {
      const a = document.querySelector('audio') as HTMLAudioElement;
      return a && !a.paused && a.currentTime > 0.15;
    });
    await setRange(page.locator('.player input.seek'), 60);
    await page.waitForTimeout(250);
    const beforeClose = await getAudioState(page);
    expect(beforeClose.currentTime).toBeGreaterThan(55);
    await page.locator('.player').getByRole('button', { name: 'Close audiobook player' }).click();
    await expect(page.locator('.player')).toHaveCount(0);
    await expect(page.locator('.app-main.has-player')).toHaveCount(0);
    await page.waitForFunction(() => Boolean((document.querySelector('audio') as HTMLAudioElement)?.paused));
    // Position is saved and the lecture can be resumed from the audiobook page.
    await gotoHash(page, '/audiobook');
    const card = page.locator('.book-card').filter({ hasText: 'The Principle of Least Action' }).first();
    await expect(card).toContainText(/Resume at 1:0/);
    await card.getByRole('button', { name: 'Resume' }).click();
    await expect(page.locator('.player')).toBeVisible();
    await waitForAudioReady(page);
    const reopened = await getAudioState(page);
    expect(reopened.paused).toBe(false);
    expect(reopened.currentTime).toBeGreaterThan(40);
    // Close is available and works at mobile width too.
    await page.setViewportSize({ width: 390, height: 844 });
    const closeBtn = page.locator('.player').getByRole('button', { name: 'Close audiobook player' });
    await expect(closeBtn).toBeVisible();
    await closeBtn.click();
    await expect(page.locator('.player')).toHaveCount(0);
    await page.waitForFunction(() => Boolean((document.querySelector('audio') as HTMLAudioElement)?.paused));
    expect(errors, errors.join('\n')).toEqual([]);
  });

  test('active recall pause appears at the end of a question segment and can be skipped', async ({ page }) => {
    const errors = trackErrors(page);
    await gotoHash(page, `/lecture/${BOOK}/${LECTURE}`);
    await waitForAudioReady(page);
    await page.locator('.mode-pill').filter({ hasText: 'Active recall' }).click();
    const q = stamps.segments.find((s) => s.id === 's10-recall-q1')!;
    // Seek near the end of the question segment while paused, then play
    await page.locator('.player').getByRole('button', { name: 'Play', exact: true }).click();
    await page.waitForFunction(() => {
      const a = document.querySelector('audio') as HTMLAudioElement;
      return a && !a.paused;
    });
    await page.evaluate((t) => { const a = document.querySelector('audio') as HTMLAudioElement; a.currentTime = t; }, q.end - 0.6);
    // Recall pause appears (chip in player) and audio pauses
    await expect(page.locator('.player-badge.synth, .segment-pause').filter({ hasText: /Think|recall pause/i }).first()).toBeVisible({ timeout: 8000 });
    await page.waitForFunction(() => {
      const a = document.querySelector('audio') as HTMLAudioElement;
      return a && a.paused;
    });
    // Skip pause via player play button (togglePlay skips recall pause)
    await page.locator('.player .player-btn.play').click();
    await page.waitForFunction(() => {
      const a = document.querySelector('audio') as HTMLAudioElement;
      return a && !a.paused && a.currentTime >= 0;
    });
    await page.locator('.player').getByRole('button', { name: 'Pause', exact: true }).click();
    // Reset to complete mode for cleanliness
    await page.locator('.mode-pill').filter({ hasText: 'Complete lecture' }).click();
    expect(errors, errors.join('\n')).toEqual([]);
  });
});

#!/usr/bin/env node
/**
 * Capture documentation screenshots from the built site.
 * Requires a running preview server (default http://127.0.0.1:4173).
 * Usage: node scripts/capture_screenshots.mjs
 */
import { chromium } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

const BASE = process.env.BASE_URL || 'http://127.0.0.1:4173';
const OUT = path.resolve('docs/screenshots');
fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome',
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--enable-unsafe-swiftshader'],
});

async function newPage(viewport = { width: 1440, height: 950 }) {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  return { ctx, page };
}

async function goto(page, route, wait = 900) {
  await page.goto(`${BASE}/#${route}`, { waitUntil: 'domcontentloaded' });
  await page.waitForLoadState('networkidle').catch(() => undefined);
  await page.waitForTimeout(wait);
}

// 1. Home (light)
{
  const { ctx, page } = await newPage();
  await page.addInitScript(() => { try { localStorage.setItem('theoria-library-v1', JSON.stringify({ state: { theme: 'light', readingMode: 'complete', sidebarLeftOpen: true, sidebarRightOpen: true, progress: {}, lastRead: null, bookmarks: [], notes: {}, exercises: {} }, version: 0 })); } catch {} });
  await goto(page, '/', 900);
  await page.screenshot({ path: path.join(OUT, '01-home.png') });
  await ctx.close();
}

// 2. Book overview
{
  const { ctx, page } = await newPage();
  await goto(page, '/book/landau-mechanics', 700);
  await page.screenshot({ path: path.join(OUT, '02-book-overview.png') });
  await ctx.close();
}

// 3. Reader top (least action)
{
  const { ctx, page } = await newPage();
  await page.addInitScript(() => { try { localStorage.setItem('theoria-library-v1', JSON.stringify({ state: { theme: 'light', readingMode: 'complete', sidebarLeftOpen: true, sidebarRightOpen: true, progress: {}, lastRead: null, bookmarks: [], notes: {}, exercises: {} }, version: 0 })); } catch {} });
  await goto(page, '/read/landau-mechanics/least-action', 1000);
  await page.screenshot({ path: path.join(OUT, '03-reader-top.png') });
  // 4. Reader with widget
  await page.locator('.widget').first().scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(OUT, '04-reader-widget.png') });
  // 5. Derivation player
  await page.locator('.derivation-block').first().scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(OUT, '05-derivation.png') });
  // 6. Exercises
  await page.locator('.exercise-card').first().scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(OUT, '06-exercises.png') });
  await ctx.close();
}

// 7. Reader dark theme
{
  const { ctx, page } = await newPage();
  await page.addInitScript(() => { try { localStorage.setItem('theoria-library-v1', JSON.stringify({ state: { theme: 'dark', readingMode: 'complete', sidebarLeftOpen: true, sidebarRightOpen: true, progress: {}, lastRead: null, bookmarks: [], notes: {}, exercises: {} }, version: 0 })); } catch {} });
  await goto(page, '/read/nielsen-chuang/quantum-circuits', 1200);
  await page.locator('[data-widget="QuantumCircuitLab"]').scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(OUT, '07-reader-dark-quantum-lab.png') });
  await ctx.close();
}

// 8. Audiobook library
{
  const { ctx, page } = await newPage();
  await goto(page, '/audiobook', 900);
  await page.screenshot({ path: path.join(OUT, '08-audiobooks.png') });
  await ctx.close();
}

// 9. Lecture page with player + transcript + synchronized visual
{
  const { ctx, page } = await newPage();
  await goto(page, '/lecture/landau-mechanics/least-action', 1200);
  await page.waitForFunction(() => {
    const a = document.querySelector('audio');
    return Boolean(a && a.src && a.readyState >= 1);
  }, undefined, { timeout: 8000 }).catch(() => undefined);
  await page.screenshot({ path: path.join(OUT, '09-lecture-page.png') });
  await ctx.close();
}

// 10. Concept graph
{
  const { ctx, page } = await newPage();
  await goto(page, '/graph?concept=least-action', 1200);
  await page.screenshot({ path: path.join(OUT, '10-concept-graph.png') });
  await ctx.close();
}

// 11. Lab (matrix)
{
  const { ctx, page } = await newPage();
  await goto(page, '/lab?w=matrix', 900);
  await page.screenshot({ path: path.join(OUT, '11-lab-matrix.png') });
  await ctx.close();
}

// 12. Mobile reader
{
  const { ctx, page } = await newPage({ width: 390, height: 844 });
  await goto(page, '/read/landau-mechanics/least-action', 1000);
  await page.screenshot({ path: path.join(OUT, '12-mobile-reader.png') });
  await ctx.close();
}

// 13. Mobile home
{
  const { ctx, page } = await newPage({ width: 390, height: 844 });
  await goto(page, '/', 900);
  await page.screenshot({ path: path.join(OUT, '13-mobile-home.png') });
  await ctx.close();
}

await browser.close();
console.log(`Screenshots written to ${OUT}`);

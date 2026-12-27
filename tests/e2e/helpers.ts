import { expect, type Locator, type Page } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

export interface LibraryModule {
  id: string;
  bookId: string;
  title: string;
  narration?: unknown;
  status: string;
}
export interface LibraryData {
  books: { id: string; title: string; shortTitle: string; status: string; implementedModules: string[] }[];
  modules: LibraryModule[];
}

export function readLibrary(): LibraryData {
  return JSON.parse(fs.readFileSync(path.join(process.cwd(), 'src/content/generated/library.json'), 'utf8'));
}

/** Collect console errors and uncaught page errors for the lifetime of a page. */
export function trackErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      const text = msg.text();
      // Ignore favicon or intentionally unconfigured optional tutor API failures.
      if (/favicon\.ico/.test(text)) return;
      errors.push(`console: ${text}`);
    }
  });
  page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
  return errors;
}

export async function gotoHash(page: Page, route: string) {
  await page.goto(`/#${route}`, { waitUntil: 'domcontentloaded' });
  await page.waitForLoadState('networkidle').catch(() => undefined);
  await page.waitForTimeout(350);
}

/** Set a range slider in a way React's synthetic onChange sees. */
export async function setRange(locator: Locator, value: number | string) {
  await locator.evaluate((el, v) => {
    const input = el as HTMLInputElement;
    const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value')?.set;
    setter?.call(input, String(v));
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  }, value);
}

export async function sliderByLabel(container: Locator | Page, label: string | RegExp): Promise<Locator> {
  const lab = container.getByLabel(label).first();
  return lab;
}

export async function expectNoKaTeXErrors(page: Page) {
  const count = await page.locator('.katex-error').count();
  expect(count, 'KaTeX render errors').toBe(0);
}

export async function statValue(container: Locator, label: string | RegExp): Promise<string> {
  const stat = container.locator('.stat').filter({ has: container.page().locator('.k', { hasText: label }) }).first();
  return (await stat.locator('.v').innerText()).trim();
}

export async function waitForAudioReady(page: Page, timeout = 8000) {
  await page.waitForFunction(() => {
    const audio = document.querySelector('audio');
    return Boolean(audio && audio.src && audio.readyState >= 1);
  }, undefined, { timeout });
}

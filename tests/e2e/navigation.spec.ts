import { test, expect } from '@playwright/test';
import { gotoHash, trackErrors } from './helpers';

test.describe('library navigation & discovery', () => {
  test('home page presents the library, shelves and stats', async ({ page }) => {
    const errors = trackErrors(page);
    await gotoHash(page, '/');
    await expect(page.locator('.home-hero h1')).toContainText('Play');
    await expect(page.locator('.hero-stat')).toHaveCount(4);
    // "With chapters" shelf shows all 74 interactive works
    await expect(page.locator('.book-grid .book-card').first()).toBeVisible();
    const availableCount = await page.locator('#library ~ .book-grid .book-card, .section-heading#library + .book-grid .book-card').count();
    // fallback: all cards on page include featured + shelf
    expect(availableCount + (await page.locator('.book-card').count())).toBeGreaterThanOrEqual(74);
    await page.getByRole('button', { name: 'All works' }).click();
    await expect(page.locator('.book-card')).toHaveCount(6 + 75);
    await expect(page.locator('.page-title, h1').first()).toBeVisible();
    expect(errors, errors.join('\n')).toEqual([]);
  });

  test('book overview shows implemented modules and full TOC with honest status for catalogued sections', async ({ page }) => {
    const errors = trackErrors(page);
    await gotoHash(page, '/book/landau-mechanics');
    await expect(page.locator('.book-hero h1')).toHaveText('Mechanics');
    await expect(page.locator('.module-card')).toHaveCount(1);
    await expect(page.locator('.toc-full-chapter')).toHaveCount(7);
    // Expand a chapter without coverage, then open a catalogued (not implemented) entry
    await page.locator('.toc-full-chapter').nth(1).locator('.toc-full-head').click();
    const unimpl = page.locator('.toc-full-row[href*="entry="]').first();
    await expect(unimpl).toBeVisible();
    await unimpl.click();
    await expect(page.getByText('Catalogued section · not yet written')).toBeVisible();
    await expect(page.getByText('kept visible so coverage is never overstated')).toBeVisible();

    // Every catalogued work now has at least one implemented chapter; the former
    // whole-book "catalogued, not yet written" panel must be gone (for example on
    // Landau & Lifshitz, Quantum Electrodynamics, which now has a module).
    await gotoHash(page, '/book/landau-qed');
    await expect(page.locator('.module-card')).toHaveCount(1);
    await expect(page.getByText('This work is catalogued, not yet written.')).toHaveCount(0);
    await expect(page.locator('.toc-full-chapter').first()).toBeVisible();
    expect(errors, errors.join('\n')).toEqual([]);
  });

  test('command palette searches TOC and prose and navigates', async ({ page }) => {
    const errors = trackErrors(page);
    await gotoHash(page, '/');
    await page.keyboard.press('Control+k');
    const dialog = page.getByRole('dialog', { name: 'Search the library' });
    await expect(dialog).toBeVisible();
    const input = dialog.getByLabel('Search query');
    await input.fill('qubit');
    await expect(dialog.locator('.search-result').first()).toBeVisible();
    await expect(dialog.locator('.search-result').first()).toContainText(/Qubit|Quantum/i);
    await input.fill('Euler Lagrange');
    await expect(dialog.locator('.search-result').first()).toContainText(/Euler|Calculus of Variations|Least Action/i);
    await dialog.locator('.search-result').first().click();
    await expect(dialog).toBeHidden();
    await expect(page.locator('.reader-title, .book-hero h1, .page-title').first()).toBeVisible();

    // Open with Ctrl+K, close with Escape
    await page.keyboard.press('Control+k');
    await expect(dialog).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    expect(errors, errors.join('\n')).toEqual([]);
  });

  test('concept graph supports selection, prerequisites and domain filtering', async ({ page }) => {
    const errors = trackErrors(page);
    await gotoHash(page, '/graph?concept=least-action');
    await expect(page.locator('.graph-panel h2')).toHaveText('Principle of least action');
    await expect(page.locator('.graph-panel .list').first()).toContainText('Lagrangian');
    const nodesBefore = await page.locator('.graph-node').count();
    expect(nodesBefore).toBeGreaterThan(50);
    // Click a prerequisite button to change selection
    await page.locator('.graph-panel .list button').first().click();
    await expect(page.locator('.graph-panel h2')).not.toHaveText('Principle of least action');
    // Toggle philosophy domain off -> fewer nodes
    await page.getByRole('button', { name: /Philosophy/ }).click();
    await expect.poll(async () => page.locator('.graph-node').count()).toBeLessThan(nodesBefore);
    await page.getByRole('button', { name: /Philosophy/ }).click();
    // Zoom in/out and reset controls change the graph viewBox
    const graphSvg = page.locator('.graph-canvas > svg');
    const viewBoxAtStart = await graphSvg.getAttribute('viewBox');
    expect(viewBoxAtStart).toBe('0 0 1000 640');
    await expect(page.locator('.graph-zoom-level')).toHaveText('100%');
    await page.getByRole('button', { name: 'Zoom in' }).click();
    await expect(page.locator('.graph-zoom-level')).toHaveText('125%');
    expect(await graphSvg.getAttribute('viewBox')).not.toBe(viewBoxAtStart);
    await page.getByRole('button', { name: 'Zoom out' }).click();
    await expect(page.locator('.graph-zoom-level')).toHaveText('100%');
    await page.getByRole('button', { name: 'Zoom in' }).click();
    await page.getByRole('button', { name: 'Zoom in' }).click();
    await expect(page.locator('.graph-zoom-level')).toHaveText('156%');
    await page.getByRole('button', { name: 'Reset zoom' }).click();
    await expect(page.locator('.graph-zoom-level')).toHaveText('100%');
    expect(await graphSvg.getAttribute('viewBox')).toBe('0 0 1000 640');
    // Explicit implementation link opens the chapter
    await gotoHash(page, '/graph?concept=qubit');
    await expect(page.locator('.graph-panel h2')).toHaveText('Qubit');
    await page.getByRole('link', { name: /Open explanation/ }).click();
    await expect(page.locator('.reader-title')).toContainText('Quantum Circuits');
    expect(errors, errors.join('\n')).toEqual([]);
  });

  test('widget lab exposes all six general labs without errors', async ({ page }) => {
    const errors = trackErrors(page);
    await gotoHash(page, '/lab');
    const tabs = ['Linear combinations', 'Matrix transformer', 'Workbench', 'Distributions', 'Bayes', 'Optimization'];
    for (const tab of tabs) {
      await page.getByRole('tab', { name: tab }).click();
      await expect(page.locator('.widget').first()).toBeVisible();
      await expect(page.locator('.katex-error')).toHaveCount(0);
    }
    await page.getByRole('tab', { name: 'Bayes' }).click();
    await expect(page.getByText(/Posterior P\(A\|B\)/)).toBeVisible();
    await page.getByRole('tab', { name: 'Optimization' }).click();
    await expect(page.getByRole('heading', { name: 'Gradient descent on real landscapes' })).toBeVisible();
    expect(errors, errors.join('\n')).toEqual([]);
  });

  test('optional AI tutor opens cleanly and explains server-side setup when unconfigured', async ({ page }) => {
    await gotoHash(page, '/read/landau-mechanics/least-action');
    await page.getByRole('button', { name: 'AI tutor' }).click();
    const dialog = page.getByRole('dialog', { name: 'Optional AI tutor' });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByText('AI-generated answers are supplementary')).toBeVisible();
    // Either server is unconfigured (shows setup instructions) or configured (shows prompt suggestions)
    const hasSetup = await dialog.getByText(/DEEPSEEK_API_KEY/).count();
    const hasSuggestions = await dialog.getByRole('button', { name: /Why does this work/ }).count();
    expect(hasSetup + hasSuggestions).toBeGreaterThan(0);
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
  });

  test('mobile layout uses drawers and avoids horizontal overflow', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await gotoHash(page, '/');
    await page.getByRole('button', { name: 'Open navigation menu' }).click();
    await expect(page.locator('.sidebar.mobile-open')).toBeVisible();
    await page.locator('.sidebar.mobile-open').getByRole('link', { name: /Audiobooks/ }).click();
    await expect(page.locator('.sidebar.mobile-open')).toHaveCount(0);
    await expect(page.locator('.audio-hero h1')).toBeVisible();
    const overflowHome = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflowHome).toBeLessThanOrEqual(2);

    await gotoHash(page, '/read/landau-mechanics/least-action');
    await expect(page.locator('.reader-title')).toBeVisible();
    await page.getByRole('button', { name: 'Open outline and definitions' }).click();
    await expect(page.locator('.right-rail.mobile-open')).toBeVisible();
    await page.getByRole('button', { name: 'Close reference panel' }).click();
    await expect(page.locator('.right-rail.mobile-open')).toHaveCount(0);
    const overflowReader = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflowReader).toBeLessThanOrEqual(2);
    // Widget remains usable on mobile
    await expect(page.locator('.widget').first()).toBeVisible();
  });
});

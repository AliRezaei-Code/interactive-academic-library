import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const tokensCss = fs.readFileSync(path.join(process.cwd(), 'src/styles/tokens.css'), 'utf8');
const [lightBlock, darkBlock] = tokensCss.split(":root[data-theme='dark']");

function parseTokens(block: string): Record<string, string> {
  const tokens: Record<string, string> = {};
  for (const match of block.matchAll(/--([\w-]+):\s*([^;]+);/g)) {
    const value = match[2].trim();
    if (/^#[0-9a-fA-F]{6}$/.test(value)) tokens[match[1]] = value;
  }
  return tokens;
}

function channel(value: number): number {
  return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
}

function luminance(hex: string): number {
  const value = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4].map((i) => channel(parseInt(value.slice(i, i + 2), 16) / 255));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

describe('theme contrast', () => {
  it('meets WCAG AA text contrast in both light and dark themes', () => {
    const light = parseTokens(lightBlock);
    const dark = parseTokens(darkBlock);

    for (const [name, tokens] of [['light', light], ['dark', dark]] as const) {
      const backgrounds = ['bg', 'bg-elevated', 'surface', 'surface-2'];
      const textTokens = ['ink', 'ink-2', 'muted', 'faint', 'accent', 'accent-ink', 'green', 'amber', 'red'];
      for (const token of textTokens) {
        expect(tokens[token], `${name} missing --${token}`).toBeTruthy();
        for (const bg of backgrounds) {
          expect(tokens[bg], `${name} missing --${bg}`).toBeTruthy();
          const ratio = contrast(tokens[token], tokens[bg]);
          expect(ratio, `${name}: --${token} on --${bg} = ${ratio.toFixed(2)}`).toBeGreaterThanOrEqual(4.5);
        }
      }

      const vizTokens = ['viz-blue', 'viz-red', 'viz-green', 'viz-amber', 'viz-purple', 'viz-cyan', 'viz-ink', 'viz-muted'];
      for (const token of vizTokens) {
        const ratio = contrast(tokens[token], tokens['viz-surface']);
        expect(ratio, `${name}: --${token} on --viz-surface = ${ratio.toFixed(2)}`).toBeGreaterThanOrEqual(4.5);
      }

      for (const [fg, bg] of [
        ['on-accent', 'accent'],
        ['on-green', 'green'],
        ['on-red', 'red'],
        ['on-amber', 'amber'],
      ]) {
        const ratio = contrast(tokens[fg], tokens[bg]);
        expect(ratio, `${name}: --${fg} on --${bg} = ${ratio.toFixed(2)}`).toBeGreaterThanOrEqual(4.5);
      }

      const boundary = contrast(tokens['line-strong'], tokens.surface);
      expect(boundary, `${name}: --line-strong on --surface = ${boundary.toFixed(2)}`).toBeGreaterThanOrEqual(3);
      const focus = contrast(tokens.focus, tokens.bg);
      expect(focus, `${name}: --focus on --bg = ${focus.toFixed(2)}`).toBeGreaterThanOrEqual(3);
    }
  });
});

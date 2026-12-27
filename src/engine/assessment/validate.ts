export interface NumericCheckResult {
  ok: boolean;
  parsed?: number;
  error?: string;
}

export interface MatrixCheckResult {
  ok: boolean;
  parsed?: number[][];
  error?: string;
}

/** Parse a single numeric expression (decimals, fractions, scientific notation). */
export function parseNumber(input: string): number {
  const s = input.trim().replace(/−/g, '-').replace(/\s+/g, '');
  if (!s) throw new Error('Enter a number');
  const frac = /^(-?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/.exec(s);
  if (frac) {
    const den = Number(frac[2]);
    if (den === 0) throw new Error('Division by zero');
    return Number(frac[1]) / den;
  }
  if (!/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(s)) throw new Error(`"${input.trim()}" is not a valid number`);
  const v = Number(s);
  if (!Number.isFinite(v)) throw new Error('Number is not finite');
  return v;
}

export function checkNumeric(
  input: string,
  answer: number,
  options: { tolerance?: number; relative?: boolean } = {},
): NumericCheckResult {
  const tolerance = options.tolerance ?? 1e-3;
  try {
    const parsed = parseNumber(input);
    const scale = options.relative ? Math.abs(answer) : 1;
    const tol = Math.max(tolerance * scale, 1e-12);
    const ok = Math.abs(parsed - answer) <= tol;
    return { ok, parsed, error: ok ? undefined : `Not within tolerance (expected within ±${tol.toPrecision(3)} of the target)` };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : 'Invalid input' };
  }
}

/** Parse matrices such as "1 2; 3 4", "[[1,2],[3,4]]" or newline-separated rows. */
export function parseMatrixInput(text: string): number[][] {
  let s = text.trim();
  if (!s) throw new Error('Enter matrix entries');
  // Accept JSON-style [[...],[...]].
  if (s.startsWith('[')) {
    let parsed: unknown;
    try {
      parsed = JSON.parse(s);
    } catch {
      throw new Error('Could not parse matrix. Use rows like "1 2; 3 4".');
    }
    if (!Array.isArray(parsed) || parsed.length === 0 || !parsed.every((r) => Array.isArray(r) && r.every((x) => typeof x === 'number' && Number.isFinite(x)))) {
      throw new Error('Matrix must be a non-empty array of numeric rows');
    }
    const widths = new Set(parsed.map((r) => r.length));
    if (widths.size !== 1 || parsed[0].length === 0) throw new Error('All rows must have the same length');
    return parsed as number[][];
  }
  // Accept both newline and semicolon row separators.
  const normalized = s.replace(/;/g, '\n');
  const rows = normalized.split('\n').map((r) => r.trim()).filter(Boolean);
  if (rows.length === 0) throw new Error('Enter matrix entries');
  const parsedRows = rows.map((row, i) => {
    const cells = row.split(/[\s,]+/).filter(Boolean);
    if (cells.length === 0) throw new Error(`Row ${i + 1} is empty`);
    return cells.map((cell) => {
      try {
        return parseNumber(cell);
      } catch {
        throw new Error(`Row ${i + 1}: "${cell}" is not a valid number`);
      }
    });
  });
  const width = parsedRows[0].length;
  parsedRows.forEach((r, i) => {
    if (r.length !== width) throw new Error(`Row ${i + 1} has ${r.length} entries, expected ${width}`);
  });
  return parsedRows;
}

export function matricesClose(a: number[][], b: number[][], tolerance = 1e-3): boolean {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i += 1) {
    if (a[i].length !== b[i].length) return false;
    for (let j = 0; j < a[i].length; j += 1) if (Math.abs(a[i][j] - b[i][j]) > tolerance) return false;
  }
  return true;
}

export function checkMatrix(input: string, expected: number[][], tolerance = 1e-3): MatrixCheckResult {
  try {
    const parsed = parseMatrixInput(input);
    if (parsed.length !== expected.length || parsed[0].length !== expected[0].length) {
      return { ok: false, parsed, error: `Expected a ${expected.length}×${expected[0].length} matrix, got ${parsed.length}×${parsed[0].length}` };
    }
    return matricesClose(parsed, expected, tolerance)
      ? { ok: true, parsed }
      : { ok: false, parsed, error: 'Entries do not match within tolerance' };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : 'Invalid matrix input' };
  }
}

/** Rank multiple-choice correctness with partial-credit diagnostics. */
export function checkChoice(selected: number | null, correct: number): { ok: boolean; error?: string } {
  if (selected === null) return { ok: false, error: 'Select an answer first' };
  return selected === correct ? { ok: true } : { ok: false, error: 'That choice is not correct' };
}

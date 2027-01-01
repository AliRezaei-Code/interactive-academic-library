import { test, expect, type Page } from '@playwright/test';
import { gotoHash, trackErrors, setRange, statValue } from './helpers';

async function widget(page: Page, name?: string) {
  if (name) return page.locator(`.prose [data-widget="${name}"]`).first();
  return page.locator('.prose .widget').first();
}

test.describe('interactive mathematical widgets', () => {
  test('ActionExplorer: deforming the path raises the action from its minimum', async ({ page }) => {
    const errors = trackErrors(page);
    await gotoHash(page, '/read/landau-mechanics/least-action');
    const w = await widget(page, 'ActionExplorer');
    await w.scrollIntoViewIfNeeded();
    const eps = w.getByLabel(/Trial distortion/);
    await setRange(eps, 0);
    await page.waitForTimeout(100);
    expect(await statValue(w, /Excess/)).toMatch(/^0\.0000/);
    await setRange(eps, 1.2);
    await page.waitForTimeout(100);
    const excess = parseFloat(await statValue(w, /Excess/));
    expect(excess).toBeGreaterThan(0.5);
    // Exact formula: ½ m (½ π² ε²) with m=1, ε=1.2 → 0.25*π²*1.44 ≈ 3.55
    expect(excess).toBeCloseTo(3.55, 1);
    await expect(w.locator('svg').first()).toBeVisible();
    expect(errors, errors.join('\n')).toEqual([]);
  });

  test('EnergyLab: pendulum energy bars and damping response are live', async ({ page }) => {
    const errors = trackErrors(page);
    await gotoHash(page, '/read/feynman-lectures-vol1/conservation-of-energy');
    const w = await widget(page, 'EnergyLab');
    await w.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    // Play/pause toggle
    const pause = w.getByRole('button', { name: 'Pause' });
    await pause.click();
    await expect(w.getByRole('button', { name: 'Play' })).toBeVisible();
    await w.getByRole('button', { name: 'Play' }).click();
    await expect(w.getByRole('button', { name: 'Pause' })).toBeVisible();
    // Kinetic and potential energy are non-zero at different times and total stays near E0
    const total1 = parseFloat(await w.locator('.energy-bar.tot .val').innerText());
    expect(total1).toBeGreaterThan(0.5);
    const ke1 = await w.locator('.energy-bar.ke .val').innerText();
    expect(ke1).toMatch(/J/);
    // Damping produces dissipated energy
    await setRange(w.getByLabel(/Damping b/), 0.4);
    await page.waitForTimeout(1200);
    const lost = parseFloat(await w.locator('.energy-bar.loss .val').innerText());
    expect(lost).toBeGreaterThan(0);
    expect(errors, errors.join('\n')).toEqual([]);
  });

  test('LorentzExplorer: boosts change coordinates while s² stays invariant', async ({ page }) => {
    const errors = trackErrors(page);
    await gotoHash(page, '/read/landau-fields/spacetime-interval');
    const w = await widget(page, 'LorentzExplorer');
    await w.scrollIntoViewIfNeeded();
    const s2Before = await statValue(w, /Interval s²/);
    await setRange(w.getByLabel(/Boost speed/), 0.8);
    await page.waitForTimeout(120);
    const gamma = parseFloat(await statValue(w, /Lorentz factor/));
    expect(gamma).toBeCloseTo(1 / Math.sqrt(1 - 0.64), 2);
    const s2After = await statValue(w, /Interval s²/);
    expect(s2After).toBe(s2Before);
    const check = await statValue(w, /s′² check/);
    expect(parseFloat(check)).toBeCloseTo(parseFloat(s2After), 2);
    await setRange(w.getByLabel(/Event B: position x/), 3.5);
    await setRange(w.getByLabel(/Event B: time coordinate ct/), 0.5);
    await page.waitForTimeout(120);
    await expect(w.locator('.stat').filter({ hasText: 'Separation type' })).toContainText(/spacelike/i);
    expect(errors, errors.join('\n')).toEqual([]);
  });

  test('VectorFieldExplorer: numerical divergence and curl match exact values', async ({ page }) => {
    const errors = trackErrors(page);
    await gotoHash(page, '/read/feynman-lectures-vol2/vector-fields');
    const w = await widget(page, 'VectorFieldExplorer');
    await w.scrollIntoViewIfNeeded();
    // radial source: div=2, curl=0; probe near origin so box stays in smooth region
    await w.getByRole('button', { name: 'Source (radial)' }).click();
    await setRange(w.getByLabel(/Probe x/), 0.5);
    await setRange(w.getByLabel(/Probe y/), 0.5);
    await setRange(w.getByLabel(/Test-box half-width/), 0.15);
    await page.waitForTimeout(120);
    const divText = await statValue(w, /div F exact/);
    expect(divText).toMatch(/^2\.00/);
    const flux = parseFloat(await statValue(w, /Flux ÷ area/));
    expect(flux).toBeCloseTo(2, 0);
    // vortex has curl 2 and div 0
    await w.getByRole('button', { name: 'Rotation (vortex)' }).click();
    await setRange(w.getByLabel(/Test-box half-width/), 0.15);
    await page.waitForTimeout(120);
    expect(await statValue(w, /div F exact/)).toMatch(/^0\.00/);
    expect(await statValue(w, /curl F exact/)).toMatch(/^2\.00/);
    expect(errors, errors.join('\n')).toEqual([]);
  });

  test('DoubleSlitExplorer: modes, detection counts and which-path visibility', async ({ page }) => {
    const errors = trackErrors(page);
    await gotoHash(page, '/read/feynman-lectures-vol3/quantum-behavior');
    const w = await widget(page, 'DoubleSlitExplorer');
    await w.scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    const initial = parseInt(await statValue(w, /Detections recorded/), 10);
    expect(initial).toBeGreaterThan(0);
    await w.getByRole('button', { name: 'Detect 220 electrons' }).click();
    await expect.poll(async () => parseInt(await statValue(w, /Detections recorded/), 10)).toBeGreaterThanOrEqual(initial + 200);
    // Perfect which-path info kills visibility
    await setRange(w.getByLabel(/Which-path distinguishability/), 1);
    await page.waitForTimeout(120);
    expect(await statValue(w, /Visibility V/)).toBe('0.00');
    await setRange(w.getByLabel(/Which-path distinguishability/), 0);
    await page.waitForTimeout(120);
    expect(await statValue(w, /Visibility V/)).toBe('1.00');
    // Bullets mode
    await w.getByRole('button', { name: 'Bullets', exact: true }).click();
    await expect(w.getByRole('button', { name: /Fire 120 bullets/ })).toBeVisible();
    await w.getByRole('button', { name: 'Waves', exact: true }).click();
    await expect(w.getByText(/A classical wave deposits energy continuously/)).toBeVisible();
    expect(errors, errors.join('\n')).toEqual([]);
  });

  test('LandauerExplorer & ReversibleGateLab: erasure cost and bijection diagnostics', async ({ page }) => {
    const errors = trackErrors(page);
    await gotoHash(page, '/read/feynman-computation/reversible-computation');
    const w = await widget(page, 'LandauerExplorer');
    await w.scrollIntoViewIfNeeded();
    // 1 bit at 300 K should be ~2.87e-21 J
    await setRange(w.getByLabel(/Environment temperature/), 300);
    await setRange(w.getByLabel(/Bits to erase/), 0);
    await page.waitForTimeout(100);
    const heat = await statValue(w, /Cost of erasing one bit/);
    expect(heat).toMatch(/2\.87/);
    // Increase bits on log scale (10^3 bits)
    await setRange(w.getByLabel(/Bits to erase/), 3);
    await page.waitForTimeout(100);
    expect(await statValue(w, /Total heat released/)).toMatch(/2\.87/);
    await w.getByRole('button', { name: /Erase 1,000 bits/ }).click();
    await expect(w.getByRole('button', { name: /Restore unknown bits/ })).toBeVisible();
    // Gate truth-table switches to RESET (irreversible)
    await w.getByRole('button', { name: 'RESET', exact: true }).click();
    await expect(w.getByText('Both inputs map to 0', { exact: false })).toBeVisible();

    const gate = await widget(page, 'ReversibleGateLab');
    await gate.scrollIntoViewIfNeeded();
    await gate.getByRole('button', { name: 'Toffoli', exact: true }).click();
    await gate.getByLabel('Toggle input a').click();
    await gate.getByLabel('Toggle input b').click();
    await gate.getByLabel('Toggle input c').click();
    // a=0,b=1,c=0 -> Toffoli leaves target 0
    expect(await statValue(gate, /Current input/)).toBe('0 1 0');
    expect(await statValue(gate, /Current output/)).toBe('0 1 0');
    await gate.getByLabel('Toggle input a').click(); // now 1 1 0 -> 1 1 1
    expect(await statValue(gate, /Current output/)).toBe('1 1 1');
    expect(await statValue(gate, /Gate is bijective/)).toMatch(/Yes/);
    expect(errors, errors.join('\n')).toEqual([]);
  });

  test('EquivalencePrincipleLab: redshift scales with height and gravity', async ({ page }) => {
    const errors = trackErrors(page);
    await gotoHash(page, '/read/feynman-gravitation/equivalence-principle');
    const w = await widget(page, 'EquivalencePrincipleLab');
    await w.scrollIntoViewIfNeeded();
    await setRange(w.getByLabel(/Height between clocks/), 22.5);
    await setRange(w.getByLabel(/Surface gravity/), 9.81);
    await page.waitForTimeout(120);
    expect(await statValue(w, /Fractional redshift/)).toMatch(/2\.45/);
    await setRange(w.getByLabel(/Height between clocks/), 1000);
    await page.waitForTimeout(120);
    const z = parseFloat((await statValue(w, /Fractional redshift/)).replace('×10^', 'e'));
    expect(z).toBeGreaterThan(1e-13);
    await w.getByRole('button', { name: 'Planet · gravity g' }).click();
    await expect(w.getByText(/In the planet scene/)).toBeVisible();
    // Interactive equation also computes real values
    const ieq = page.locator('.prose .ieq').first();
    await ieq.scrollIntoViewIfNeeded();
    await expect(ieq.locator('.stat-grid')).toContainText('Fractional redshift');
    expect(errors, errors.join('\n')).toEqual([]);
  });

  test('WavefunctionExplorer: Gaussian saturates uncertainty; square well has nodes', async ({ page }) => {
    const errors = trackErrors(page);
    await gotoHash(page, '/read/griffiths-qm/wave-function');
    const w = await widget(page, 'WavefunctionExplorer');
    await w.scrollIntoViewIfNeeded();
    await page.waitForTimeout(150);
    expect(await statValue(w, /Δx · Δp/)).toBe('0.500');
    const prob = await statValue(w, /Probability in shaded/);
    expect(prob).toMatch(/%/);
    await w.getByRole('button', { name: 'Infinite square well' }).click();
    await page.waitForTimeout(120);
    expect(await statValue(w, /Nodes inside the well/)).toBe('0');
    const energy1 = parseFloat(await statValue(w, /Energy E_n/));
    await setRange(w.getByLabel(/Quantum number n/), 2);
    await page.waitForTimeout(120);
    expect(await statValue(w, /Nodes inside the well/)).toBe('1');
    const energy2 = parseFloat(await statValue(w, /Energy E_n/));
    expect(energy2).toBeCloseTo(4 * energy1, 2);
    const product = parseFloat(await statValue(w, /Δx · Δp/));
    expect(product).toBeGreaterThan(0.5);
    expect(errors, errors.join('\n')).toEqual([]);
  });

  test('BlochSphere3D and QuantumCircuitLab: gates rotate states and Bell circuits entangle', async ({ page }) => {
    const errors = trackErrors(page);
    await gotoHash(page, '/read/nielsen-chuang/quantum-circuits');
    const bloch = await widget(page, 'BlochSphere3D');
    await bloch.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    // Canvas may render via WebGL or degrade gracefully to a message; either way readouts work.
    const stateBefore = await bloch.locator('.stat').filter({ hasText: 'State vector' }).innerText();
    await bloch.locator('.preset-row').getByRole('button', { name: 'H', exact: true }).click();
    await page.waitForTimeout(150);
    const stateAfter = await bloch.locator('.stat').filter({ hasText: 'State vector' }).innerText();
    expect(stateAfter).not.toBe(stateBefore);
    const probs = await statValue(bloch, 'P(0)');
    expect(probs).toMatch(/%/);

    const qc = await widget(page, 'QuantumCircuitLab');
    await qc.scrollIntoViewIfNeeded();
    await qc.getByRole('button', { name: 'Bell state' }).click();
    await page.waitForTimeout(120);
    await expect(qc.locator('.qc-state-table tbody tr').nth(0)).toContainText('50.00%');
    await expect(qc.locator('.qc-state-table tbody tr').nth(3)).toContainText('50.00%');
    await expect(qc.locator('.qc-state-table tbody tr').nth(1)).toContainText('0.00%');
    expect(await statValue(qc, /Entanglement/)).toMatch(/Entangled/);
    await qc.getByRole('button', { name: 'GHZ state' }).click();
    await page.waitForTimeout(120);
    await expect(qc.locator('.qc-state-table tbody tr')).toHaveCount(8);
    await expect(qc.locator('.qc-state-table tbody tr').nth(0)).toContainText('50.00%');
    await expect(qc.locator('.qc-state-table tbody tr').nth(7)).toContainText('50.00%');
    await qc.getByRole('button', { name: 'Clear circuit' }).click();
    await page.waitForTimeout(100);
    await expect(qc.locator('.qc-state-table tbody tr').nth(0)).toContainText('100.00%');
    expect(errors, errors.join('\n')).toEqual([]);
  });

  test('CorrespondenceExplorer: pairings show bijections vs proper-part unmatched elements', async ({ page }) => {
    const errors = trackErrors(page);
    await gotoHash(page, '/read/avicenna-infinity/mapping-argument');
    const w = await widget(page, 'CorrespondenceExplorer');
    await w.scrollIntoViewIfNeeded();
    await w.getByRole('button', { name: 'n ↦ 2n', exact: true }).click();
    expect(await statValue(w, /Unmatched right elements/)).toBe('0');
    await w.getByRole('button', { name: 'n ↦ n + 1', exact: true }).click();
    await page.waitForTimeout(100);
    expect(await statValue(w, /Unmatched right elements/)).toBe('1');
    await w.getByRole('button', { name: 'n ↦ n²', exact: true }).click();
    await page.waitForTimeout(100);
    expect(parseInt(await statValue(w, /Unmatched right elements/), 10)).toBeGreaterThan(0);
    expect(await statValue(w, /Status/)).toMatch(/injection, not onto|not injective/);
    expect(errors, errors.join('\n')).toEqual([]);
  });

  test('Lab: VectorExplorer, MatrixTransformer, CalculatorWorkbench, Distributions, Bayes, Gradient descent', async ({ page }) => {
    const errors = trackErrors(page);
    await gotoHash(page, '/lab?w=vector');
    let w = page.locator('[data-widget="vector"] .widget');
    await setRange(w.getByLabel(/coefficient of u/), 2.5);
    await page.waitForTimeout(100);
    await expect(w.locator('.formula-line')).toContainText('2.50');
    await w.getByRole('button', { name: 'Dependent', exact: true }).click();
    await expect(w.locator('.stat').filter({ hasText: 'rank' })).toContainText('1');
    await w.getByRole('button', { name: 'Standard basis', exact: true }).click();
    await expect(w.locator('.stat').filter({ hasText: 'span of' })).toContainText('plane');

    await page.getByRole('tab', { name: 'Matrix transformer' }).click();
    w = page.locator('[data-widget="matrix"] .widget');
    await w.getByRole('button', { name: 'Rank collapse' }).click();
    await expect(w.locator('.stat').filter({ hasText: 'Rank' })).toContainText('1');
    await expect(w.locator('.stat').filter({ hasText: 'Determinant' })).toContainText('0.00');
    await w.getByRole('button', { name: 'Rotation 30°' }).click();
    await expect(w.locator('.stat').filter({ hasText: 'Determinant' })).toContainText('1.00');
    await w.getByRole('button', { name: 'Reflection' }).click();
    await expect(w.locator('.stat').filter({ hasText: 'Orientation' })).toContainText('reversed');

    await page.getByRole('tab', { name: 'Workbench' }).click();
    w = page.locator('[data-widget="calculator"] .widget');
    await expect(w.locator('.calc-output')).toContainText('det(A)');
    await w.getByRole('tab', { name: 'Rank & RREF' }).click();
    await expect(w.locator('.calc-output')).toContainText('rank =');
    await w.getByRole('tab', { name: 'Eigenvalues' }).click();
    await expect(w.locator('.calc-output')).toContainText('λ');
    await w.getByRole('tab', { name: 'Singular values' }).click();
    await expect(w.locator('.calc-output')).toContainText('σ(A)');
    await w.getByRole('tab', { name: 'Matrix product' }).click();
    await w.getByRole('button', { name: '2 × 2' }).click();
    await expect(w.locator('.calc-output')).toContainText('AB =');
    await w.getByRole('tab', { name: 'Dot product' }).click();
    await expect(w.locator('.calc-output')).toContainText('x⋅y');

    await page.getByRole('tab', { name: 'Distributions' }).click();
    w = page.locator('[data-widget="distribution"] .widget');
    await setRange(w.getByLabel(/Boundary x/), 2.0);
    await page.waitForTimeout(100);
    let cdf = await statValue(w, /Cumulative probability/);
    expect(parseFloat(cdf)).toBeGreaterThan(95);
    await w.getByRole('button', { name: 'Binomial', exact: true }).click();
    await expect(w.locator('.stat').filter({ hasText: 'Mean' })).toBeVisible();
    await w.getByRole('button', { name: 'Poisson', exact: true }).click();
    await expect(w.locator('.stat').filter({ hasText: 'Mean' })).toContainText('4.000');
    await w.getByRole('button', { name: 'Exponential', exact: true }).click();
    await expect(w.locator('.stat').filter({ hasText: 'Mean' })).toContainText('0.250');

    await page.getByRole('tab', { name: 'Bayes' }).click();
    w = page.locator('[data-widget="bayes"] .widget');
    const post1 = await statValue(w, /Posterior/);
    await setRange(w.getByLabel(/Prevalence/), 0.2);
    await page.waitForTimeout(100);
    const post2 = await statValue(w, /Posterior/);
    expect(post2).not.toBe(post1);
    await expect(w.locator('.bayes-icon-grid i')).toHaveCount(500);

    await page.getByRole('tab', { name: 'Optimization' }).click();
    w = page.locator('[data-widget="gradient"] .widget');
    await w.getByRole('button', { name: 'Saddle point' }).click();
    await page.waitForTimeout(200);
    await expect(w.locator('.stat').filter({ hasText: 'Status' })).toContainText(/Diverged|Not yet converged|Converged/);
    await w.getByRole('button', { name: 'Anisotropic bowl' }).click();
    await setRange(w.getByLabel(/Steps/), 200);
    await page.waitForTimeout(200);
    await expect(w.locator('.stat').filter({ hasText: 'Status' })).toContainText('Converged');
    expect(errors, errors.join('\n')).toEqual([]);
  });

  test('CodePlayground: JavaScript notebook executes and resets; interactive equation recomputes', async ({ page }) => {
    const errors = trackErrors(page);
    await gotoHash(page, '/read/feynman-lectures-vol2/vector-fields');
    const code = page.locator('.code-playground').first();
    await code.scrollIntoViewIfNeeded();
    await code.getByRole('button', { name: /Run code/ }).click();
    await expect(code.locator('.code-output')).toContainText('div ≈');
    await expect(code.locator('.code-output')).toContainText('exact');
    await expect(code.locator('.code-output')).not.toContainText('Error');
    await code.getByRole('button', { name: /Reset/ }).click();
    await expect(code.locator('.code-output')).toHaveText('');

    const ieq = page.locator('.prose .ieq').first();
    await ieq.scrollIntoViewIfNeeded();
    // Click a symbol chip to reveal its definition
    await ieq.locator('.ieq-sym').first().click();
    await expect(ieq.locator('.ieq-defs')).toContainText('Rate of change');
    // Move directional-derivative slider
    const before = await statValue(ieq, /Directional derivative/);
    await setRange(ieq.getByLabel(/Angle θ to uphill/), 90);
    await page.waitForTimeout(100);
    const after = await statValue(ieq, /Directional derivative/);
    expect(after).not.toBe(before);
    expect(after).toMatch(/0\.000/);
    expect(errors, errors.join('\n')).toEqual([]);
  });

  test('VariationalExplorer: brachistochrone cycloid beats the straight ramp', async ({ page }) => {
    const errors = trackErrors(page);
    await gotoHash(page, '/read/hamill-lagrangians/calculus-of-variations');
    const w = await widget(page, 'VariationalExplorer');
    await w.scrollIntoViewIfNeeded();
    await w.getByRole('button', { name: 'Brachistochrone' }).click();
    await page.waitForTimeout(200);
    const straight = parseFloat((await statValue(w, /Straight ramp/)).replace(' s', ''));
    const cyc = parseFloat((await statValue(w, /Cycloid/)).replace(' s', ''));
    expect(cyc).toBeLessThan(straight);
    expect(cyc).toBeCloseTo(0.583, 2);
    await setRange(w.getByLabel(/Shape c/), 1.2);
    await page.waitForTimeout(150);
    const trial = await statValue(w, /Trial descent time/);
    expect(trial).toMatch(/s$/);
    expect(errors, errors.join('\n')).toEqual([]);
  });

  test('MultivariableExplorer: vectors, space curves, gradients and double integrals recompute live', async ({ page }) => {
    const errors = trackErrors(page);
    await gotoHash(page, '/read/calculus-early-transcendentals/vectors-and-geometry-of-space');
    const w = await widget(page, 'MultivariableExplorer');
    await w.scrollIntoViewIfNeeded();
    expect(await statValue(w, /u · v/)).toBe('0.640');
    await setRange(w.getByLabel(/^uₓ/), 0);
    await page.waitForTimeout(100);
    expect(await statValue(w, /u · v/)).toBe('1.600');
    expect(await w.locator('svg').first().isVisible()).toBe(true);

    await w.getByRole('button', { name: 'Space curve' }).click();
    await page.waitForTimeout(100);
    expect(await statValue(w, /Curvature κ/)).toBe('0.8909');

    await w.getByRole('button', { name: 'Gradient' }).click();
    await page.waitForTimeout(100);
    expect(await statValue(w, /^f\(x, y\)/)).toBe('0.360');
    await setRange(w.getByLabel(/Direction angle/), 0);
    await page.waitForTimeout(100);
    expect(await statValue(w, /Directional derivative/)).toBe('1.100');

    await w.getByRole('button', { name: 'Double integral' }).click();
    await page.waitForTimeout(100);
    expect(await statValue(w, /Exact double integral/)).toBe('6.2500');
    const errBefore = Math.abs(parseFloat(await statValue(w, /Error/)));
    await setRange(w.getByLabel(/Subdivisions/), 12);
    await page.waitForTimeout(100);
    const errAfter = Math.abs(parseFloat(await statValue(w, /Error/)));
    expect(errAfter).toBeLessThan(errBefore);
    expect(errors, errors.join('\n')).toEqual([]);
  });

  test('NormalShockLab: shock jump, moving shock, pitot and second-law labs recompute live', async ({ page }) => {
    const errors = trackErrors(page);
    await gotoHash(page, '/read/fundamentals-aerodynamics/normal-shock-waves');
    const labs = page.locator('.prose [data-widget="NormalShockLab"]');
    await expect(labs).toHaveCount(4);

    const jump = labs.filter({ hasText: 'Inside a normal shock' });
    await jump.scrollIntoViewIfNeeded();
    expect(await statValue(jump, /^p₂ \/ p₁$/)).toBe('4.5000');
    expect(await statValue(jump, /M₂ downstream/)).toBe('0.5774');
    await setRange(jump.getByLabel(/Upstream Mach number/), 3);
    await page.waitForTimeout(120);
    expect(await statValue(jump, /^p₂ \/ p₁$/)).toBe('10.3333');
    expect(await statValue(jump, /^p₀₂ \/ p₀₁$/)).toBe('0.3283');
    await jump.getByRole('button', { name: 'Mach 2' }).click();
    expect(await statValue(jump, /^Δs \/ R$/)).toBe('0.3273');

    const moving = labs.filter({ hasText: 'Shock tube' });
    await moving.scrollIntoViewIfNeeded();
    expect(await statValue(moving, /Uₛ shock speed/)).toMatch(/^680\./);
    expect(await statValue(moving, /^p₂ \/ p₁$/)).toBe('4.5000');
    await setRange(moving.getByLabel(/Upstream temperature/), 220);
    await page.waitForTimeout(120);
    expect(await statValue(moving, /Uₛ shock speed/)).toMatch(/^594\./);
    expect(await statValue(moving, /^p₂ \/ p₁$/)).toBe('4.5000');
    await moving.getByRole('button', { name: 'Ms 3' }).click();
    await page.waitForTimeout(120);
    expect(await statValue(moving, /^p₂ \/ p₁$/)).toBe('10.3333');

    const pitot = labs.filter({ hasText: 'Pitot probe' });
    await pitot.scrollIntoViewIfNeeded();
    expect(await statValue(pitot, /^Probe reading p₀ \/ p₁$/)).toBe('5.6404');
    expect(await statValue(pitot, /Mach from subsonic formula/)).toBe('1.7879');
    expect(await statValue(pitot, /^Mach error$/)).toBe('-10.6%');
    await pitot.getByRole('button', { name: 'Subsonic 0.8' }).click();
    await page.waitForTimeout(120);
    expect(await statValue(pitot, /^Probe reading p₀ \/ p₁$/)).toBe('1.5243');
    expect(await statValue(pitot, /^Mach error$/)).toBe('0.0%');

    const secondLaw = labs.filter({ hasText: 'Second law on trial' });
    await secondLaw.scrollIntoViewIfNeeded();
    expect(await statValue(secondLaw, /Second-law verdict/)).toBe('Physical compression');
    expect(await statValue(secondLaw, /^Δs \/ R$/)).toBe('0.3273');
    await secondLaw.getByRole('button', { name: 'Expansion 0.5' }).click();
    await page.waitForTimeout(120);
    expect(await statValue(secondLaw, /Second-law verdict/)).toBe('Unphysical expansion');
    expect(await statValue(secondLaw, /^Δs \/ R$/)).toBe('-0.8139');
    await secondLaw.getByRole('button', { name: 'Physical 2' }).click();
    expect(await statValue(secondLaw, /Second-law verdict/)).toBe('Physical compression');
    expect(errors, errors.join('\n')).toEqual([]);
  });

  test('AerodynamicsExplorer: isentropic, shock, airfoil, boundary-layer and atmosphere modes recompute live', async ({ page }) => {
    const errors = trackErrors(page);
    await gotoHash(page, '/read/fundamentals-aerodynamics/appendix-b-normal-shock-properties');
    const w = await widget(page, 'AerodynamicsExplorer');
    await w.scrollIntoViewIfNeeded();
    expect(await statValue(w, /p₂ \/ p₁/)).toBe('4.5000');
    expect(await statValue(w, /M₂ \(downstream\)/)).toBe('0.5774');
    await setRange(w.getByLabel(/Upstream Mach/), 3);
    await page.waitForTimeout(100);
    expect(await statValue(w, /p₂ \/ p₁/)).toBe('10.3333');

    await w.getByRole('button', { name: 'Isentropic' }).click();
    await page.waitForTimeout(100);
    expect(parseFloat(await statValue(w, /^p \/ p₀/))).toBeCloseTo(0.2353, 3);

    await w.getByRole('button', { name: 'Airfoil' }).click();
    await page.waitForTimeout(100);
    expect(parseFloat(await statValue(w, /Lift coefficient/))).toBeCloseTo(0.439, 3);

    await w.getByRole('button', { name: 'Boundary layer' }).click();
    await page.waitForTimeout(100);
    expect(await statValue(w, /Reynolds number/)).toMatch(/e\+6/);

    await w.getByRole('button', { name: 'Atmosphere' }).click();
    await page.waitForTimeout(100);
    expect(await statValue(w, /^Temperature T/)).toContain('255.65 K');
    expect(errors, errors.join('\n')).toEqual([]);
  });
});

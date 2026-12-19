import { describe, expect, it } from 'vitest';
import {
  evaluateGrimWithGate,
  assessRegressionParseConfidence,
} from '../src/v2-grim-and-confidence.js';

describe('dsh-statcheck v2 GRIM gate and regression parse confidence', () => {
  it('restricts GRIM test strictly to N < 100 and integer scales', () => {
    expect(
      evaluateGrimWithGate({ sampleSize: 120, reportedMean: 3.45, decimals: 2, isIntegerScale: true }).applicable,
    ).toBe(false);
    expect(
      evaluateGrimWithGate({ sampleSize: 40, reportedMean: 3.45, decimals: 2, isIntegerScale: false }).applicable,
    ).toBe(false);

    // N=10, integer scale: mean must be a multiple of 0.10, so 3.45 is impossible
    const bad = evaluateGrimWithGate({ sampleSize: 10, reportedMean: 3.45, decimals: 2, isIntegerScale: true });
    expect(bad.applicable).toBe(true);
    expect(bad.consistent).toBe(false);

    const good = evaluateGrimWithGate({ sampleSize: 10, reportedMean: 3.4, decimals: 2, isIntegerScale: true });
    expect(good.applicable).toBe(true);
    expect(good.consistent).toBe(true);
  });

  it('blocks hard error verdicts when regression parse_confidence < 0.8', () => {
    const low = assessRegressionParseConfidence({
      hasCoefficient: true,
      hasStandardErrorOrT: false,
      hasExplicitSampleSize: false,
      hasMergedCellsOrFootnotes: true,
    });
    expect(low.parseConfidence).toBeLessThan(0.8);
    expect(low.allowHardErrorVerdict).toBe(false);

    const high = assessRegressionParseConfidence({
      hasCoefficient: true,
      hasStandardErrorOrT: true,
      hasExplicitSampleSize: true,
      hasMergedCellsOrFootnotes: false,
    });
    expect(high.parseConfidence).toBe(1);
    expect(high.allowHardErrorVerdict).toBe(true);
  });
});

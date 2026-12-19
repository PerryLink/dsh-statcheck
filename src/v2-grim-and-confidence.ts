export interface GrimEligibilityInput {
  sampleSize: number;
  reportedMean: number;
  decimals: number;
  isIntegerScale: boolean;
}

export interface GrimResult {
  applicable: boolean;
  consistent?: boolean;
  reason?: string;
}

/**
 * GRIM (Granularity-Related Inconsistency of Means) test with strict v2.0 applicability gate:
 * ONLY runs when N < 100 and the underlying measurement uses an integer scale (e.g. Likert/count),
 * preventing high false-positive rates on continuous variables or large samples.
 */
export function evaluateGrimWithGate(input: GrimEligibilityInput): GrimResult {
  if (!Number.isInteger(input.sampleSize) || input.sampleSize <= 0) {
    return { applicable: false, reason: 'invalid_sample_size' };
  }
  if (input.sampleSize >= 100) {
    return { applicable: false, reason: 'sample_size_gte_100_not_applicable' };
  }
  if (!input.isIntegerScale) {
    return { applicable: false, reason: 'non_integer_scale_not_applicable' };
  }
  if (input.decimals < 1 || input.decimals > 4) {
    return { applicable: false, reason: 'unsupported_decimal_precision' };
  }

  const product = input.reportedMean * input.sampleSize;
  const nearestInt = Math.round(product);
  const recomputed = Number((nearestInt / input.sampleSize).toFixed(input.decimals));
  const reported = Number(input.reportedMean.toFixed(input.decimals));
  const consistent = Math.abs(recomputed - reported) < 1e-9;

  return {
    applicable: true,
    consistent,
    reason: consistent ? 'consistent' : `nearest_possible_mean:${recomputed}`,
  };
}

export interface RegressionRowParseAssessment {
  parseConfidence: number;
  allowHardErrorVerdict: boolean;
  notes: string[];
}

/**
 * Evaluates parse confidence for Markdown/LaTeX regression table rows.
 * Low-confidence parses (< 0.8) must NOT produce hard statistical error verdicts.
 */
export function assessRegressionParseConfidence(input: {
  hasCoefficient: boolean;
  hasStandardErrorOrT: boolean;
  hasExplicitSampleSize: boolean;
  hasMergedCellsOrFootnotes: boolean;
}): RegressionRowParseAssessment {
  let score = 1.0;
  const notes: string[] = [];

  if (!input.hasCoefficient) {
    score -= 0.5;
    notes.push('missing_coefficient');
  }
  if (!input.hasStandardErrorOrT) {
    score -= 0.35;
    notes.push('missing_se_or_t');
  }
  if (!input.hasExplicitSampleSize) {
    score -= 0.15;
    notes.push('missing_sample_size');
  }
  if (input.hasMergedCellsOrFootnotes) {
    score -= 0.25;
    notes.push('complex_table_layout');
  }

  const parseConfidence = Math.max(0, Number(score.toFixed(2)));
  return {
    parseConfidence,
    allowHardErrorVerdict: parseConfidence >= 0.8,
    notes,
  };
}

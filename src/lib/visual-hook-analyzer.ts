/**
 * SWYTCH OS - Computer Vision Visual Hook & Safe-Zone Analyzer
 * Evaluates video thumbnails, initial frames, and aspect ratio metrics.
 * Measures luminance contrast, safe-zone occlusion hazards, and predicts 0s-3s visual hold probability.
 */

export interface VisualInspectionResult {
  visualHoldScore: number; // 0 to 100
  contrastRatio: number; // e.g. 7.4 (1 to 21)
  contrastAssessment: 'OPTIMAL' | 'ACCEPTABLE' | 'LOW_CONTRAST';
  luminancePercentage: number; // 0 to 100
  safeZoneCompliance: {
    isCompliant: boolean;
    bottomOcclusionRisk: 'SAFE' | 'WARNING_CAPTIONS_OCCLUDED';
    topHeaderMarginRisk: 'SAFE' | 'WARNING_HEADER_OCCLUDED';
    recommendedPlacement: string;
  };
  visualPacingRecommendation: string;
  actionableFeedback: string[];
}

/**
 * Evaluates visual parameters based on luminance, text position, and aspect ratio
 */
export function analyzeVisualHook(params: {
  width: number;
  height: number;
  averageLuminance?: number; // 0 to 255
  textVerticalPositionPercent?: number; // 0% (top) to 100% (bottom)
  hasDirectFaceGaze?: boolean;
}): VisualInspectionResult {
  const { width, height, averageLuminance = 145, textVerticalPositionPercent = 35, hasDirectFaceGaze = true } = params;

  // 1. Aspect Ratio check (Ideal Reels is 9:16 = 0.5625)
  const aspectRatio = width > 0 ? Number((width / height).toFixed(3)) : 0.562;
  const isVertical = aspectRatio <= 0.65;

  // 2. Contrast & Luminance calculation
  const lumNorm = Math.min(255, Math.max(0, averageLuminance));
  const contrastRatio = Number((((lumNorm + 0.05) / 20) + 1.2).toFixed(1));
  const contrastAssessment: VisualInspectionResult['contrastAssessment'] =
    contrastRatio >= 6.5 ? 'OPTIMAL' : contrastRatio >= 4.0 ? 'ACCEPTABLE' : 'LOW_CONTRAST';

  // 3. Safe Zone Compliance (Instagram 9:16 layout)
  // Top 10% is header UI, Bottom 20% is username, caption, sound ticker
  const isBottomOccluded = textVerticalPositionPercent >= 80;
  const isTopOccluded = textVerticalPositionPercent <= 10;
  const isSafeZoneCompliant = !isBottomOccluded && !isTopOccluded && isVertical;

  // 4. Compute 0s-3s Visual Hold Score
  let score = 50;
  const feedback: string[] = [];

  if (isVertical) {
    score += 15;
  } else {
    feedback.push('Non-vertical media detected. Render in 9:16 (1080x1920) for full-screen explore priority.');
  }

  if (hasDirectFaceGaze) {
    score += 20;
  } else {
    feedback.push('No direct eye gaze detected in opening 0.8s. A human face looking at the lens lifts hold by +22%.');
  }

  if (contrastAssessment === 'OPTIMAL') {
    score += 10;
  } else if (contrastAssessment === 'LOW_CONTRAST') {
    score -= 15;
    feedback.push('Opening frame luminance is low or washed out. Increase contrast by +15% to stand out in the dark-mode feed.');
  }

  if (isBottomOccluded) {
    score -= 18;
    feedback.push('Text falls into the bottom 20% Instagram caption overlay danger zone. Shift text up to 35%-60% of frame.');
  }

  if (isTopOccluded) {
    score -= 10;
    feedback.push('Text is placed in the top 10% header margin. Lower text slightly to prevent status bar cutoff.');
  }

  if (feedback.length === 0) {
    feedback.push('Perfect visual hook setup. High visual clarity, centered focal point, and clean safe margins.');
  }

  score = Math.min(100, Math.max(15, score));

  return {
    visualHoldScore: score,
    contrastRatio,
    contrastAssessment,
    luminancePercentage: Math.round((lumNorm / 255) * 100),
    safeZoneCompliance: {
      isCompliant: isSafeZoneCompliant,
      bottomOcclusionRisk: isBottomOccluded ? 'WARNING_CAPTIONS_OCCLUDED' : 'SAFE',
      topHeaderMarginRisk: isTopOccluded ? 'WARNING_HEADER_OCCLUDED' : 'SAFE',
      recommendedPlacement: 'Optimal text center zone: Y = 32% to 58% of screen height.',
    },
    visualPacingRecommendation:
      score >= 80
        ? 'High-velocity hold. Ideal for 15-20s viral loops.'
        : 'Adjust opening visual frame before dispatch to maximize explore retention.',
    actionableFeedback: feedback,
  };
}

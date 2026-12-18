import { clamp, round, SIMULATION_DISCLAIMER } from '../models/railwayAnalyticsModel.js';

export function predictTrainDelay(input = {}) {
  const trafficDensityPct = clamp(input.trafficDensityPct ?? 78, 10, 100);
  const weatherSeverity = clamp(input.weatherSeverity ?? 3, 1, 10); // 1 clear, 10 dense fog/monsoon
  const signallingMode = input.signallingMode || 'fixed-block'; // fixed-block | kavach-ei | moving-block
  const speedKmh = clamp(input.speedKmh ?? 130, 30, 320);
  const segmentLengthKm = clamp(input.segmentLengthKm ?? 150, 10, 1500);

  const signallingFactor =
    signallingMode === 'moving-block'
      ? 0.45
      : signallingMode === 'kavach-ei'
        ? 0.72
        : 1.0;

  const densityImpact = Math.max(0, (trafficDensityPct - 45) * 0.34);
  const weatherImpact = (weatherSeverity - 1) * 1.9;
  const speedMitigation = speedKmh > 140 ? -1.5 : 0;
  const lengthScale = segmentLengthKm / 120;

  const rawDelayMin =
    (2.5 + densityImpact + weatherImpact + speedMitigation) *
    signallingFactor *
    Math.max(0.65, Math.min(2.2, lengthScale));

  const predictedDelayMin = round(Math.max(0.5, rawDelayMin), 1);
  const delayRisk =
    predictedDelayMin >= 18 ? 'High' : predictedDelayMin >= 8 ? 'Moderate' : 'Low';

  const recommendedTech = [];
  if (weatherSeverity >= 6) {
    recommendedTech.push('Onboard Edge-AI Perception (TRI-Netra fog-vision)');
  }
  if (signallingMode === 'fixed-block') {
    recommendedTech.push('Moving-Block (CBTC / ETCS L3) or Kavach 4.0 + 5G-R');
  }
  if (trafficDensityPct >= 75) {
    recommendedTech.push('AI Traffic Management (CRIS COA / Suraksha C-DAS)');
  }

  return {
    simulationLabel: SIMULATION_DISCLAIMER,
    module: 'Train Delay & Route Capacity Estimator',
    inputs: { trafficDensityPct, weatherSeverity, signallingMode, speedKmh, segmentLengthKm },
    outputs: {
      predictedDelayMin,
      delayRisk,
      estimatedOnTimeProbabilityPct: round(clamp(99 - predictedDelayMin * 2.1, 35, 99), 1),
      effectiveCapacityMultiplier:
        signallingMode === 'moving-block' ? '1.30x (+30%)' : signallingMode === 'kavach-ei' ? '1.15x (+15%)' : '1.00x (Baseline)',
      recommendedTechnologies: recommendedTech.length
        ? recommendedTech
        : ['Maintain current Electronic Interlocking & C-DAS speed advisories'],
    },
    methodology:
      'Rule-based delay propagation formula weighting corridor load (>45% threshold), fog/monsoon visibility index (1–10), segment distance, and signalling headway reduction factors derived from Slide 3 & Slide 12 benchmarks.',
  };
}

import { clamp, round, SIMULATION_DISCLAIMER } from '../models/railwayAnalyticsModel.js';

export function predictMaintenanceRisk(input = {}) {
  const wheelImpactKn = clamp(input.wheelImpactKn ?? 210, 50, 500);
  const bearingTempC = clamp(input.bearingTempC ?? 68, 20, 140);
  const fiberVibrationDb = clamp(input.fiberVibrationDb ?? 38, 5, 100);
  const daysSinceUsfd = clamp(input.daysSinceUsfd ?? 45, 1, 365);

  // Weighted rule-based health scoring calibrated to WILD / OMRS / DAS concepts
  const wildScore = Math.max(0, (wheelImpactKn - 180) * 0.25);
  const bearingScore = Math.max(0, (bearingTempC - 55) * 0.95);
  const dasScore = Math.max(0, (fiberVibrationDb - 30) * 0.7);
  const usfdScore = Math.max(0, (daysSinceUsfd - 30) * 0.12);

  const riskScore = round(clamp(wildScore + bearingScore + dasScore + usfdScore, 2, 99), 1);
  const alertLevel =
    riskScore >= 70 ? 'Critical — Immediate Inspection' : riskScore >= 40 ? 'Warning — Schedule Workshop Slot' : 'Healthy — Normal Monitoring';

  const triggers = [];
  if (wheelImpactKn >= 260) triggers.push('WILD impact threshold exceeded (possible wheel flat)');
  if (bearingTempC >= 80) triggers.push('OMRS thermal/acoustic bearing anomaly detected');
  if (fiberVibrationDb >= 55) triggers.push('DAS fiber acoustic vibration spike (check rail joint / trackbed)');
  if (daysSinceUsfd >= 90) triggers.push('Ultrasonic Flaw Detection (USFD) car inspection overdue');

  return {
    simulationLabel: SIMULATION_DISCLAIMER,
    module: 'Predictive Maintenance & Track Fault Alerting',
    inputs: { wheelImpactKn, bearingTempC, fiberVibrationDb, daysSinceUsfd },
    outputs: {
      failureRiskScore: riskScore,
      alertLevel,
      estimatedRemainingUsefulDays: Math.max(2, Math.round(120 - riskScore * 1.1)),
      activeDiagnosticTriggers: triggers.length ? triggers : ['All simulated WILD, OMRS, and DAS telemetry within nominal bands'],
      matchedPptSystems: [
        'WILD (Wheel-Impact Load Detectors)',
        'OMRS (Acoustic & Thermal Bearing Scanners)',
        'DAS / Gajraj Fiber-Optic Acoustic Sensing',
        'USFD Ultrasonic Flaw Detection Cars',
      ],
    },
    methodology:
      'Transparent weighted threshold scoring across wheel-impact force (kN), bearing temperature (°C), DAS vibration intensity (dB), and USFD interval days.',
  };
}

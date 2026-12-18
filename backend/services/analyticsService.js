import {
  sampleCorridors,
  sampleBaselineTelemetry,
  SIMULATION_DISCLAIMER,
  predictTrainDelay,
  predictMaintenanceRisk,
  analyzeCongestionAndEnergy,
  recommendTechnologies,
} from '../../ai-module/index.js';

export function getAnalyticsOverview() {
  return {
    simulationDisclaimer: SIMULATION_DISCLAIMER,
    corridors: sampleCorridors,
    baselineTelemetry: sampleBaselineTelemetry,
    availableModules: ['delay', 'maintenance', 'congestion', 'recommend'],
  };
}

export function runPrediction(mode, payload = {}) {
  switch (mode) {
    case 'delay':
      return predictTrainDelay(payload);
    case 'maintenance':
      return predictMaintenanceRisk(payload);
    case 'congestion':
      return analyzeCongestionAndEnergy(payload);
    case 'recommend':
      return recommendTechnologies(payload);
    default: {
      const err = new Error(
        `Unsupported prediction mode '${mode}'. Expected one of: delay, maintenance, congestion, recommend.`
      );
      err.statusCode = 400;
      throw err;
    }
  }
}

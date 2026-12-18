import { clamp, round, SIMULATION_DISCLAIMER } from '../models/railwayAnalyticsModel.js';

export function analyzeCongestionAndEnergy(input = {}) {
  const trainsPerHour = clamp(input.trainsPerHour ?? 18, 2, 60);
  const mixedTrafficRatioPct = clamp(input.mixedTrafficRatioPct ?? 45, 0, 100);
  const tractionType = input.tractionType || 'electric'; // diesel | electric | goa4-ato | hydrogen
  const signallingMode = input.signallingMode || 'kavach-ei'; // fixed-block | kavach-ei | moving-block
  const routeKm = clamp(input.routeKm ?? 250, 10, 1500);

  const maxHeadwayCapPerHr =
    signallingMode === 'moving-block' ? 48 : signallingMode === 'kavach-ei' ? 30 : 22;

  const mixedPenalty = 1 + (mixedTrafficRatioPct / 100) * 0.25;
  const utilizationPct = round(
    clamp((trainsPerHour * mixedPenalty / maxHeadwayCapPerHr) * 100, 8, 130),
    1
  );

  const congestionStatus =
    utilizationPct >= 95 ? 'Severe Bottleneck' : utilizationPct >= 75 ? 'High Utilization' : 'Optimal Flow';

  const tractionProfiles = {
    diesel: { energyPerKmKwhEq: 18.5, tailpipeCo2KgPerKm: 4.9, label: 'Diesel Traction' },
    electric: { energyPerKmKwhEq: 12.2, tailpipeCo2KgPerKm: 0, label: 'Electrified Catenary Traction' },
    'goa4-ato': { energyPerKmKwhEq: 9.5, tailpipeCo2KgPerKm: 0, label: 'GoA4 Optimized ATO (15–30% savings)' },
    hydrogen: { energyPerKmKwhEq: 10.4, tailpipeCo2KgPerKm: 0, label: 'PEM Hydrogen + Regen Battery' },
  };
  const profile = tractionProfiles[tractionType] || tractionProfiles.electric;

  return {
    simulationLabel: SIMULATION_DISCLAIMER,
    module: 'Traffic Congestion, Route Capacity & Energy Efficiency Analyzer',
    inputs: { trainsPerHour, mixedTrafficRatioPct, tractionType, signallingMode, routeKm },
    outputs: {
      corridorUtilizationPct: utilizationPct,
      congestionStatus,
      sustainableMaxTrainsPerHour: maxHeadwayCapPerHr,
      estimatedEnergyKwhEqPerTrip: round(profile.energyPerKmKwhEq * routeKm, 0),
      directTailpipeCo2KgPerTrip: round(profile.tailpipeCo2KgPerKm * routeKm, 0),
      selectedTractionProfile: profile.label,
      optimizationAdvice:
        utilizationPct >= 80
          ? 'Enable AI TMS (Suraksha / CRIS COA) mixed-corridor slot optimization and evaluate 5G-R + Moving-Block upgrade (+30%+ capacity).'
          : 'Corridor capacity within healthy margin; apply C-DAS eco-driving advisories to minimize traction peaks.',
    },
    methodology:
      'Capacity utilization computed from trains/hour and mixed-traffic heterogeneity penalty against signalling headway ceilings (60–90s moving-block vs fixed-block). Energy profiles reflect Slide 4 GoA4 (15–30% savings) and Slide 5 zero-emission hydrogen specs.',
  };
}

export const sampleCorridors = [
  {
    id: 'delhi-mumbai',
    name: 'Delhi–Mumbai High-Density Corridor (Simulated Demo)',
    pptReference: 'Slide 10 (Kavach 4.0 commissioned & rollout corridor)',
    baseHeadwaySec: 240,
    maxSpeedKmh: 160,
    lengthKm: 1384,
    signallingSystem: 'Kavach 4.0 + Electronic Interlocking',
    baselineLoadPercent: 86,
  },
  {
    id: 'delhi-meerut-rrts',
    name: 'Delhi–Meerut Namo Bharat RRTS (Simulated Demo)',
    pptReference: 'Slide 3 & Slide 10 (ETCS Level 2 over LTE, 160 km/h)',
    baseHeadwaySec: 180,
    maxSpeedKmh: 160,
    lengthKm: 82,
    signallingSystem: 'ETCS Level 2 over LTE',
    baselineLoadPercent: 64,
  },
  {
    id: 'dfccil-freight',
    name: 'DFCCIL Dedicated Freight Corridor (Simulated Demo)',
    pptReference: 'Slide 5 & Slide 12 (OMRS, WILD, AI Wagon Portals)',
    baseHeadwaySec: 300,
    maxSpeedKmh: 100,
    lengthKm: 1506,
    signallingSystem: 'Automated Block + EI',
    baselineLoadPercent: 78,
  },
  {
    id: 'delhi-metro-magenta',
    name: 'Delhi Metro Magenta Line (Simulated Demo)',
    pptReference: 'Slide 4 & Slide 11 (GoA4 Unattended Train Operation)',
    baseHeadwaySec: 90,
    maxSpeedKmh: 85,
    lengthKm: 38,
    signallingSystem: 'CBTC Moving-Block (GoA4 UTO)',
    baselineLoadPercent: 74,
  },
];

export const sampleBaselineTelemetry = {
  notice:
    'DEMONSTRATION DATA ONLY — Simulated parameters for educational and analytical modeling. Not connected to live railway sensors or CRIS/Indian Railways infrastructure.',
  corridorSeries: [
    { hour: '06:00', fixedBlockDelayMin: 11, movingBlockDelayMin: 4, loadPct: 68 },
    { hour: '09:00', fixedBlockDelayMin: 24, movingBlockDelayMin: 8, loadPct: 94 },
    { hour: '12:00', fixedBlockDelayMin: 14, movingBlockDelayMin: 5, loadPct: 72 },
    { hour: '15:00', fixedBlockDelayMin: 16, movingBlockDelayMin: 6, loadPct: 76 },
    { hour: '18:00', fixedBlockDelayMin: 27, movingBlockDelayMin: 9, loadPct: 96 },
    { hour: '21:00', fixedBlockDelayMin: 12, movingBlockDelayMin: 4, loadPct: 65 },
  ],
  energyComparison: [
    { mode: 'Diesel Traction', relativeEnergyIndex: 100, co2Index: 100 },
    { mode: 'Conventional Electric', relativeEnergyIndex: 68, co2Index: 28 },
    { mode: 'GoA4 Optimized ATO', relativeEnergyIndex: 52, co2Index: 18 },
    { mode: 'PEM Hydrogen + Regen Battery', relativeEnergyIndex: 55, co2Index: 0 },
  ],
};

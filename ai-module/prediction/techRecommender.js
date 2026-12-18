import { SIMULATION_DISCLAIMER } from '../models/railwayAnalyticsModel.js';

export function recommendTechnologies(input = {}) {
  const priority = input.priority || 'capacity'; // capacity | safety | decarbonization | fog-resilience | freight-automation
  const corridorType = input.corridorType || 'mainline'; // metro | mainline | high-speed | non-electrified | freight

  const recommendations = [];

  if (priority === 'capacity' || corridorType === 'metro') {
    recommendations.push({
      technology: 'Moving-Block Signalling (CBTC / ETCS L3) + FRMCS (5G-R)',
      reason: 'Shrinks headways to 60–90s (+25–35% capacity) and pairs with 5G-R <20 ms URLLC slices.',
      pptSlide: 'Slide 2, Slide 3 & Slide 12',
    });
  }
  if (corridorType === 'metro' || priority === 'energy') {
    recommendations.push({
      technology: 'GoA4 Unattended Train Operation (UTO)',
      reason: 'Delivers ±10 cm precision stopping and 15–30% traction energy savings.',
      pptSlide: 'Slide 4 & Slide 11',
    });
  }
  if (priority === 'safety' || corridorType === 'mainline') {
    recommendations.push({
      technology: 'Kavach 4.0 (SIL-4 ATP) + Electronic Interlocking (EI)',
      reason: 'Engineered up to 160 km/h with direct digital EI integration (~1/3rd cost of European ETCS).',
      pptSlide: 'Slide 10 & Slide 12',
    });
  }
  if (priority === 'decarbonization' || corridorType === 'non-electrified') {
    recommendations.push({
      technology: 'Hydrogen & Battery Traction (PEM Fuel Cell)',
      reason: 'Zero direct emissions with 600–1,000 km range on non-electrified branch routes.',
      pptSlide: 'Slide 2 & Slide 5',
    });
  }
  if (priority === 'fog-resilience') {
    recommendations.push({
      technology: 'Onboard Edge-AI Perception (TRI-Netra) & Predictive Fiber Sensing',
      reason: 'Thermal/LiDAR/mmWave detects obstacles up to 1 km ahead in fog; DAS/WILD prevent rail breaks.',
      pptSlide: 'Slide 5, Slide 8 & Slide 12',
    });
  }
  if (corridorType === 'freight' || priority === 'freight-automation') {
    recommendations.push({
      technology: 'Digital Automatic Coupling (DAC) & AI Wagon Inspection Portals',
      reason: 'Automates mechanical/air/power/Gigabit data coupling and wayside wagon diagnostics (DFCCIL).',
      pptSlide: 'Slide 5, Slide 9 & Slide 12',
    });
  }
  if (corridorType === 'high-speed') {
    recommendations.push({
      technology: 'AI TMS & Railway Digital Twins (plus DS-ATC / SCMaglev horizon)',
      reason: 'Operational on 48,000+ km HSR in China; DS-ATC supports 320 km/h Mumbai–Ahmedabad HSR.',
      pptSlide: 'Slide 2, Slide 4, Slide 9 & Slide 10',
    });
  }

  return {
    simulationLabel: SIMULATION_DISCLAIMER,
    module: 'Railway Technology Decision Recommender',
    inputs: { priority, corridorType },
    recommendations,
  };
}

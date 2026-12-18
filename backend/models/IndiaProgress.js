import mongoose from 'mongoose';

const indiaProgressSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    order: { type: Number, default: 1 },
    title: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: [
        'ATP & Signalling',
        'High-Speed & RRTS',
        'Driverless Metro',
        'Digital Backbone & Maintenance',
        'Clean Propulsion',
        'Strategic Opportunity',
      ],
    },
    status: { type: String, required: true, trim: true },
    summary: { type: String, required: true },
    corridors: [{ type: String }],
    keyHighlights: [{ type: String }],
    metrics: {
      commissionedRouteKm: { type: Number, default: null },
      activeTracksideRouteKm: { type: Number, default: null },
      locomotivesEquipped: { type: Number, default: null },
      stationsDeployed: { type: Number, default: null },
      trackFencingKm: { type: Number, default: null },
      maxSpeedKmh: { type: Number, default: null },
      electrificationPercent: { type: Number, default: null },
      capacityBoostPercent: { type: Number, default: null },
      totalNetworkRouteKm: { type: Number, default: null },
    },
    milestoneCompletionNote: { type: String, default: '' },
    sourceSlide: { type: String, required: true },
    dateContext: {
      type: String,
      default: 'Source: Uploaded Presentation (2026)',
    },
  },
  { timestamps: true }
);

export default mongoose.model('IndiaProgress', indiaProgressSchema);

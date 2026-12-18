import mongoose from 'mongoose';

const researchItemSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    type: {
      type: String,
      required: true,
      enum: ['Patent', 'Publication', 'Report'],
    },
    codeOrRef: { type: String, required: true, trim: true },
    technologySlug: { type: String, required: true, trim: true },
    technologyName: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: ['Global Core Technology', 'Future Innovation', 'Indian Railways'],
    },
    organizations: { type: String, default: '', trim: true },
    yearOrContext: { type: String, default: '', trim: true },
    summary: { type: String, required: true },
    sourceSlide: { type: String, required: true },
    verificationDisclaimer: {
      type: String,
      default:
        'Cited directly from the uploaded presentation; not independently verified against external patent registries or publisher databases.',
    },
  },
  { timestamps: true }
);

export default mongoose.model('ResearchItem', researchItemSchema);

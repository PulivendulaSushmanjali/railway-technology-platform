import mongoose from 'mongoose';

const patentSchema = new mongoose.Schema(
  {
    code: { type: String, required: true, trim: true },
    holderOrFocus: { type: String, default: '', trim: true },
  },
  { _id: false }
);

const publicationSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    venueOrYear: { type: String, default: '', trim: true },
  },
  { _id: false }
);

const technologySchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    order: { type: Number, default: 1 },
    category: { type: String, required: true, trim: true },
    name: { type: String, required: true, trim: true },
    shortName: { type: String, required: true, trim: true },
    overview: { type: String, required: true },
    howItWorks: { type: String, required: true },
    coreMechanisms: [{ type: String }],
    advantages: [{ type: String }],
    globalStatus: { type: String, required: true },
    indianStatus: { type: String, required: true },
    patents: [patentSchema],
    publications: [publicationSchema],
    futurePotential: { type: String, required: true },
    keyMetricLabel: { type: String, default: '' },
    keyMetricValue: { type: String, default: '' },
    sourceSlide: { type: String, default: 'Presentation Slides' },
  },
  { timestamps: true }
);

export default mongoose.model('Technology', technologySchema);

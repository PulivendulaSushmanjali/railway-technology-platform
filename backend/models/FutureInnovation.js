import mongoose from 'mongoose';

const futureInnovationSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    order: { type: Number, default: 1 },
    name: { type: String, required: true, trim: true },
    shortName: { type: String, required: true, trim: true },
    horizonStage: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    workingMechanism: { type: String, required: true },
    advantages: [{ type: String }],
    implementationStatus: { type: String, required: true },
    organizationsAndCountries: [{ type: String }],
    patents: [{ type: String }],
    publications: [{ type: String }],
    challenges: [{ type: String }],
    futureScope: { type: String, required: true },
    targetMetric: { type: String, default: '' },
    sourceSlide: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.model('FutureInnovation', futureInnovationSchema);

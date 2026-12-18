import Technology from '../models/Technology.js';
import IndiaProgress from '../models/IndiaProgress.js';
import FutureInnovation from '../models/FutureInnovation.js';
import ResearchItem from '../models/ResearchItem.js';
import { presentationMeta } from '../seed/pptData.js';
import { sendSuccess } from '../middleware/validateMiddleware.js';

export async function getOverview(req, res, next) {
  try {
    const [techCount, indiaCount, futureCount, researchCount] = await Promise.all([
      Technology.countDocuments(),
      IndiaProgress.countDocuments(),
      FutureInnovation.countDocuments(),
      ResearchItem.countDocuments(),
    ]);

    return sendSuccess(res, {
      presentation: presentationMeta,
      counts: {
        technologies: techCount,
        indiaProgress: indiaCount,
        futureInnovations: futureCount,
        researchItems: researchCount,
      },
    });
  } catch (err) {
    next(err);
  }
}

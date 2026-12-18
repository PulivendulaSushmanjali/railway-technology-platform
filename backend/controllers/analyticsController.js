import { getAnalyticsOverview, runPrediction } from '../services/analyticsService.js';
import { sendSuccess, validateRequiredFields } from '../middleware/validateMiddleware.js';

export function getAnalytics(req, res) {
  const overview = getAnalyticsOverview();
  return sendSuccess(res, overview);
}

export function postPredict(req, res, next) {
  try {
    validateRequiredFields(req.body, ['mode']);
    const { mode, ...params } = req.body;
    const result = runPrediction(mode, params);
    return sendSuccess(res, result);
  } catch (err) {
    next(err);
  }
}

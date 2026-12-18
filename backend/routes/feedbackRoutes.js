import express from 'express';
import {
  submitFeedback,
  listFeedback,
  updateFeedbackStatus,
  deleteFeedback,
} from '../controllers/feedbackController.js';
import { requireAuth, requireAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', submitFeedback);
router.get('/', requireAuth, requireAdmin, listFeedback);
router.patch('/:id', requireAuth, requireAdmin, updateFeedbackStatus);
router.delete('/:id', requireAuth, requireAdmin, deleteFeedback);

export default router;

import express from 'express';
import { getAnalytics, postPredict } from '../controllers/analyticsController.js';

const router = express.Router();

router.get('/', getAnalytics);
router.post('/predict', postPredict);

export default router;

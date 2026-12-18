import express from 'express';
import { requireAuth, requireAdmin } from '../middleware/authMiddleware.js';

export function buildResourceRouter(controller, { includeGetOne = true } = {}) {
  const router = express.Router();

  router.get('/', controller.list);
  if (includeGetOne) {
    router.get('/:id', controller.getOne);
  }
  router.post('/', requireAuth, requireAdmin, controller.create);
  router.put('/:id', requireAuth, requireAdmin, controller.update);
  router.delete('/:id', requireAuth, requireAdmin, controller.remove);

  return router;
}

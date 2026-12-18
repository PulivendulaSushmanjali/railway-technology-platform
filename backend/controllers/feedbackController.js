import Feedback from '../models/Feedback.js';
import { sendSuccess, validateRequiredFields } from '../middleware/validateMiddleware.js';

export async function submitFeedback(req, res, next) {
  try {
    validateRequiredFields(req.body, ['name', 'email', 'topic', 'message']);
    const rating = req.body.rating ? Number(req.body.rating) : 5;
    if (Number.isNaN(rating) || rating < 1 || rating > 5) {
      return res.status(400).json({ success: false, message: 'Rating must be between 1 and 5.' });
    }
    const created = await Feedback.create({
      name: String(req.body.name).trim(),
      email: String(req.body.email).trim().toLowerCase(),
      topic: String(req.body.topic).trim(),
      rating,
      message: String(req.body.message).trim(),
    });
    return sendSuccess(res, created, 201);
  } catch (err) {
    next(err);
  }
}

export async function listFeedback(req, res, next) {
  try {
    const items = await Feedback.find().sort({ createdAt: -1 }).lean();
    return sendSuccess(res, items, 200, { count: items.length });
  } catch (err) {
    next(err);
  }
}

export async function updateFeedbackStatus(req, res, next) {
  try {
    const status = req.body.status === 'reviewed' ? 'reviewed' : 'new';
    const updated = await Feedback.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    ).lean();
    if (!updated) {
      return res.status(404).json({ success: false, message: 'Feedback entry not found.' });
    }
    return sendSuccess(res, updated);
  } catch (err) {
    next(err);
  }
}

export async function deleteFeedback(req, res, next) {
  try {
    const deleted = await Feedback.findByIdAndDelete(req.params.id).lean();
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Feedback entry not found.' });
    }
    return sendSuccess(res, { deletedId: deleted._id });
  } catch (err) {
    next(err);
  }
}

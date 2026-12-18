import mongoose from 'mongoose';
import { sendSuccess, slugify, validateRequiredFields } from '../middleware/validateMiddleware.js';

export function createCrudHandlers({
  Model,
  resourceName,
  requiredFields = [],
  slugSourceField = null,
  defaultSort = { order: 1, createdAt: 1 },
  buildFilter = () => ({}),
}) {
  return {
    list: async (req, res, next) => {
      try {
        const filter = buildFilter(req.query);
        const items = await Model.find(filter).sort(defaultSort).lean();
        return sendSuccess(res, items, 200, { count: items.length });
      } catch (err) {
        next(err);
      }
    },

    getOne: async (req, res, next) => {
      try {
        const { id } = req.params;
        const query = mongoose.Types.ObjectId.isValid(id)
          ? { $or: [{ _id: id }, { slug: id }] }
          : { slug: id };
        const item = await Model.findOne(query).lean();
        if (!item) {
          return res.status(404).json({ success: false, message: `${resourceName} not found.` });
        }
        return sendSuccess(res, item);
      } catch (err) {
        next(err);
      }
    },

    create: async (req, res, next) => {
      try {
        validateRequiredFields(req.body, requiredFields);
        const payload = { ...req.body };
        if (slugSourceField && !payload.slug && payload[slugSourceField]) {
          payload.slug = slugify(payload[slugSourceField]);
        }
        const created = await Model.create(payload);
        return sendSuccess(res, created, 201);
      } catch (err) {
        next(err);
      }
    },

    update: async (req, res, next) => {
      try {
        const { id } = req.params;
        const query = mongoose.Types.ObjectId.isValid(id)
          ? { $or: [{ _id: id }, { slug: id }] }
          : { slug: id };
        const updated = await Model.findOneAndUpdate(query, req.body, {
          new: true,
          runValidators: true,
        }).lean();
        if (!updated) {
          return res.status(404).json({ success: false, message: `${resourceName} not found.` });
        }
        return sendSuccess(res, updated);
      } catch (err) {
        next(err);
      }
    },

    remove: async (req, res, next) => {
      try {
        const { id } = req.params;
        const query = mongoose.Types.ObjectId.isValid(id)
          ? { $or: [{ _id: id }, { slug: id }] }
          : { slug: id };
        const deleted = await Model.findOneAndDelete(query).lean();
        if (!deleted) {
          return res.status(404).json({ success: false, message: `${resourceName} not found.` });
        }
        return sendSuccess(res, { deletedId: deleted._id });
      } catch (err) {
        next(err);
      }
    },
  };
}

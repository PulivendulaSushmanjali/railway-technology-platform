import Technology from '../models/Technology.js';
import IndiaProgress from '../models/IndiaProgress.js';
import FutureInnovation from '../models/FutureInnovation.js';
import ResearchItem from '../models/ResearchItem.js';
import { createCrudHandlers } from './crudFactory.js';

export const technologyController = createCrudHandlers({
  Model: Technology,
  resourceName: 'Technology',
  requiredFields: ['name', 'shortName', 'category', 'overview', 'howItWorks', 'globalStatus', 'indianStatus', 'futurePotential'],
  slugSourceField: 'shortName',
  defaultSort: { order: 1, createdAt: 1 },
  buildFilter: (query) => {
    const filter = {};
    if (query.category && query.category !== 'All') {
      filter.category = query.category;
    }
    if (query.search) {
      const rx = new RegExp(String(query.search).trim(), 'i');
      filter.$or = [{ name: rx }, { shortName: rx }, { overview: rx }, { category: rx }, { indianStatus: rx }];
    }
    return filter;
  },
});

export const indiaProgressController = createCrudHandlers({
  Model: IndiaProgress,
  resourceName: 'India progress item',
  requiredFields: ['title', 'category', 'status', 'summary', 'sourceSlide'],
  slugSourceField: 'title',
  defaultSort: { order: 1, createdAt: 1 },
  buildFilter: (query) => {
    const filter = {};
    if (query.category && query.category !== 'All') {
      filter.category = query.category;
    }
    if (query.search) {
      const rx = new RegExp(String(query.search).trim(), 'i');
      filter.$or = [{ title: rx }, { summary: rx }, { status: rx }];
    }
    return filter;
  },
});

export const futureController = createCrudHandlers({
  Model: FutureInnovation,
  resourceName: 'Future innovation',
  requiredFields: ['name', 'shortName', 'horizonStage', 'description', 'workingMechanism', 'implementationStatus', 'futureScope', 'sourceSlide'],
  slugSourceField: 'shortName',
  defaultSort: { order: 1, createdAt: 1 },
  buildFilter: (query) => {
    const filter = {};
    if (query.stage && query.stage !== 'All') {
      filter.horizonStage = query.stage;
    }
    if (query.search) {
      const rx = new RegExp(String(query.search).trim(), 'i');
      filter.$or = [{ name: rx }, { description: rx }, { workingMechanism: rx }];
    }
    return filter;
  },
});

export const researchController = createCrudHandlers({
  Model: ResearchItem,
  resourceName: 'Research reference',
  requiredFields: ['title', 'type', 'codeOrRef', 'technologyName', 'category', 'summary', 'sourceSlide'],
  defaultSort: { type: 1, createdAt: 1 },
  buildFilter: (query) => {
    const filter = {};
    if (query.type && query.type !== 'All') {
      filter.type = query.type;
    }
    if (query.category && query.category !== 'All') {
      filter.category = query.category;
    }
    if (query.technology && query.technology !== 'All') {
      filter.technologySlug = query.technology;
    }
    if (query.search) {
      const rx = new RegExp(String(query.search).trim(), 'i');
      filter.$or = [
        { title: rx },
        { codeOrRef: rx },
        { technologyName: rx },
        { organizations: rx },
        { summary: rx },
      ];
    }
    return filter;
  },
});

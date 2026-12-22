import { Router } from 'express';
import { requireAuth } from '../../middleware/authBoundary.js';
import { asyncHandler } from '../../utils/asyncHandler.js';
import {
  createAuthor,
  createBlogPostWithSections,
  createCategory,
  getPublicNavigationAndFooter,
  listAuthors,
  listBlogPosts,
  listCareerPositions,
  listCategories,
  listMediaItems,
} from './cms.repository.js';

export const cmsRouter = Router();

// Public read endpoints backed directly by PostgreSQL
cmsRouter.get(
  '/site-config',
  asyncHandler(async (_req, res) => {
    const data = await getPublicNavigationAndFooter();
    res.json({ success: true, data });
  }),
);

cmsRouter.get(
  '/categories',
  asyncHandler(async (req, res) => {
    const data = await listCategories({
      search: typeof req.query.search === 'string' ? req.query.search : undefined,
      limit: req.query.limit ? Number(req.query.limit) : undefined,
      offset: req.query.offset ? Number(req.query.offset) : undefined,
    });
    res.json({ success: true, data });
  }),
);

cmsRouter.get(
  '/authors',
  asyncHandler(async (_req, res) => {
    const data = await listAuthors();
    res.json({ success: true, data });
  }),
);

cmsRouter.get(
  '/blog',
  asyncHandler(async (req, res) => {
    const data = await listBlogPosts({
      status: typeof req.query.status === 'string' ? req.query.status : 'published',
      search: typeof req.query.search === 'string' ? req.query.search : undefined,
      limit: req.query.limit ? Number(req.query.limit) : undefined,
      offset: req.query.offset ? Number(req.query.offset) : undefined,
    });
    res.json({ success: true, data });
  }),
);

cmsRouter.get(
  '/media',
  asyncHandler(async (req, res) => {
    const kind = typeof req.query.kind === 'string' ? req.query.kind : undefined;
    const data = await listMediaItems(kind);
    res.json({ success: true, data });
  }),
);

cmsRouter.get(
  '/positions',
  asyncHandler(async (req, res) => {
    const status = typeof req.query.status === 'string' ? req.query.status : 'open';
    const data = await listCareerPositions(status);
    res.json({ success: true, data });
  }),
);

// Protected write endpoints (require internal auth header/boundary)
cmsRouter.post(
  '/categories',
  requireAuth,
  asyncHandler(async (req, res) => {
    const { slug, name, description } = req.body as {
      slug: string;
      name: string;
      description?: string;
    };
    const data = await createCategory({ slug, name, description });
    res.status(201).json({ success: true, data });
  }),
);

cmsRouter.post(
  '/authors',
  requireAuth,
  asyncHandler(async (req, res) => {
    const { name, email, photoUrl, shortBio, designation } = req.body as {
      name: string;
      email?: string;
      photoUrl?: string;
      shortBio?: string;
      designation?: string;
    };
    const data = await createAuthor({ name, email, photoUrl, shortBio, designation });
    res.status(201).json({ success: true, data });
  }),
);

cmsRouter.post(
  '/blog',
  requireAuth,
  asyncHandler(async (req, res) => {
    const data = await createBlogPostWithSections(req.body);
    res.status(201).json({ success: true, data });
  }),
);

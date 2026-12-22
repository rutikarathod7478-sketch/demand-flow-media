import { Router } from 'express';
import { careersRouter } from '../modules/careers/careers.routes.js';
import { cmsRouter } from '../modules/cms/cms.routes.js';
import { contactRouter } from '../modules/contact/contact.routes.js';
import { healthRouter } from '../modules/health/health.routes.js';
import { presenterRouter } from '../modules/presenter/presenter.routes.js';
import { recordsRouter } from '../modules/records/records.routes.js';

export const v1Router = Router();

v1Router.use('/careers', careersRouter);
v1Router.use('/cms', cmsRouter);
v1Router.use('/contact', contactRouter);
v1Router.use('/health', healthRouter);
v1Router.use('/records', recordsRouter);
v1Router.use('/presenter', presenterRouter);

import express from 'express';
import postRoutes from './postRoutes.js';
import projectRoutes from './projectRoutes.js';
import aboutRoutes from './aboutRoutes.js';
import newsletterRoutes from './newsletterRoutes.js';
import darkModeRoutes from './darkModeRoutes.js';

const router = express.Router();

router.use('/api/posts', postRoutes);
router.use('/api/projects', projectRoutes);
router.use('/api/about', aboutRoutes);
router.use('/api/newsletter', newsletterRoutes);
router.use('/api/darkmode', darkModeRoutes);

export default router;

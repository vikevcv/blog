import express from 'express';
import { apiGetAbout, apiEditAbout } from '../controllers/aboutController.js';

const router = express.Router();

router.get('/', apiGetAbout);
router.put('/', apiEditAbout);

export default router;

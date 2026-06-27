import express from 'express';
import { apiGetDarkMode, apiToggleDarkMode } from '../controllers/darkModeController.js';

const router = express.Router();

router.get('/', apiGetDarkMode);
router.put('/', apiToggleDarkMode);

export default router;

import express from 'express';
import { apiSubscribe, apiUnsubscribe, apiGetAllSubscribers } from '../controllers/newsletterController.js';

const router = express.Router();

router.post('/subscribe', apiSubscribe);
router.post('/unsubscribe', apiUnsubscribe);
router.get('/subscribers', apiGetAllSubscribers);

export default router;

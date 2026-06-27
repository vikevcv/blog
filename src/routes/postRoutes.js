import express from 'express';
import {
    apiGetAllPosts,
    apiGetPostById,
    apiCreatePost,
    apiEditPost,
    apiDeletePost,
    apiIncrementViews,
    apiGetPostBySlug
} from '../controllers/postController.js';

const router = express.Router();

router.get('/', apiGetPostBySlug);
router.get('/all', apiGetAllPosts);
router.get('/:id', apiGetPostById);
router.post('/', apiCreatePost);
router.put('/:id', apiEditPost);
router.delete('/:id', apiDeletePost);
router.post('/:id/view', apiIncrementViews);

export default router;

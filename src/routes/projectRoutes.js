import express from 'express';
import {
    apiGetAllProjects,
    apiGetProjectById,
    apiCreateProject,
    apiUpdateProject,
    apiDeleteProject
} from '../controllers/projectController.js';

const router = express.Router();

router.get('/', apiGetAllProjects);
router.get('/:id', apiGetProjectById);
router.post('/', apiCreateProject);
router.put('/:id', apiUpdateProject);
router.delete('/:id', apiDeleteProject);

export default router;

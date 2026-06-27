import * as projectModel from '../models/projectModel.js';

export const apiGetAllProjects = async (req, res) => {
    try {
        const projects = await projectModel.getAllProjects();
        return res.status(200).json({ success: true, data: projects });
    } catch (error) {
        return res.status(500).json({ success: false, message: 'Lỗi server', error: error.message });
    }
};

export const apiGetProjectById = async (req, res) => {
    try {
        const projectId = req.params.id;
        const project = await projectModel.getProjectById(projectId);
        if (!project) {
            return res.status(404).json({ success: false, message: 'Dự án không tồn tại' });
        }
        return res.status(200).json({ success: true, data: project });
    } catch (error) {
        return res.status(500).json({ success: false, message: 'Lỗi server', error: error.message });
    }
};

export const apiCreateProject = async (req, res) => {
    try {
        const { title, description, technologies, image_url, github_url, demo_url } = req.body;
        if (!title) {
            return res.status(400).json({ success: false, message: 'Thiếu tiêu đề dự án' });
        }
        const result = await projectModel.createProject(title, description, technologies, image_url, github_url, demo_url);
        if (result && result.affectedRows > 0) {
            return res.status(201).json({ success: true, message: 'Tạo dự án thành công', projectId: result.insertId });
        }
        return res.status(400).json({ success: false, message: 'Không thể tạo dự án' });
    } catch (error) {
        return res.status(500).json({ success: false, message: 'Lỗi server', error: error.message });
    }
};

export const apiUpdateProject = async (req, res) => {
    try {
        const projectId = req.params.id;
        const { title, description, technologies, image_url, github_url, demo_url } = req.body;
        if (!title) {
            return res.status(400).json({ success: false, message: 'Thiếu tiêu đề dự án' });
        }
        const result = await projectModel.updateProject(projectId, title, description, technologies, image_url, github_url, demo_url);
        if (result && result.affectedRows > 0) {
            return res.status(200).json({ success: true, message: 'Cập nhật dự án thành công' });
        }
        return res.status(404).json({ success: false, message: 'Dự án không tồn tại' });
    } catch (error) {
        return res.status(500).json({ success: false, message: 'Lỗi server', error: error.message });
    }
};

export const apiDeleteProject = async (req, res) => {
    try {
        const projectId = req.params.id;
        const result = await projectModel.deleteProject(projectId);
        if (result && result.affectedRows > 0) {
            return res.status(200).json({ success: true, message: 'Xóa dự án thành công' });
        }
        return res.status(404).json({ success: false, message: 'Dự án không tồn tại' });
    } catch (error) {
        return res.status(500).json({ success: false, message: 'Lỗi server', error: error.message });
    }
};

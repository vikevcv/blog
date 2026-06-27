import * as postModel from '../models/postModel.js';

export const apiGetAllPosts = async (req, res) => {
    try {
        const posts = await postModel.getAllPosts();
        return res.status(200).json({ success: true, data: posts });
    } catch (error) {
        return res.status(500).json({ success: false, message: 'Lỗi server', error: error.message });
    }
};

export const apiGetPostById = async (req, res) => {
    try {
        const postId = req.params.id;
        const post = await postModel.getPostById(postId);
        if (!post) {
            return res.status(404).json({ success: false, message: 'Bài viết không tồn tại' });
        }
        return res.status(200).json({ success: true, data: post });
    } catch (error) {
        return res.status(500).json({ success: false, message: 'Lỗi server', error: error.message });
    }
};

export const apiGetPostBySlug = async (req, res) => {
    try {
        const { slug } = req.query;
        if (!slug) {
            return res.status(400).json({ success: false, message: 'Thiếu tham số slug' });
        }
        const posts = await postModel.getPostBySlug(slug);
        return res.status(200).json({ success: true, data: posts });
    } catch (error) {
        return res.status(500).json({ success: false, message: 'Lỗi server', error: error.message });
    }
};

export const apiCreatePost = async (req, res) => {
    try {
        const { title, summary, content, thumbnail } = req.body;
        if (!title || !content) {
            return res.status(400).json({ success: false, message: 'Thiếu tiêu đề hoặc nội dung bài viết' });
        }
        const result = await postModel.createPost(title, summary, content, thumbnail);
        if (result && result.affectedRows > 0) {
            return res.status(201).json({ success: true, message: 'Tạo bài viết thành công', postId: result.insertId });
        }
        return res.status(400).json({ success: false, message: 'Không thể tạo bài viết' });
    } catch (error) {
        return res.status(500).json({ success: false, message: 'Lỗi server', error: error.message });
    }
};

export const apiEditPost = async (req, res) => {
    try {
        const postId = req.params.id;
        const { title, summary, content, thumbnail } = req.body;
        if (!title || !content) {
            return res.status(400).json({ success: false, message: 'Thiếu tiêu đề hoặc nội dung bài viết' });
        }
        const result = await postModel.editPost(postId, title, summary, content, thumbnail);
        if (result && result.affectedRows > 0) {
            return res.status(200).json({ success: true, message: 'Cập nhật bài viết thành công' });
        }
        return res.status(404).json({ success: false, message: 'Bài viết không tồn tại' });
    } catch (error) {
        return res.status(500).json({ success: false, message: 'Lỗi server', error: error.message });
    }
};

export const apiDeletePost = async (req, res) => {
    try {
        const postId = req.params.id;
        const result = await postModel.deletePost(postId);
        if (result && result.affectedRows > 0) {
            return res.status(200).json({ success: true, message: 'Xóa bài viết thành công' });
        }
        return res.status(404).json({ success: false, message: 'Bài viết không tồn tại' });
    } catch (error) {
        return res.status(500).json({ success: false, message: 'Lỗi server', error: error.message });
    }
};

export const apiIncrementViews = async (req, res) => {
    try {
        const postId = req.params.id;
        const post = await postModel.getPostById(postId);
        if (!post) {
            return res.status(404).json({ success: false, message: 'Bài viết không tồn tại' });
        }
        await postModel.incrementViews(postId);
        return res.status(200).json({ success: true, message: 'Tăng lượt xem thành công' });
    } catch (error) {
        return res.status(500).json({ success: false, message: 'Lỗi server', error: error.message });
    }
};

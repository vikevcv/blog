import * as aboutModel from '../models/aboutModel.js';

export const apiGetAbout = async (req, res) => {
    try {
        const aboutInfo = await aboutModel.getAbout();
        if (!aboutInfo) {
            return res.status(404).json({ success: false, message: 'Không tìm thấy thông tin' });
        }
        const skillsArray = aboutInfo.skills.split(',').map(skill => skill.trim());
        return res.status(200).json({ success: true, data: { ...aboutInfo, skills: skillsArray } });
    } catch (error) {
        return res.status(500).json({ success: false, message: 'Lỗi server', error: error.message });
    }
};

export const apiEditAbout = async (req, res) => {
    try {
        const { fullname, title, bio, skills, avatar_url } = req.body;
        const result = await aboutModel.editAbout(fullname, title, bio, skills, avatar_url);
        if (result && result.affectedRows > 0) {
            return res.status(200).json({ success: true, message: 'Cập nhật thông tin thành công' });
        }
        return res.status(404).json({ success: false, message: 'Cập nhật thông tin thất bại' });
    } catch (error) {
        return res.status(500).json({ success: false, message: 'Lỗi server', error: error.message });
    }
};

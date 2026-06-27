import * as darkModeModel from '../models/darkModeModel.js';

export const apiGetDarkMode = async (req, res) => {
    try {
        const darkMode = await darkModeModel.getDarkMode();
        return res.status(200).json({ success: true, data: { darkMode } });
    } catch (error) {
        return res.status(500).json({ success: false, message: 'Lỗi server', error: error.message });
    }
};

export const apiToggleDarkMode = async (req, res) => {
    try {
        const newValue = await darkModeModel.toggleDarkMode();
        return res.status(200).json({ success: true, data: { darkMode: newValue }, message: 'Đã chuyển đổi chế độ DarkMode' });
    } catch (error) {
        return res.status(500).json({ success: false, message: 'Lỗi server', error: error.message });
    }
};

import * as newsletterModel from '../models/newsletterModel.js';

export const apiSubscribe = async (req, res) => {
    try {
        const { email } = req.body;
        if (!email) {
            return res.status(400).json({ success: false, message: 'Thiếu email' });
        }
        const result = await newsletterModel.subscribe(email);
        return res.status(200).json({ success: true, message: 'Đăng ký nhận tin thành công' });
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({ success: false, message: 'Email đã tồn tại' });
        }
        return res.status(500).json({ success: false, message: 'Lỗi server', error: error.message });
    }
};

export const apiUnsubscribe = async (req, res) => {
    try {
        const { email } = req.body;
        if (!email) {
            return res.status(400).json({ success: false, message: 'Thiếu email' });
        }
        const subscriber = await newsletterModel.getSubscriberByEmail(email);
        if (!subscriber) {
            return res.status(404).json({ success: false, message: 'Email không tồn tại' });
        }
        await newsletterModel.unsubscribe(email);
        return res.status(200).json({ success: true, message: 'Hủy đăng ký nhận tin thành công' });
    } catch (error) {
        return res.status(500).json({ success: false, message: 'Lỗi server', error: error.message });
    }
};

export const apiGetAllSubscribers = async (req, res) => {
    try {
        const subscribers = await newsletterModel.getAllSubscribers();
        return res.status(200).json({ success: true, data: subscribers });
    } catch (error) {
        return res.status(500).json({ success: false, message: 'Lỗi server', error: error.message });
    }
};

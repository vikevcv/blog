export const notFoundMiddleware = (req, res) => {
    if (req.originalUrl.startsWith('/api')) {
        return res.status(404).json({ success: false, message: 'API endpoint không tồn tại' });
    }
    return res.status(404).json({ success: false, message: 'Trang không tồn tại' });
};

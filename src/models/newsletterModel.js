import pool from '../config/db.js';

export const subscribe = async (email) => {
    const [result] = await pool.execute(
        'INSERT INTO newsletters (email) VALUES (?) ON DUPLICATE KEY UPDATE status = 1',
        [email]
    );
    return result;
};

export const unsubscribe = async (email) => {
    const [result] = await pool.execute(
        'UPDATE newsletters SET status = 0 WHERE email = ?',
        [email]
    );
    return result;
};

export const getAllSubscribers = async () => {
    const [rows] = await pool.execute('SELECT id, email, subscribed_at, status FROM newsletters');
    return rows;
};

export const getSubscriberByEmail = async (email) => {
    const [rows] = await pool.execute('SELECT * FROM newsletters WHERE email = ?', [email]);
    return rows[0];
};

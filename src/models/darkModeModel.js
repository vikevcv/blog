import pool from '../config/db.js';

export const getDarkMode = async () => {
    const [rows] = await pool.execute(
        "SELECT setting_value FROM settings WHERE setting_key = 'dark_mode'"
    );
    return rows[0] ? rows[0].setting_value === 'true' : false;
};

export const toggleDarkMode = async () => {
    const current = await getDarkMode();
    const newValue = current ? 'false' : 'true';
    await pool.execute(
        "UPDATE settings SET setting_value = ? WHERE setting_key = 'dark_mode'",
        [newValue]
    );
    return newValue === 'true';
};

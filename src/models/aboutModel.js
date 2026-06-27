import pool from '../config/db.js';

export const getAbout = async () => {
    const [rows] = await pool.query('SELECT * FROM about_me');
    return rows[0];
}

export const editAbout = async (fullname, title, bio, skills, avatar_url) => {
    const [result] = await pool.execute(
        'UPDATE about_me SET fullname = ?, title = ?, bio = ?, skills = ?, avatar_url = ?',
        [fullname, title, bio, skills, avatar_url]
    );
    return result;
}


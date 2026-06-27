import pool from '../config/db.js';

const generateSlug = (title) => {
    return title
        .toLowerCase()
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .replace(/[^\w ]+/g, '')
        .replace(/ +/g, '-');
};

export const getAllPosts = async () => {
    const [rows] = await pool.execute('SELECT * FROM posts');
    return rows;
};

export const getPostById = async (id) => {
    const [rows] = await pool.execute('SELECT * FROM posts WHERE id = ?', [id]);
    return rows[0];
};

export const getPostBySlug = async (slug) => {
    const [rows] = await pool.execute('SELECT * FROM posts WHERE slug LIKE ?', [`%${slug}%`]);
    return rows;
};

export const createPost = async (title, summary, content, thumbnail) => {
    const slug = generateSlug(title);
    const [result] = await pool.execute(
        'INSERT INTO posts (title, slug, summary, content, thumbnail) VALUES (?, ?, ?, ?, ?)',
        [title, slug, summary, content, thumbnail]
    );
    return result;
};

export const deletePost = async (id) => {
    const [result] = await pool.execute('DELETE FROM posts WHERE id = ?', [id]);
    return result;
};

export const editPost = async (id, title, summary, content, thumbnail) => {
    const slug = generateSlug(title);
    const [result] = await pool.execute(
        'UPDATE posts SET title = ?, slug = ?, summary = ?, content = ?, thumbnail = ? WHERE id = ?',
        [title, slug, summary, content, thumbnail, id]
    );
    return result;
};

export const incrementViews = async (id) => {
    const [result] = await pool.execute(
        'UPDATE posts SET views = views + 1 WHERE id = ?',
        [id]
    );
    return result;
};

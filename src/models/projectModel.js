import pool from '../config/db.js';

export const getAllProjects = async () => {
    const [rows] = await pool.execute('SELECT * FROM projects');
    return rows;
};

export const getProjectById = async (id) => {
    const [rows] = await pool.execute('SELECT * FROM projects WHERE id = ?', [id]);
    return rows[0];
};

export const createProject = async (title, description, technologies, image_url, github_url, demo_url) => {
    const [result] = await pool.execute(
        'INSERT INTO projects (title, description, technologies, image_url, github_url, demo_url) VALUES (?, ?, ?, ?, ?, ?)',
        [title, description, technologies, image_url || null, github_url || null, demo_url || null]
    );
    return result;
};

export const updateProject = async (id, title, description, technologies, image_url, github_url, demo_url) => {
    const [result] = await pool.execute(
        'UPDATE projects SET title = ?, description = ?, technologies = ?, image_url = ?, github_url = ?, demo_url = ? WHERE id = ?',
        [title, description, technologies, image_url, github_url, demo_url, id]
    );
    return result;
};

export const deleteProject = async (id) => {
    const [result] = await pool.execute('DELETE FROM projects WHERE id = ?', [id]);
    return result;
};

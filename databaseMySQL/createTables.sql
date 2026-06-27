-- TRANG ABOUT (Lưu thông tin cá nhân)

CREATE TABLE IF NOT EXISTS about_me (
    id INT AUTO_INCREMENT PRIMARY KEY,
    fullname VARCHAR(100) NOT NULL,
    title VARCHAR(200),                
    bio TEXT,                         
    skills TEXT,                       
    avatar_url VARCHAR(255),
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- TRANG BLOG & DETAIL BLOG (Quản lý bài viết)
-- Bảng lưu danh mục/thẻ (Tags như: Software Development, JavaScript, Tools...)
CREATE TABLE IF NOT EXISTS tags (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE,
    slug VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS posts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL UNIQUE,
    summary TEXT,                      
    content LONGTEXT,                  
    thumbnail VARCHAR(255),           
    views INT DEFAULT 0,              
    published_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Bảng trung gian Post_Tags (Mối quan hệ Nhiều - Nhiều: 1 bài viết có nhiều tags, 1 tag có nhiều bài viết)
CREATE TABLE IF NOT EXISTS post_tags (
    post_id INT,
    tag_id INT,
    PRIMARY KEY (post_id, tag_id),
    FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE,
    FOREIGN KEY (tag_id) REFERENCES tags(id) ON DELETE CASCADE
);

-- TRANG PROJECTS (Quản lý các dự án cá nhân)
CREATE TABLE IF NOT EXISTS projects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,                 
    technologies VARCHAR(255),       
    image_url VARCHAR(255),           
    github_url VARCHAR(255),         
    demo_url VARCHAR(255),          
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- TRANG NEWSLETTER (Lưu danh sách email đăng ký nhận tin)
CREATE TABLE IF NOT EXISTS newsletters (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(150) NOT NULL UNIQUE,
    subscribed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status TINYINT DEFAULT 1          
);

-- BẢNG CÀI ĐẶT (DarkMode,...)
CREATE TABLE IF NOT EXISTS settings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    setting_key VARCHAR(50) NOT NULL UNIQUE,
    setting_value TEXT
);

INSERT INTO settings (setting_key, setting_value) VALUES ('dark_mode', 'false')
ON DUPLICATE KEY UPDATE setting_key = setting_key;
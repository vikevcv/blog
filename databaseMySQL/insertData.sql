INSERT INTO about_me (fullname, title, bio, skills, avatar_url) VALUES 
('Hoa Vĩ Khang', 'IT Student & Backend Developer', 'Đang là sinh viên CNTT năm 2 chuyên tâm học về thiết kế hệ thống, Operating Systems và lập trình Backend với Java, NodeJS.', 'Java, Swing, Hibernate, NodeJS, Express, MySQL, RESTful API', '/images/avatar.jpg');

-- Dữ liệu mẫu cho Tags
INSERT INTO tags (name, slug) VALUES 
('Software Development', 'software-development'),
('JavaScript', 'javascript'),
('Tools', 'tools'),
('Podcasts', 'podcasts');

-- Dữ liệu mẫu cho Posts
INSERT INTO posts (title, slug, summary, content, thumbnail, views) VALUES 
('Our top 10 Javascript frameworks to use', 'top-10-js-frameworks', 'Một bài viết tổng hợp sâu sắc về 10 thư viện và framework JavaScript phổ biến nhất hiện nay như React, Vue, Angular...', '<p>Đây là nội dung chi tiết của bài viết top 10 Javascript frameworks...</p>', '/images/js-frameworks.png', 124),
('Podcast: Creating a better CX Community', 'podcast-creating-better-cx-community', 'Lắng nghe cuộc trò chuyện cùng các chuyên gia về cách xây dựng và tối ưu hóa trải nghiệm khách hàng trong kỷ nguyên số.', '<p>Đây là nội dung chi tiết của bài viết về Podcast CX Community...</p>', '/images/podcast-cx.png', 85);

-- Gán Tag cho Bài viết 
-- Bài viết 1 (top-10-js-frameworks) có tag JavaScript (id: 2) và Software Development (id: 1)
INSERT INTO post_tags (post_id, tag_id) VALUES (1, 1), (1, 2);
-- Bài viết 2 (podcast-cx) có tag Podcasts (id: 4)
INSERT INTO post_tags (post_id, tag_id) VALUES (2, 4);

-- Dữ liệu mẫu cho Projects
INSERT INTO projects (title, description, technologies, github_url) VALUES 
('Badminton Court Management', 'Ứng dụng desktop quản lý sân cầu lông, đặt lịch, tính tiền tự động dựa trên thời gian thực chơi.', 'Java, Swing, Hibernate, MySQL', 'https://github.com/example/badminton-management'),
('Screen Translator Tool', 'Công cụ dịch màn hình trực tiếp bằng Python sử dụng công nghệ nhận diện chữ viết OCR Tesseract.', 'Python, OCR Tesseract, Translation API', 'https://github.com/example/screen-translator');
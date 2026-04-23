-- Goyal Rolling Shutters — Reviews table
-- Run this once in phpMyAdmin or via MySQL CLI

CREATE TABLE IF NOT EXISTS reviews (
    id          INT UNSIGNED    NOT NULL AUTO_INCREMENT,
    name        VARCHAR(60)     NOT NULL,
    business    VARCHAR(80)     NOT NULL DEFAULT '',
    rating      TINYINT         NOT NULL CHECK (rating BETWEEN 1 AND 5),
    review_text TEXT            NOT NULL,
    initials    VARCHAR(2)      NOT NULL DEFAULT '',
    status      ENUM('approved','pending','rejected') NOT NULL DEFAULT 'approved',
    created_at  DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    INDEX idx_status_date (status, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Seed the three original reviews
INSERT INTO reviews (name, business, rating, review_text, initials) VALUES
('Rajesh Kumar',  'Electronics Store · Chandni Chowk', 5, '"Goyal\'s team was here for 4 hours. The shutter has been working perfectly for 2 years. Zero issues, zero maintenance. Best investment for my shop."', 'RK'),
('Priya Saxena',  'Fashion Boutique · Vasant Kunj',    5, '"My old shutter kept jamming — ₹8,000+ in repairs. Now with the motorized shutter I just press a button. Paid for itself in under a year."',   'PS'),
('Amit Patel',    'Warehouse Manager · Indraprastha',  5, '"Needed industrial shutters for 3 loading bays. Goyal delivered on time, on budget. Installed Saturday — didn\'t disrupt operations. 3 years, still solid."', 'AP');

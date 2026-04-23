<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(204); exit; }

// ── DB CONFIG — fill in your Hostinger credentials ────────────
define('DB_HOST', 'localhost');
define('DB_NAME', 'u826379961_grs_reviews');
define('DB_USER', 'u826379961_grs_user');
define('DB_PASS', 'Grs@2026');
define('DB_CHARSET', 'utf8mb4');

function getDB(): PDO {
    static $pdo = null;
    if ($pdo === null) {
        $dsn = 'mysql:host=' . DB_HOST . ';dbname=' . DB_NAME . ';charset=' . DB_CHARSET;
        $pdo = new PDO($dsn, DB_USER, DB_PASS, [
            PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        ]);
    }
    return $pdo;
}

// ── GET: return approved reviews ──────────────────────────────
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    try {
        $stmt = getDB()->prepare(
            'SELECT name, business, rating, review_text, initials
             FROM reviews
             WHERE status = "approved"
             ORDER BY created_at DESC
             LIMIT 50'
        );
        $stmt->execute();
        echo json_encode($stmt->fetchAll());
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(['error' => 'Could not load reviews.']);
    }
    exit;
}

// ── POST: submit a new review ─────────────────────────────────
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);

    $name    = trim($input['name']        ?? '');
    $biz     = trim($input['business']    ?? '');
    $text    = trim($input['review_text'] ?? '');
    $rating  = (int)($input['rating']     ?? 0);
    $initials = strtoupper(substr(trim($input['initials'] ?? ''), 0, 2));

    if (!$name || !$text || $rating < 1 || $rating > 5) {
        http_response_code(400);
        echo json_encode(['error' => 'Name, review text, and a valid rating (1–5) are required.']);
        exit;
    }

    if (mb_strlen($name) > 60 || mb_strlen($biz) > 80 || mb_strlen($text) > 520) {
        http_response_code(400);
        echo json_encode(['error' => 'Input exceeds maximum allowed length.']);
        exit;
    }

    try {
        $stmt = getDB()->prepare(
            'INSERT INTO reviews (name, business, rating, review_text, initials, status)
             VALUES (:name, :business, :rating, :review_text, :initials, "approved")'
        );
        $stmt->execute([
            ':name'        => $name,
            ':business'    => $biz,
            ':rating'      => $rating,
            ':review_text' => $text,
            ':initials'    => $initials ?: strtoupper(substr($name, 0, 1)),
        ]);
        echo json_encode(['success' => true]);
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(['error' => 'Could not save review. Please try again.']);
    }
    exit;
}

http_response_code(405);
echo json_encode(['error' => 'Method not allowed.']);

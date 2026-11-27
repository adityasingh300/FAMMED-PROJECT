<?php
/**
 * Hardened contact form handler with prepared statements and env-driven DB config.
 */

header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Method not allowed.']);
    exit;
}

$name  = trim($_POST['name'] ?? '');
$email = trim($_POST['email'] ?? '');
$phone = trim($_POST['phone'] ?? '');
$about = trim($_POST['about'] ?? ($_POST['comments'] ?? ''));

if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || $about === '') {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Valid name, email, and message are required.']);
    exit;
}

$server   = getenv('DB_HOST') ?: 'localhost';
$username = getenv('DB_USER') ?: 'root';
$password = getenv('DB_PASS') ?: '';
$database = getenv('DB_NAME') ?: 'famedd';

$con = @mysqli_connect($server, $username, $password, $database);
if (!$con) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'error' => 'Database connection failed: ' . mysqli_connect_error(),
    ]);
    exit;
}

$stmt = $con->prepare(
    'INSERT INTO `trip` (`name`, `email`, `phone`, `about`, `date`) VALUES (?, ?, ?, ?, CURRENT_TIMESTAMP())'
);

if (!$stmt) {
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => 'Failed to prepare query: ' . $con->error]);
    $con->close();
    exit;
}

$stmt->bind_param('ssss', $name, $email, $phone, $about);

if ($stmt->execute()) {
    echo json_encode(['success' => true, 'message' => 'Inquiry saved successfully.']);
} else {
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => 'Insert failed: ' . $stmt->error]);
}

$stmt->close();
$con->close();

<?php
require_once __DIR__ . '/env.php';

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

if (($_SESSION['auth'] ?? null) !== md5(AUTH_PASSWORD)) {
    http_response_code(401);
    exit('LOGIN_ERROR');
}

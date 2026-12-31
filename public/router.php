<?php
/**
 * Router for PHP's built-in server (local development only).
 *
 * Emulates the public .htaccess rules so `php -S 127.0.0.1:8080 public/router.php`
 * behaves like Apache/LiteSpeed on cPanel. Not used in production.
 */

declare(strict_types=1);

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$uri = (string) ($_SERVER['REQUEST_URI'] ?? '/');
$path = rawurldecode((string) parse_url($uri, PHP_URL_PATH));
$path = '/' . ltrim($path, '/');
$docRoot = __DIR__;

$isStatic = static function (string $file): bool {
    $ext = strtolower(pathinfo($file, PATHINFO_EXTENSION));
    return $ext !== 'php' && $ext !== 'phtml' && $ext !== 'phar';
};

// 1. Real files and directories are served directly (PHP files execute normally).
$candidate = realpath($docRoot . $path);
if ($candidate !== false && str_starts_with($candidate, realpath($docRoot))) {
    if (is_file($candidate)) {
        if ($isStatic($candidate)) {
            return false; // let the built-in server stream it
        }
        return false; // PHP files are executed by the server
    }
    if (is_dir($candidate)) {
        if (substr($path, -1) !== '/') {
            header('Location: ' . $path . '/', true, 301);
            exit;
        }
        $index = $candidate . DIRECTORY_SEPARATOR . 'index.php';
        if (is_file($index)) {
            if (basename($candidate) === 'admin') {
                // Serve /admin/ through its front controller without changing the URL.
                $_SERVER['SCRIPT_NAME'] = '/admin/index.php';
                $_SERVER['SCRIPT_FILENAME'] = $index;
                require $index;
                exit;
            }
            return false;
        }
    }
}

// 2. Friendly URL rewrites (mirrors public/.htaccess).
$base = $docRoot;

if (preg_match('#^/(en|fa)/?$#', $path, $m)) {
    $_GET['lang'] = $m[1];
    $_SERVER['SCRIPT_NAME'] = '/index.php';
    require $base . '/index.php';
    exit;
}
if (preg_match('#^/(en|fa)/projects/([a-zA-Z0-9\-]+)/?$#', $path, $m)) {
    $_GET['lang'] = $m[1];
    $_GET['project'] = $m[2];
    $_SERVER['SCRIPT_NAME'] = '/index.php';
    require $base . '/index.php';
    exit;
}
if (preg_match('#^/projects/([a-zA-Z0-9\-]+)/?$#', $path, $m)) {
    $_GET['project'] = $m[1];
    $_SERVER['SCRIPT_NAME'] = '/index.php';
    require $base . '/index.php';
    exit;
}
if ($path === '/robots.txt') {
    $_SERVER['SCRIPT_NAME'] = '/robots.php';
    require $base . '/robots.php';
    exit;
}
if ($path === '/sitemap.xml') {
    $_SERVER['SCRIPT_NAME'] = '/sitemap.php';
    require $base . '/sitemap.php';
    exit;
}
if ($path === '/' || $path === '/index.php') {
    $_SERVER['SCRIPT_NAME'] = '/index.php';
    require $base . '/index.php';
    exit;
}

// Block private folders if someone points the docroot at the project root.
if (preg_match('#^/(app|database|resources|scripts)(/|$)#', $path)) {
    http_response_code(403);
    header('Content-Type: text/plain; charset=utf-8');
    echo 'Forbidden';
    exit;
}

// 3. Anything else is a 404 rendered by 404.php.
http_response_code(404);
$_SERVER['SCRIPT_NAME'] = '/404.php';
require $base . '/404.php';

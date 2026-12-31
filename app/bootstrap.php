<?php
declare(strict_types=1);

/**
 * WebMirza Little Universe — application bootstrap.
 * No Composer, no framework, no Node on the server.
 */

define('APP_PATH', __DIR__);
if (!defined('WM_PUBLIC_PATH')) {
    define('WM_PUBLIC_PATH', dirname(__DIR__) . '/public');
}
define('WM_STORAGE_PATH', APP_PATH . '/storage');
define('APP_VERSION', '1.0.0');

spl_autoload_register(static function (string $class): void {
    $prefix = 'App\\';
    if (!str_starts_with($class, $prefix)) {
        return;
    }
    $relative = substr($class, strlen($prefix));
    $file = APP_PATH . '/src/' . str_replace('\\', '/', $relative) . '.php';
    if (is_file($file)) {
        require $file;
    }
});

require APP_PATH . '/helpers.php';

$configFile = APP_PATH . '/config.php';
$lockFile = APP_PATH . '/installed.lock';

if (!is_file($configFile) || !is_file($lockFile)) {
    if (is_file(WM_PUBLIC_PATH . '/install.php')) {
        header('Location: /install.php', true, 302);
        exit;
    }
    http_response_code(503);
    header('Content-Type: text/plain; charset=utf-8');
    echo "WebMirza is not installed yet. Create app/config.php and import database/schema.sql.";
    exit;
}

/** @var array<string,mixed> $wm_config */
$wm_config = require $configFile;
$GLOBALS['wm_config'] = $wm_config;

date_default_timezone_set((string) ($wm_config['timezone'] ?? 'Asia/Tehran'));

$debug = (bool) ($wm_config['debug'] ?? false);
error_reporting(E_ALL);
ini_set('display_errors', $debug ? '1' : '0');
ini_set('log_errors', '1');
if (!is_dir(WM_STORAGE_PATH . '/logs')) {
    @mkdir(WM_STORAGE_PATH . '/logs', 0775, true);
}
ini_set('error_log', WM_STORAGE_PATH . '/logs/php-error.log');

if (!is_dir(WM_STORAGE_PATH . '/sessions')) {
    @mkdir(WM_STORAGE_PATH . '/sessions', 0775, true);
}
if (is_dir(WM_STORAGE_PATH . '/sessions') && is_writable(WM_STORAGE_PATH . '/sessions')) {
    session_save_path(WM_STORAGE_PATH . '/sessions');
}

if (session_status() !== PHP_SESSION_ACTIVE) {
    session_name('wm_session');
    session_set_cookie_params([
        'lifetime' => 0,
        'path' => '/',
        'secure' => is_https(),
        'httponly' => true,
        'samesite' => 'Lax',
    ]);
    ini_set('session.use_strict_mode', '1');
    session_start();
}

// Sensible security headers for every dynamic response.
if (!headers_sent()) {
    header('X-Content-Type-Options: nosniff');
    header('X-Frame-Options: SAMEORIGIN');
    header('Referrer-Policy: strict-origin-when-cross-origin');
    header('Permissions-Policy: camera=(), microphone=(), geolocation=()');
}

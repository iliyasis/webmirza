<?php
declare(strict_types=1);

use App\Security;

/**
 * Read a config value using dot notation.
 */
function config(?string $key = null, mixed $default = null): mixed
{
    $config = $GLOBALS['wm_config'] ?? [];
    if ($key === null) {
        return $config;
    }
    foreach (explode('.', $key) as $segment) {
        if (!is_array($config) || !array_key_exists($segment, $config)) {
            return $default;
        }
        $config = $config[$segment];
    }
    return $config;
}

function e(mixed $value): string
{
    return htmlspecialchars((string) $value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

/**
 * Pick a localized string from a bilingual field.
 * Falls back to English when the locale is empty.
 */
function loc(mixed $field, ?string $locale = null, string $fallback = ''): string
{
    if (is_string($field)) {
        return $field !== '' ? $field : $fallback;
    }
    if (!is_array($field)) {
        return $fallback;
    }
    $locale = $locale ?? ($GLOBALS['wm_locale'] ?? 'en');
    $value = $field[$locale] ?? '';
    if (is_string($value) && trim($value) !== '') {
        return $value;
    }
    $en = $field['en'] ?? '';
    return is_string($en) && $en !== '' ? $en : $fallback;
}

/**
 * Pick a localized value without English fallback (useful for optional labels).
 */
function loc_raw(mixed $field, ?string $locale = null): string
{
    $locale = $locale ?? ($GLOBALS['wm_locale'] ?? 'en');
    if (is_array($field)) {
        $v = $field[$locale] ?? '';
        return is_string($v) ? $v : '';
    }
    return is_string($field) ? $field : '';
}

function is_https(): bool
{
    if (!empty($_SERVER['HTTPS']) && strtolower((string) $_SERVER['HTTPS']) !== 'off') {
        return true;
    }
    if (strtolower((string) ($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '')) === 'https') {
        return true;
    }
    return (int) ($_SERVER['SERVER_PORT'] ?? 0) === 443;
}

function base_url(): string
{
    $url = (string) config('app_url', '');
    if ($url === '') {
        $scheme = is_https() ? 'https' : 'http';
        $host = $_SERVER['HTTP_HOST'] ?? 'localhost';
        $url = $scheme . '://' . $host;
    }
    return rtrim($url, '/');
}

function url(string $path = ''): string
{
    if (preg_match('#^(https?:)?//#i', $path) || str_starts_with($path, 'mailto:') || str_starts_with($path, 'tel:') || str_starts_with($path, '#')) {
        return $path;
    }
    return base_url() . '/' . ltrim($path, '/');
}

/**
 * Versioned URL for first-party static assets.
 */
function asset(string $path): string
{
    $path = '/' . ltrim($path, '/');
    if (preg_match('#^(https?:)?//#i', $path)) {
        return $path;
    }
    $file = WM_PUBLIC_PATH . $path;
    $version = is_file($file) ? (string) filemtime($file) : null;
    return url($path) . ($version ? '?v=' . $version : '');
}

/**
 * Public URL for an uploaded or bundled media path stored in content.
 */
function media_url(string $path): string
{
    if ($path === '') {
        return '';
    }
    if (preg_match('#^(https?:)?//#i', $path) || str_starts_with($path, '/')) {
        return $path;
    }
    return '/' . ltrim($path, '/');
}

function redirect(string $path, int $code = 302): never
{
    $location = preg_match('#^https?://#i', $path) ? $path : url($path);
    header('Location: ' . $location, true, $code);
    exit;
}

function flash_set(string $key, mixed $value): void
{
    $_SESSION['_flash'][$key] = $value;
}

function flash_get(string $key, mixed $default = null): mixed
{
    if (!isset($_SESSION['_flash']) || !array_key_exists($key, $_SESSION['_flash'])) {
        return $default;
    }
    $value = $_SESSION['_flash'][$key];
    unset($_SESSION['_flash'][$key]);
    return $value;
}

function csrf_token(): string
{
    return Security::csrfToken();
}

function csrf_field(): string
{
    return '<input type="hidden" name="_token" value="' . e(csrf_token()) . '">';
}

function icon(string $name, string $class = ''): string
{
    static $icons = null;
    if ($icons === null) {
        $icons = require APP_PATH . '/icons.php';
    }
    $body = $icons[$name] ?? $icons['sparkles'];
    $classAttr = $class !== '' ? ' class="' . e($class) . '"' : '';
    return '<svg' . $classAttr . ' viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' . $body . '</svg>';
}

function str_slug(string $text, string $fallback = 'item'): string
{
    $text = trim(mb_strtolower($text));
    if (function_exists('iconv')) {
        $converted = @iconv('UTF-8', 'ASCII//TRANSLIT//IGNORE', $text);
        if ($converted !== false) {
            $text = strtolower($converted);
        }
    }
    $text = preg_replace('/[^a-z0-9]+/', '-', $text) ?? '';
    $text = trim($text, '-');
    if ($text === '') {
        $text = $fallback . '-' . bin2hex(random_bytes(2));
    }
    return $text;
}

function random_id(string $prefix = ''): string
{
    return $prefix . bin2hex(random_bytes(5));
}

function admin_url(string $page = 'dashboard', array $params = []): string
{
    $params = array_merge(['page' => $page], $params);
    return url('/admin/?' . http_build_query($params));
}

/**
 * URL of the public site in a given locale.
 */
function public_url(string $locale = 'en', string $path = ''): string
{
    $path = ltrim($path, '/');
    $prefix = $locale === 'fa' ? 'fa/' : '';
    return url('/' . $prefix . $path);
}

function public_project_url(string $locale, string $slug): string
{
    return public_url($locale, 'projects/' . rawurlencode($slug));
}

function format_dt(?string $datetime, string $format = 'Y-m-d H:i'): string
{
    if (!$datetime) {
        return '—';
    }
    $ts = strtotime($datetime);
    return $ts ? date($format, $ts) : $datetime;
}

function client_ip(): string
{
    return (string) ($_SERVER['REMOTE_ADDR'] ?? '0.0.0.0');
}

/**
 * Collect zipped repeater rows from POSTed parallel arrays.
 *
 * @param array<string,mixed> $source
 * @param array<int,string> $keys
 * @return array<int,array<string,string>>
 */
function collect_rows(array $source, array $keys): array
{
    $counts = [];
    foreach ($keys as $key) {
        $col = $source[$key] ?? [];
        $counts[$key] = is_array($col) ? count($col) : 0;
    }
    $max = $counts ? max($counts) : 0;
    $rows = [];
    for ($i = 0; $i < $max; $i++) {
        $row = [];
        foreach ($keys as $key) {
            $col = $source[$key] ?? [];
            $value = is_array($col) ? ($col[$i] ?? '') : '';
            $row[$key] = is_string($value) ? trim($value) : '';
        }
        $rows[] = $row;
    }
    return $rows;
}

function valid_http_url(string $url): bool
{
    if ($url === '') {
        return true;
    }
    if (str_starts_with($url, '/') && !str_starts_with($url, '//')) {
        return true;
    }
    if (!filter_var($url, FILTER_VALIDATE_URL)) {
        return false;
    }
    $scheme = strtolower((string) parse_url($url, PHP_URL_SCHEME));
    return in_array($scheme, ['http', 'https', 'mailto', 'tel'], true);
}

function str_limit(string $text, int $limit = 150): string
{
    $text = trim(preg_replace('/\s+/u', ' ', $text) ?? '');
    if (mb_strlen($text) <= $limit) {
        return $text;
    }
    return rtrim(mb_substr($text, 0, $limit - 1)) . '…';
}

/**
 * Split plain text into paragraphs. Content is always escaped before output.
 *
 * @return array<int,string>
 */
function paragraphs(string $text): array
{
    $parts = preg_split('/\R{2,}/u', trim($text)) ?: [];
    return array_values(array_filter(array_map('trim', $parts), static fn ($p) => $p !== ''));
}

function ui(string $key, ?string $locale = null): string
{
    static $strings = null;
    if ($strings === null) {
        $strings = require APP_PATH . '/ui-strings.php';
    }
    $locale = $locale ?? ($GLOBALS['wm_locale'] ?? 'en');
    $value = $strings[$key][$locale] ?? $strings[$key]['en'] ?? $key;
    return is_string($value) ? $value : $key;
}

/**
 * Validate and normalise an uploaded image file, resizing when needed.
 * Kept here so both admin and installer-free flows can share the rules.
 */
/**
 * Render a PHP view from app/views and return its HTML.
 *
 * @param array<string,mixed> $vars
 */
function render_view(string $name, array $vars = []): string
{
    $file = APP_PATH . '/views/' . $name . '.php';
    if (!is_file($file)) {
        throw new RuntimeException('View not found: ' . $name);
    }
    extract($vars, EXTR_SKIP);
    ob_start();
    include $file;
    return (string) ob_get_clean();
}

function ini_bytes(string $value): int
{
    $value = trim($value);
    if ($value === '') {
        return 0;
    }
    $unit = strtolower($value[strlen($value) - 1]);
    $num = (int) $value;
    return match ($unit) {
        'g' => $num * 1024 * 1024 * 1024,
        'm' => $num * 1024 * 1024,
        'k' => $num * 1024,
        default => $num,
    };
}

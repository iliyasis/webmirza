<?php
declare(strict_types=1);

define('WM_PUBLIC_PATH', __DIR__);
require dirname(__DIR__) . '/app/bootstrap.php';

$locale = (($_GET['lang'] ?? '') === 'fa') ? 'fa' : 'en';
$GLOBALS['wm_locale'] = $locale;

http_response_code(404);
header('Content-Type: text/html; charset=utf-8');
echo render_view('not-found', ['locale' => $locale]);

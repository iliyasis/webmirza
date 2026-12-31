<?php
declare(strict_types=1);

define('WM_PUBLIC_PATH', __DIR__);

require dirname(__DIR__) . '/app/bootstrap.php';

use App\Auth;
use App\Content;
use App\ContentRepository;
use App\Database;
use App\Security;

$locale = (($_GET['lang'] ?? '') === 'fa') ? 'fa' : 'en';
$GLOBALS['wm_locale'] = $locale;

try {
    $pdo = Database::pdo();
    $repo = new ContentRepository($pdo);
    $isPreview = (($_GET['preview'] ?? '') === '1') && Auth::check();
    $data = $isPreview ? $repo->draft() : $repo->published();
} catch (Throwable $e) {
    error_log('[public] ' . $e->getMessage());
    http_response_code(503);
    header('Content-Type: text/html; charset=utf-8');
    echo render_view('error', [
        'status' => 503,
        'detail' => config('debug', false) ? $e->getMessage() : null,
    ]);
    exit;
}

$projectSlug = isset($_GET['project']) && is_string($_GET['project']) ? trim($_GET['project']) : '';
$project = null;
if ($projectSlug !== '') {
    $project = Content::findVisibleProject($data, $projectSlug);
    if ($project === null) {
        http_response_code(404);
        header('Content-Type: text/html; charset=utf-8');
        echo render_view('not-found', ['locale' => $locale]);
        exit;
    }
}

/** @var array<string,array{en:string,fa:string}> $allUi */
$allUi = require APP_PATH . '/ui-strings.php';
$ui = [];
foreach ($allUi as $key => $variants) {
    $ui[$key] = $variants[$locale] ?? $variants['en'];
}

$contactToken = Security::formToken(time());
$payload = Content::frontendPayload($data, $locale, $ui, $contactToken, $project['slug'] ?? '');

// Used by fallback contact form and preview controls.
$contactTokenForForm = $contactToken;
$contactStatus = isset($_GET['contact']) ? (string) $_GET['contact'] : '';
$contactReason = isset($_GET['reason']) ? (string) $_GET['reason'] : '';

echo render_view('site', [
    'data' => $data,
    'project' => $project,
    'projectSlug' => $projectSlug,
    'locale' => $locale,
    'payload' => $payload,
    'uiAll' => $allUi,
    'isPreview' => $isPreview,
    'contactToken' => $contactTokenForForm,
    'contactStatus' => $contactStatus,
    'contactReason' => $contactReason,
]);

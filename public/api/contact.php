<?php
declare(strict_types=1);

define('WM_PUBLIC_PATH', dirname(__DIR__));

require dirname(__DIR__) . '/../app/bootstrap.php';

use App\ContentRepository;
use App\Database;
use App\MessageRepository;
use App\Security;

function contact_wants_json(): bool
{
    $accept = (string) ($_SERVER['HTTP_ACCEPT'] ?? '');
    $requested = (string) ($_POST['expect'] ?? $_GET['expect'] ?? '');
    return $requested === 'json'
        || str_contains($accept, 'application/json')
        || strtolower((string) ($_SERVER['HTTP_X_REQUESTED_WITH'] ?? '')) === 'xmlhttprequest';
}

function contact_respond(bool $ok, string $code, int $status, ?string $redirectPath = null): never
{
    if (contact_wants_json()) {
        http_response_code($status);
        header('Content-Type: application/json; charset=utf-8');
        header('Cache-Control: no-store');
        echo json_encode(['ok' => $ok, 'code' => $code], JSON_UNESCAPED_UNICODE);
        exit;
    }

    $base = $redirectPath ?? '/';
    if (!is_string($base) || !str_starts_with($base, '/') || str_starts_with($base, '//') || str_contains($base, "\r") || str_contains($base, "\n")) {
        $base = '/';
    }
    $base = explode('#', $base, 2)[0];
    $query = http_build_query(['contact' => $ok ? 'success' : 'error', 'reason' => $code]);
    $separator = str_contains($base, '?') ? '&' : '?';
    header('Location: ' . $base . $separator . $query . '#contact', true, 303);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'POST') {
    contact_respond(false, 'method', 405);
}

$input = $_POST;
if (empty($input) && str_contains((string) ($_SERVER['CONTENT_TYPE'] ?? ''), 'application/json')) {
    $decoded = json_decode((string) file_get_contents('php://input'), true);
    if (is_array($decoded)) {
        $input = $decoded;
    }
}

// Honeypot: real people never see this field. Bots get a silent "success".
if (trim((string) ($input['website'] ?? '')) !== '') {
    contact_respond(true, 'sent', 200, (string) ($input['return'] ?? '/'));
}

$locale = in_array(($input['locale'] ?? ''), ['en', 'fa'], true) ? (string) $input['locale'] : 'en';
$name = trim((string) ($input['name'] ?? ''));
$email = trim((string) ($input['email'] ?? ''));
$subject = trim((string) ($input['subject'] ?? ''));
$body = trim((string) ($input['message'] ?? $input['body'] ?? ''));
$token = (string) ($input['_contact_token'] ?? '');
$returnPath = (string) ($input['return'] ?? '/');

if (!Security::verifyFormToken($token)) {
    contact_respond(false, 'expired', 422, $returnPath);
}
if ($name === '' || $email === '' || $body === '') {
    contact_respond(false, 'required', 422, $returnPath);
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    contact_respond(false, 'email', 422, $returnPath);
}
if (mb_strlen($name) > 120 || mb_strlen($email) > 190 || mb_strlen($subject) > 190 || mb_strlen($body) > 6000 || mb_strlen($body) < 4) {
    contact_respond(false, 'length', 422, $returnPath);
}

try {
    $pdo = Database::pdo();
    $messages = new MessageRepository($pdo);
    $ipHash = Security::ipHash(client_ip());

    if ($messages->countSince($ipHash, 10) >= 5) {
        contact_respond(false, 'rate', 429, $returnPath);
    }

    $messages->create($name, $email, $subject, $body, $locale, $ipHash, (string) ($_SERVER['HTTP_USER_AGENT'] ?? ''));

    // Optional email nudge. The inbox in /admin is always the source of truth.
    $notify = trim((string) config('notify_email', ''));
    if ($notify !== '' && filter_var($notify, FILTER_VALIDATE_EMAIL)) {
        $siteHost = (string) parse_url(base_url(), PHP_URL_HOST);
        $mailSubject = '[' . $siteHost . '] New message from ' . Security::headerSafe($name);
        $mailBody = "New message received on your website.\n\n"
            . 'Name: ' . Security::headerSafe($name) . "\n"
            . 'Email: ' . Security::headerSafe($email) . "\n"
            . 'Subject: ' . Security::headerSafe($subject) . "\n"
            . 'Language: ' . $locale . "\n\n"
            . $body . "\n\n"
            . 'Read it in your admin inbox: ' . url('/admin/?page=messages');
        $headers = [
            'From: no-reply@' . $siteHost,
            'Reply-To: ' . Security::headerSafe($email),
            'Content-Type: text/plain; charset=UTF-8',
            'X-Mailer: WebMirza',
        ];
        @mail($notify, '=?UTF-8?B?' . base64_encode($mailSubject) . '?=', $mailBody, implode("\r\n", $headers));
    }

    contact_respond(true, 'sent', 200, $returnPath);
} catch (Throwable $e) {
    error_log('[contact] ' . $e->getMessage());
    contact_respond(false, 'server', 500, $returnPath);
}

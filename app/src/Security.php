<?php
declare(strict_types=1);

namespace App;

final class Security
{
    public static function csrfToken(): string
    {
        if (empty($_SESSION['_csrf']) || !is_string($_SESSION['_csrf'])) {
            $_SESSION['_csrf'] = bin2hex(random_bytes(32));
        }
        return $_SESSION['_csrf'];
    }

    public static function verifyCsrf(?string $token): bool
    {
        $expected = $_SESSION['_csrf'] ?? '';
        return is_string($expected) && is_string($token) && $token !== '' && hash_equals($expected, $token);
    }

    /**
     * Signed timestamp embedded in contact forms. Stops the simplest bots
     * without requiring an external CAPTCHA service.
     */
    public static function formToken(int $time): string
    {
        $sig = hash_hmac('sha256', 'contact|' . $time, (string) config('app_key', 'insecure'));
        return $time . '.' . $sig;
    }

    public static function verifyFormToken(?string $token, int $minSeconds = 2, int $maxSeconds = 172800): bool
    {
        if (!is_string($token) || !preg_match('/^(\d{9,12})\.([a-f0-9]{64})$/', $token, $m)) {
            return false;
        }
        $time = (int) $m[1];
        $expected = hash_hmac('sha256', 'contact|' . $time, (string) config('app_key', 'insecure'));
        if (!hash_equals($expected, $m[2])) {
            return false;
        }
        $age = time() - $time;
        return $age >= $minSeconds && $age <= $maxSeconds;
    }

    public static function ipHash(string $ip): string
    {
        return hash_hmac('sha256', $ip, (string) config('app_key', 'insecure'));
    }

    /**
     * Basic header-injection guard for values used in mail headers.
     */
    public static function headerSafe(string $value): string
    {
        return trim(str_replace(["\r", "\n", "\0"], ' ', $value));
    }

    public static function randomHex(int $bytes = 16): string
    {
        return bin2hex(random_bytes($bytes));
    }
}

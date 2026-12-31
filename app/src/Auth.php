<?php
declare(strict_types=1);

namespace App;

use PDO;

final class Auth
{
    private const IDLE_SECONDS = 7200;      // 2 hours without activity
    private const ABSOLUTE_SECONDS = 43200; // 12 hours total
    private const REGEN_SECONDS = 1800;     // rotate session id every 30 minutes

    /** @var array<string,mixed>|null|false */
    private static array|null|false $cachedUser = false;

    /** @return array<string,mixed>|null */
    public static function user(): ?array
    {
        if (self::$cachedUser !== false) {
            return self::$cachedUser;
        }
        $id = (int) ($_SESSION['admin_id'] ?? 0);
        if ($id <= 0) {
            self::$cachedUser = null;
            return null;
        }

        $now = time();
        $last = (int) ($_SESSION['admin_last_activity'] ?? 0);
        $started = (int) ($_SESSION['admin_started_at'] ?? 0);
        if ($started <= 0) {
            $started = $now;
            $_SESSION['admin_started_at'] = $started;
        }
        if (($last > 0 && $now - $last > self::IDLE_SECONDS) || ($now - $started > self::ABSOLUTE_SECONDS)) {
            self::logout();
            self::$cachedUser = null;
            return null;
        }

        $stmt = Database::pdo()->prepare('SELECT id, username, email, created_at, last_login_at FROM admins WHERE id = ? LIMIT 1');
        $stmt->execute([$id]);
        $user = $stmt->fetch();
        if (!$user) {
            self::logout();
            self::$cachedUser = null;
            return null;
        }

        $_SESSION['admin_last_activity'] = $now;
        $regen = (int) ($_SESSION['admin_last_regeneration'] ?? 0);
        if ($regen === 0 || $now - $regen > self::REGEN_SECONDS) {
            session_regenerate_id(true);
            $_SESSION['admin_last_regeneration'] = $now;
        }

        self::$cachedUser = $user;
        return $user;
    }

    public static function check(): bool
    {
        return self::user() !== null;
    }

    public static function id(): int
    {
        return (int) (self::user()['id'] ?? 0);
    }

    public static function requireLogin(): void
    {
        if (!self::check()) {
            redirect('/admin/?page=login');
        }
    }

    /**
     * How many failed attempts in the last 15 minutes for this IP or login.
     */
    public static function tooManyAttempts(string $ip, string $login, int $max = 6, int $windowMinutes = 15): bool
    {
        $pdo = Database::pdo();
        $since = date('Y-m-d H:i:s', time() - $windowMinutes * 60);
        $ipHash = Security::ipHash($ip);
        $stmt = $pdo->prepare(
            "SELECT COUNT(*) FROM login_attempts
             WHERE success = 0 AND attempted_at >= ? AND (ip_hash = ? OR login = ?)"
        );
        $stmt->execute([$since, $ipHash, mb_strtolower(trim($login))]);
        return (int) $stmt->fetchColumn() >= $max;
    }

    public static function recordAttempt(string $ip, string $login, bool $success): void
    {
        $pdo = Database::pdo();
        $stmt = $pdo->prepare('INSERT INTO login_attempts (ip_hash, login, success, attempted_at) VALUES (?, ?, ?, ?)');
        $stmt->execute([Security::ipHash($ip), mb_strtolower(trim($login)), $success ? 1 : 0, date('Y-m-d H:i:s')]);

        // Occasional housekeeping, no cron needed.
        if (random_int(1, 20) === 1) {
            $pdo->prepare('DELETE FROM login_attempts WHERE attempted_at < ?')->execute([date('Y-m-d H:i:s', time() - 7 * 86400)]);
        }
    }

    public static function attempt(string $login, string $password, string $ip): bool
    {
        $login = trim($login);
        if ($login === '' || $password === '') {
            return false;
        }
        if (self::tooManyAttempts($ip, $login)) {
            return false;
        }

        $pdo = Database::pdo();
        $stmt = $pdo->prepare('SELECT * FROM admins WHERE username = ? OR email = ? LIMIT 1');
        $stmt->execute([$login, $login]);
        $admin = $stmt->fetch();
        $hash = is_array($admin) ? (string) $admin['password_hash'] : '$2y$10$usesomesillystringfore7hnbRJHxXVLeakoG8K30oukPsA.ztMG';

        if (!password_verify($password, $hash) || !is_array($admin)) {
            self::recordAttempt($ip, $login, false);
            return false;
        }

        if (password_needs_rehash($hash, PASSWORD_DEFAULT)) {
            $pdo->prepare('UPDATE admins SET password_hash = ? WHERE id = ?')->execute([password_hash($password, PASSWORD_DEFAULT), (int) $admin['id']]);
        }

        session_regenerate_id(true);
        $_SESSION['admin_id'] = (int) $admin['id'];
        $_SESSION['admin_started_at'] = time();
        $_SESSION['admin_last_activity'] = time();
        $_SESSION['admin_last_regeneration'] = time();
        unset($_SESSION['_csrf']);
        self::recordAttempt($ip, $login, true);
        $pdo->prepare('UPDATE admins SET last_login_at = ? WHERE id = ?')->execute([date('Y-m-d H:i:s'), (int) $admin['id']]);
        self::$cachedUser = false;
        return true;
    }

    public static function logout(): void
    {
        unset($_SESSION['admin_id'], $_SESSION['admin_started_at'], $_SESSION['admin_last_activity'], $_SESSION['admin_last_regeneration']);
        self::$cachedUser = false;
        if (session_status() === PHP_SESSION_ACTIVE) {
            session_regenerate_id(true);
        }
    }
}

<?php
declare(strict_types=1);

namespace App;

use PDO;

final class MessageRepository
{
    public function __construct(private readonly PDO $pdo)
    {
    }

    public function create(string $name, string $email, string $subject, string $body, string $locale, string $ipHash, string $userAgent): int
    {
        $stmt = $this->pdo->prepare(
            'INSERT INTO messages (name, email, subject, body, locale, ip_hash, user_agent, is_read, created_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, 0, ?)'
        );
        $stmt->execute([
            mb_substr(trim($name), 0, 120),
            mb_substr(trim($email), 0, 190),
            mb_substr(trim($subject), 0, 190),
            trim($body),
            in_array($locale, ['en', 'fa'], true) ? $locale : 'en',
            $ipHash,
            mb_substr($userAgent, 0, 255),
            date('Y-m-d H:i:s'),
        ]);
        return (int) $this->pdo->lastInsertId();
    }

    public function recent(string $filter = 'all', int $limit = 200): array
    {
        $limit = max(1, min(500, $limit));
        $where = match ($filter) {
            'unread' => 'WHERE is_read = 0',
            'read' => 'WHERE is_read = 1',
            default => '',
        };
        return $this->pdo->query("SELECT * FROM messages {$where} ORDER BY id DESC LIMIT {$limit}")->fetchAll();
    }

    public function find(int $id): ?array
    {
        $stmt = $this->pdo->prepare('SELECT * FROM messages WHERE id = ? LIMIT 1');
        $stmt->execute([$id]);
        $row = $stmt->fetch();
        return $row ?: null;
    }

    public function setRead(int $id, bool $read): void
    {
        $this->pdo->prepare('UPDATE messages SET is_read = ? WHERE id = ?')->execute([$read ? 1 : 0, $id]);
    }

    public function delete(int $id): void
    {
        $this->pdo->prepare('DELETE FROM messages WHERE id = ?')->execute([$id]);
    }

    public function unreadCount(): int
    {
        return (int) $this->pdo->query('SELECT COUNT(*) FROM messages WHERE is_read = 0')->fetchColumn();
    }

    public function totalCount(): int
    {
        return (int) $this->pdo->query('SELECT COUNT(*) FROM messages')->fetchColumn();
    }

    public function countSince(string $ipHash, int $minutes): int
    {
        $stmt = $this->pdo->prepare('SELECT COUNT(*) FROM messages WHERE ip_hash = ? AND created_at >= ?');
        $stmt->execute([$ipHash, date('Y-m-d H:i:s', time() - $minutes * 60)]);
        return (int) $stmt->fetchColumn();
    }
}

<?php
declare(strict_types=1);

namespace App;

use PDO;
use RuntimeException;
use Throwable;

final class ContentRepository
{
    public function __construct(private readonly PDO $pdo)
    {
    }

    /** @return array<string,mixed> */
    public function draft(): array
    {
        $stmt = $this->pdo->prepare("SELECT payload FROM content_versions WHERE status = 'draft' ORDER BY id DESC LIMIT 1");
        $stmt->execute();
        $row = $stmt->fetch();
        if ($row) {
            return Content::normalize($this->decode((string) $row['payload']));
        }
        return $this->published();
    }

    /** @return array<string,mixed> */
    public function published(): array
    {
        $stmt = $this->pdo->prepare("SELECT payload FROM content_versions WHERE status = 'published' ORDER BY id DESC LIMIT 1");
        $stmt->execute();
        $row = $stmt->fetch();
        if ($row) {
            return Content::normalize($this->decode((string) $row['payload']));
        }
        return Content::normalize(Content::defaults());
    }

    /** @return array<string,mixed>|null */
    public function draftRow(): ?array
    {
        $stmt = $this->pdo->query("SELECT id, status, note, created_by, created_at, updated_at FROM content_versions WHERE status = 'draft' ORDER BY id DESC LIMIT 1");
        $row = $stmt->fetch();
        return $row ?: null;
    }

    /** @return array<string,mixed>|null */
    public function latestPublishedRow(): ?array
    {
        $stmt = $this->pdo->query("SELECT id, status, note, created_by, created_at, updated_at, published_at FROM content_versions WHERE status = 'published' ORDER BY id DESC LIMIT 1");
        $row = $stmt->fetch();
        return $row ?: null;
    }

    /**
     * Save the working draft. The payload is normalised and JSON encoded.
     *
     * @param array<string,mixed> $data
     * @return array<string,mixed> normalised payload
     */
    public function saveDraft(array $data, ?int $adminId = null, string $note = ''): array
    {
        $data = Content::normalize($data);
        $json = $this->encode($data);
        $now = date('Y-m-d H:i:s');
        $row = $this->draftRow();

        if ($row) {
            $stmt = $this->pdo->prepare("UPDATE content_versions SET payload = ?, note = ?, updated_at = ? WHERE id = ?");
            $stmt->execute([$json, $note !== '' ? $note : (string) ($row['note'] ?? ''), $now, (int) $row['id']]);
        } else {
            $stmt = $this->pdo->prepare("INSERT INTO content_versions (status, payload, note, created_by, created_at, updated_at) VALUES ('draft', ?, ?, ?, ?, ?)");
            $stmt->execute([$json, $note !== '' ? $note : 'پیش‌نویس', $adminId, $now, $now]);
        }

        return $data;
    }

    /**
     * Publish the current draft as a new immutable snapshot.
     *
     * @return array{ok:bool,errors:array<int,string>}
     */
    public function publish(int $adminId, string $note = ''): array
    {
        $draft = $this->draft();
        $errors = Content::validate($draft);
        if ($errors) {
            return ['ok' => false, 'errors' => $errors];
        }

        $json = $this->encode($draft);
        $now = date('Y-m-d H:i:s');

        $this->pdo->beginTransaction();
        try {
            $this->pdo->prepare("UPDATE content_versions SET status = 'archived', updated_at = ? WHERE status = 'published'")->execute([$now]);
            $stmt = $this->pdo->prepare("INSERT INTO content_versions (status, payload, note, created_by, created_at, updated_at, published_at) VALUES ('published', ?, ?, ?, ?, ?, ?)");
            $stmt->execute([$json, $note !== '' ? $note : 'انتشار از پنل مدیریت', $adminId, $now, $now, $now]);
            $this->pdo->commit();
        } catch (Throwable $e) {
            $this->pdo->rollBack();
            throw $e;
        }

        return ['ok' => true, 'errors' => []];
    }

    /**
     * @return array<int,array<string,mixed>>
     */
    public function versions(int $limit = 40): array
    {
        $limit = max(1, min(200, $limit));
        $sql = "SELECT v.id, v.status, v.note, v.created_at, v.updated_at, v.published_at, a.username AS author
                FROM content_versions v
                LEFT JOIN admins a ON a.id = v.created_by
                WHERE v.status IN ('published', 'archived')
                ORDER BY v.id DESC LIMIT {$limit}";
        return $this->pdo->query($sql)->fetchAll();
    }

    /** @return array<string,mixed>|null */
    public function version(int $id): ?array
    {
        $stmt = $this->pdo->prepare("SELECT * FROM content_versions WHERE id = ? LIMIT 1");
        $stmt->execute([$id]);
        $row = $stmt->fetch();
        if (!$row) {
            return null;
        }
        $row['data'] = Content::normalize($this->decode((string) $row['payload']));
        return $row;
    }

    /**
     * Publish an older snapshot again (rollback). The current draft is replaced too.
     *
     * @return array{ok:bool,errors:array<int,string>}
     */
    public function restoreVersion(int $versionId, int $adminId): array
    {
        $version = $this->version($versionId);
        if (!$version) {
            return ['ok' => false, 'errors' => ['نسخه مورد نظر پیدا نشد.']];
        }
        $data = Content::normalize((array) $version['data']);
        $errors = Content::validate($data);
        if ($errors) {
            return ['ok' => false, 'errors' => $errors];
        }

        $json = $this->encode($data);
        $now = date('Y-m-d H:i:s');
        $note = 'بازگردانی به نسخه #' . $versionId . ' (' . ($version['published_at'] ?: $version['created_at']) . ')';

        $this->pdo->beginTransaction();
        try {
            $draft = $this->draftRow();
            if ($draft) {
                $this->pdo->prepare("UPDATE content_versions SET payload = ?, note = ?, updated_at = ? WHERE id = ?")
                    ->execute([$json, 'پیش‌نویس بازگردانی‌شده', $now, (int) $draft['id']]);
            } else {
                $this->pdo->prepare("INSERT INTO content_versions (status, payload, note, created_by, created_at, updated_at) VALUES ('draft', ?, ?, ?, ?, ?)")
                    ->execute([$json, 'پیش‌نویس بازگردانی‌شده', $adminId, $now, $now]);
            }
            $this->pdo->prepare("UPDATE content_versions SET status = 'archived', updated_at = ? WHERE status = 'published'")->execute([$now]);
            $this->pdo->prepare("INSERT INTO content_versions (status, payload, note, created_by, created_at, updated_at, published_at) VALUES ('published', ?, ?, ?, ?, ?, ?)")
                ->execute([$json, $note, $adminId, $now, $now, $now]);
            $this->pdo->commit();
        } catch (Throwable $e) {
            $this->pdo->rollBack();
            throw $e;
        }

        return ['ok' => true, 'errors' => []];
    }

    /**
     * @return array{ok:bool,errors:array<int,string>}
     */
    public function loadVersionIntoDraft(int $versionId): array
    {
        $version = $this->version($versionId);
        if (!$version) {
            return ['ok' => false, 'errors' => ['نسخه مورد نظر پیدا نشد.']];
        }
        $data = Content::normalize((array) $version['data']);
        $json = $this->encode($data);
        $now = date('Y-m-d H:i:s');
        $draft = $this->draftRow();
        if ($draft) {
            $this->pdo->prepare("UPDATE content_versions SET payload = ?, note = ?, updated_at = ? WHERE id = ?")
                ->execute([$json, 'بارگذاری نسخه #' . $versionId . ' در پیش‌نویس', $now, (int) $draft['id']]);
        } else {
            $this->pdo->prepare("INSERT INTO content_versions (status, payload, note, created_at, updated_at) VALUES ('draft', ?, ?, ?, ?)")
                ->execute([$json, 'بارگذاری نسخه #' . $versionId . ' در پیش‌نویس', $now, $now]);
        }
        return ['ok' => true, 'errors' => []];
    }

    /**
     * @param array<string,mixed> $data
     */
    private function encode(array $data): string
    {
        $json = json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE);
        if ($json === false) {
            throw new RuntimeException('Could not encode content: ' . json_last_error_msg());
        }
        return $json;
    }

    /** @return array<string,mixed> */
    private function decode(string $json): array
    {
        $data = json_decode($json, true);
        return is_array($data) ? $data : [];
    }
}

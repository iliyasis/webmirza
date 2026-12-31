<?php
declare(strict_types=1);

namespace App;

use PDO;
use RuntimeException;

final class MediaLibrary
{
    private const IMAGE_MAX_BYTES = 6291456; // 6 MB
    private const PDF_MAX_BYTES = 10485760;  // 10 MB
    private const IMAGE_MAX_WIDTH = 1800;
    private const IMAGE_MAX_HEIGHT = 1400;

    public function __construct(private readonly PDO $pdo)
    {
    }

    /**
     * Store an uploaded image or PDF and return its media row.
     *
     * @param array<string,mixed> $file entry from $_FILES
     * @return array<string,mixed>
     */
    public function upload(array $file, string $kind = 'image', ?int $adminId = null): array
    {
        $this->assertUpload($file);

        $error = (int) ($file['error'] ?? UPLOAD_ERR_NO_FILE);
        if ($error !== UPLOAD_ERR_OK) {
            throw new RuntimeException($this->uploadErrorMessage($error));
        }

        $tmp = (string) $file['tmp_name'];
        if (!is_uploaded_file($tmp)) {
            throw new RuntimeException('فایل آپلودشده معتبر نیست.');
        }
        $size = (int) filesize($tmp);
        $original = (string) ($file['name'] ?? 'file');
        $finfo = new \finfo(FILEINFO_MIME_TYPE);
        $mime = (string) $finfo->file($tmp);

        $imageMimes = ['image/jpeg' => 'jpg', 'image/png' => 'png', 'image/webp' => 'webp'];
        $isPdf = $mime === 'application/pdf';

        if ($kind === 'pdf') {
            if (!$isPdf) {
                throw new RuntimeException('برای رزومه فقط فایل PDF قبول می‌شود.');
            }
            if ($size > self::PDF_MAX_BYTES) {
                throw new RuntimeException('حجم فایل PDF باید کمتر از ۱۰ مگابایت باشد.');
            }
            return $this->storePdf($tmp, $original, $size, $adminId);
        }

        if (!isset($imageMimes[$mime])) {
            throw new RuntimeException('فقط تصویر JPG، PNG یا WebP قبول می‌شود.');
        }
        if ($size > self::IMAGE_MAX_BYTES) {
            throw new RuntimeException('حجم تصویر باید کمتر از ۶ مگابایت باشد.');
        }

        return $this->storeImage($tmp, $mime, $original, $adminId);
    }

    /** @param array<string,mixed> $file */
    private function assertUpload(array $file): void
    {
        if (!isset($file['error']) || is_array($file['error'])) {
            throw new RuntimeException('فایلی انتخاب نشده یا آپلود چندتایی پشتیبانی نمی‌شود.');
        }
    }

    private function uploadErrorMessage(int $code): string
    {
        return match ($code) {
            UPLOAD_ERR_INI_SIZE, UPLOAD_ERR_FORM_SIZE => 'حجم فایل از محدودیت آپلود هاست بیشتر است.',
            UPLOAD_ERR_PARTIAL => 'آپلود فایل کامل نشد. دوباره تلاش کن.',
            UPLOAD_ERR_NO_FILE => 'فایلی انتخاب نشده است.',
            UPLOAD_ERR_NO_TMP_DIR, UPLOAD_ERR_CANT_WRITE => 'هاست اجازه ذخیره فایل موقت را نداد.',
            UPLOAD_ERR_EXTENSION => 'یکی از افزونه‌های PHP جلوی آپلود را گرفت.',
            default => 'آپلود فایل با خطا مواجه شد.',
        };
    }

    /** @return array{dir:string,rel:string,url:string} */
    private function target(string $ext): array
    {
        $sub = date('Y/m');
        $dir = WM_PUBLIC_PATH . '/uploads/' . $sub;
        if (!is_dir($dir) && !@mkdir($dir, 0775, true) && !is_dir($dir)) {
            throw new RuntimeException('ساخت پوشه آپلود ممکن نشد. دسترسی پوشه uploads را بررسی کن.');
        }
        if (!is_writable($dir)) {
            throw new RuntimeException('پوشه uploads قابل نوشتن نیست. دسترسی آن را روی ۷۵۵ تنظیم کن.');
        }
        $name = date('d') . '-' . bin2hex(random_bytes(8)) . '.' . $ext;
        return [
            'dir' => $dir,
            'rel' => '/uploads/' . $sub . '/' . $name,
            'url' => '/uploads/' . $sub . '/' . $name,
        ];
    }

    /**
     * @return array<string,mixed>
     */
    private function storeImage(string $tmp, string $mime, string $original, ?int $adminId): array
    {
        if (!function_exists('imagecreatefromstring')) {
            throw new RuntimeException('افزونه GD روی هاست فعال نیست و پردازش تصویر ممکن نیست.');
        }
        $info = @getimagesize($tmp);
        if (!$info || empty($info[0]) || empty($info[1])) {
            throw new RuntimeException('تصویر انتخاب‌شده خوانده نشد.');
        }
        $width = (int) $info[0];
        $height = (int) $info[1];
        if ($width * $height > 40_000_000) {
            throw new RuntimeException('ابعاد تصویر بیش از حد بزرگ است.');
        }

        $source = @imagecreatefromstring((string) file_get_contents($tmp));
        if (!$source) {
            throw new RuntimeException('تصویر انتخاب‌شده پردازش نشد.');
        }
        if (!imageistruecolor($source)) {
            imagepalettetotruecolor($source);
        }
        imagealphablending($source, true);
        imagesavealpha($source, true);

        $scale = min(1, self::IMAGE_MAX_WIDTH / $width, self::IMAGE_MAX_HEIGHT / $height);
        $newW = max(1, (int) round($width * $scale));
        $newH = max(1, (int) round($height * $scale));

        $canvas = imagecreatetruecolor($newW, $newH);
        imagealphablending($canvas, false);
        imagesavealpha($canvas, true);
        $transparent = imagecolorallocatealpha($canvas, 0, 0, 0, 127);
        imagefilledrectangle($canvas, 0, 0, $newW, $newH, $transparent);
        imagecopyresampled($canvas, $source, 0, 0, 0, 0, $newW, $newH, $width, $height);
        imagedestroy($source);

        $canWebp = function_exists('imagewebp');
        $ext = $canWebp ? 'webp' : 'jpg';
        $target = $this->target($ext);

        if ($canWebp) {
            $ok = imagewebp($canvas, $target['dir'] . '/' . basename($target['rel']), 84);
        } else {
            // Flatten transparency onto cream before JPEG fallback.
            $flat = imagecreatetruecolor($newW, $newH);
            $cream = imagecolorallocate($flat, 255, 247, 236);
            imagefilledrectangle($flat, 0, 0, $newW, $newH, $cream);
            imagecopy($flat, $canvas, 0, 0, 0, 0, $newW, $newH);
            $ok = imagejpeg($flat, $target['dir'] . '/' . basename($target['rel']), 86);
            imagedestroy($flat);
        }
        imagedestroy($canvas);

        if (!$ok) {
            throw new RuntimeException('ذخیره تصویر پردازش‌شده ممکن نشد.');
        }
        @chmod($target['dir'] . '/' . basename($target['rel']), 0644);

        $mimeOut = $canWebp ? 'image/webp' : 'image/jpeg';
        return $this->insert($target['rel'], $original, $mimeOut, (int) filesize($target['dir'] . '/' . basename($target['rel'])), $newW, $newH, $adminId);
    }

    /** @return array<string,mixed> */
    private function storePdf(string $tmp, string $original, int $size, ?int $adminId): array
    {
        $target = $this->target('pdf');
        if (!@move_uploaded_file($tmp, $target['dir'] . '/' . basename($target['rel']))) {
            throw new RuntimeException('ذخیره فایل PDF ممکن نشد.');
        }
        @chmod($target['dir'] . '/' . basename($target['rel']), 0644);
        return $this->insert($target['rel'], $original, 'application/pdf', $size, null, null, $adminId);
    }

    /** @return array<string,mixed> */
    private function insert(string $path, string $original, string $mime, int $size, ?int $width, ?int $height, ?int $adminId): array
    {
        $now = date('Y-m-d H:i:s');
        $stmt = $this->pdo->prepare('INSERT INTO media (path, original_name, mime, size, width, height, created_by, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)');
        $stmt->execute([$path, mb_substr($original, 0, 190), $mime, $size, $width, $height, $adminId, $now]);
        $id = (int) $this->pdo->lastInsertId();
        $row = $this->find($id);
        if (!$row) {
            throw new RuntimeException('ثبت اطلاعات فایل ممکن نشد.');
        }
        return $row;
    }

    /** @return array<string,mixed>|null */
    public function find(int $id): ?array
    {
        $stmt = $this->pdo->prepare('SELECT * FROM media WHERE id = ? LIMIT 1');
        $stmt->execute([$id]);
        $row = $stmt->fetch();
        return $row ?: null;
    }

    /** @return array<int,array<string,mixed>> */
    public function all(): array
    {
        return $this->pdo->query('SELECT * FROM media ORDER BY id DESC')->fetchAll();
    }

    /** @return array<int,array<string,mixed>> */
    public function images(): array
    {
        return $this->pdo->query("SELECT * FROM media WHERE mime LIKE 'image/%' ORDER BY id DESC")->fetchAll();
    }

    public function delete(int $id): bool
    {
        $row = $this->find($id);
        if (!$row) {
            return false;
        }
        $rel = (string) $row['path'];
        if (str_starts_with($rel, '/uploads/')) {
            $file = WM_PUBLIC_PATH . $rel;
            $uploadsRoot = realpath(WM_PUBLIC_PATH . '/uploads');
            $real = realpath($file);
            if ($uploadsRoot && $real && str_starts_with($real, $uploadsRoot) && is_file($real)) {
                @unlink($real);
            }
        }
        $this->pdo->prepare('DELETE FROM media WHERE id = ?')->execute([$id]);
        return true;
    }

    /**
     * Is a media path referenced anywhere in the supplied content documents?
     *
     * @param array<int,array<string,mixed>> $documents
     */
    public static function pathIsUsed(string $path, array $documents): bool
    {
        if ($path === '') {
            return false;
        }
        foreach ($documents as $doc) {
            if (self::valueContains($doc, $path)) {
                return true;
            }
        }
        return false;
    }

    /** @param mixed $value */
    private static function valueContains(mixed $value, string $needle): bool
    {
        if (is_string($value)) {
            return $value === $needle;
        }
        if (is_array($value)) {
            foreach ($value as $item) {
                if (self::valueContains($item, $needle)) {
                    return true;
                }
            }
        }
        return false;
    }

    public static function formatBytes(int $bytes): string
    {
        if ($bytes >= 1048576) {
            return number_format($bytes / 1048576, 1) . ' MB';
        }
        if ($bytes >= 1024) {
            return number_format($bytes / 1024, 0) . ' KB';
        }
        return $bytes . ' B';
    }
}

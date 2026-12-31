<?php
declare(strict_types=1);

define('WM_PUBLIC_PATH', __DIR__);
require dirname(__DIR__) . '/app/bootstrap.php';

use App\Content;
use App\ContentRepository;
use App\Database;

header('Content-Type: application/xml; charset=utf-8');

try {
    $data = (new ContentRepository(Database::pdo()))->published();
} catch (Throwable $e) {
    error_log('[sitemap] ' . $e->getMessage());
    http_response_code(503);
    exit;
}

$urls = [];
$lastmod = date('Y-m-d');
foreach (['en', 'fa'] as $locale) {
    $urls[] = ['loc' => public_url($locale), 'lastmod' => $lastmod, 'priority' => '1.0'];
    foreach (Content::visibleProjects($data) as $project) {
        $urls[] = [
            'loc' => public_project_url($locale, (string) $project['slug']),
            'lastmod' => $lastmod,
            'priority' => '0.8',
        ];
    }
}

echo '<?xml version="1.0" encoding="UTF-8"?>' . "\n";
echo '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' . "\n";
foreach ($urls as $entry) {
    echo "  <url>\n";
    echo '    <loc>' . htmlspecialchars($entry['loc'], ENT_XML1 | ENT_QUOTES, 'UTF-8') . "</loc>\n";
    echo '    <lastmod>' . $entry['lastmod'] . "</lastmod>\n";
    echo '    <priority>' . $entry['priority'] . "</priority>\n";
    echo "  </url>\n";
}
echo '</urlset>' . "\n";

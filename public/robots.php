<?php
declare(strict_types=1);

define('WM_PUBLIC_PATH', __DIR__);
require dirname(__DIR__) . '/app/bootstrap.php';

header('Content-Type: text/plain; charset=utf-8');
header('Cache-Control: public, max-age=3600');
echo "User-agent: *\n";
echo "Allow: /\n";
foreach (['/admin/', '/api/', '/install.php', '/app/', '/uploads/.htaccess'] as $path) {
    echo "Disallow: {$path}\n";
}
echo "\nSitemap: " . url('/sitemap.xml') . "\n";

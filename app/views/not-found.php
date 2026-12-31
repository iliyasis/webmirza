<?php
/** @var string $locale */
$isFa = $locale === 'fa';
$t = static fn (string $key): string => ui($key, $locale);
?>
<!doctype html>
<html lang="<?= $isFa ? 'fa' : 'en' ?>" dir="<?= $isFa ? 'rtl' : 'ltr' ?>" data-time="day">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, follow">
<title>404 — <?= e($t('not_found_title')) ?></title>
<link rel="icon" href="<?= e(asset('/assets/img/favicon.svg')) ?>" type="image/svg+xml">
<link rel="stylesheet" href="<?= e(asset('/assets/css/site.css')) ?>">
</head>
<body class="info-body">
  <main class="info-card">
    <div class="info-art" aria-hidden="true">
      <span class="info-cloud info-cloud--a"></span>
      <span class="info-cloud info-cloud--b"></span>
      <span class="info-float">404</span>
    </div>
    <p class="info-eyebrow">webmirza.</p>
    <h1><?= e($t('not_found_title')) ?></h1>
    <p><?= e($t('not_found_text')) ?></p>
    <div class="info-actions">
      <a class="btn btn--primary" href="<?= e(public_url($locale)) ?>"><?= e($t('back_home')) ?><?= icon('arrow-right') ?></a>
      <a class="btn btn--ghost" href="<?= e(public_url($isFa ? 'en' : 'fa')) ?>"><?= e($t('lang_label')) ?></a>
    </div>
  </main>
</body>
</html>

<?php
/**
 * Admin shell (Persian, RTL).
 *
 * @var string $title
 * @var string $page
 * @var string $content
 * @var array<string,mixed> $user
 * @var int $unread
 * @var array<int,array<string,mixed>> $mediaImages
 * @var array<int,array<string,mixed>> $mediaPdfs
 * @var array<int,array{type:string,text:string}> $flashes
 * @var string $brand
 * @var string $draftStatus
 * @var bool $previewable
 */
$nav = [
    ['dashboard', 'پیشخوان', 'home'],
    ['site', 'تنظیمات سایت', 'settings'],
    ['sections', 'بخش‌ها و منو', 'layers'],
    ['projects', 'پروژه‌ها', 'folder'],
    ['media', 'کتابخانه رسانه', 'image'],
    ['messages', 'پیام‌ها', 'mail'],
    ['appearance', 'ظاهر و کاراکتر', 'palette'],
    ['seo', 'سئو و اشتراک‌گذاری', 'search'],
    ['versions', 'نسخه‌ها و انتشار', 'clock'],
    ['preview', 'پیش‌نمایش سایت', 'eye'],
    ['account', 'حساب کاربری', 'user'],
];
$title = $title ?? 'پنل مدیریت';
?>
<!doctype html>
<html lang="fa" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="robots" content="noindex, nofollow">
  <meta name="theme-color" content="#1f2444">
  <title><?= e($title) ?> · <?= e($brand) ?> Admin</title>
  <link rel="icon" href="<?= e(asset('/assets/img/favicon.svg')) ?>" type="image/svg+xml">
  <link rel="preload" href="<?= e(asset('/assets/fonts/vazirmatn-arabic.woff2')) ?>" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="<?= e(asset('/assets/fonts/vazirmatn-latin.woff2')) ?>" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="<?= e(asset('/assets/css/admin.css')) ?>">
</head>
<body class="admin-body" data-page="<?= e($page) ?>">
<a class="skip-link" href="#admin-main">رفتن به محتوای اصلی</a>

<div class="admin-app">
  <aside class="admin-side" id="admin-side" aria-label="منوی مدیریت">
    <div class="admin-side__head">
      <a class="admin-brand" href="<?= e(admin_url('dashboard')) ?>">
        <span class="admin-brand__mark" aria-hidden="true">W</span>
        <span class="admin-brand__text">
          <strong>WebMirza</strong>
          <small>اتاق فرمان دنیای کوچک</small>
        </span>
      </a>
      <button type="button" class="iconbtn admin-side__close" data-side-toggle aria-label="بستن منو"><?= icon('x') ?></button>
    </div>

    <nav class="admin-nav" aria-label="بخش‌های پنل">
      <p class="admin-nav__label">مدیریت</p>
      <?php foreach ($nav as [$key, $label, $ico]): ?>
        <?php if ($key === 'messages'): ?><p class="admin-nav__label">محتوا و ارتباط</p><?php endif; ?>
        <?php if ($key === 'account'): ?><p class="admin-nav__label">حساب</p><?php endif; ?>
        <a class="admin-nav__link<?= $page === $key ? ' is-active' : '' ?>" href="<?= e(admin_url($key)) ?>"<?= $page === $key ? ' aria-current="page"' : '' ?>>
          <span class="admin-nav__ico"><?= icon($ico) ?></span>
          <span><?= e($label) ?></span>
          <?php if ($key === 'messages' && $unread > 0): ?><span class="admin-nav__badge" title="پیام‌های خوانده‌نشده"><?= (int) $unread ?></span><?php endif; ?>
        </a>
      <?php endforeach; ?>
    </nav>

    <div class="admin-side__foot">
      <div class="side-user">
        <span class="side-user__avatar" aria-hidden="true"><?= e(mb_strtoupper(mb_substr((string) ($user['username'] ?? 'A'), 0, 1))) ?></span>
        <span class="side-user__meta">
          <strong><?= e((string) ($user['username'] ?? '')) ?></strong>
          <small><?= e((string) ($user['email'] ?? '')) ?></small>
        </span>
      </div>
      <form method="post" action="<?= e(admin_url('logout')) ?>">
        <?= csrf_field() ?>
        <button type="submit" class="abtn abtn--ghost abtn--block abtn--small"><?= icon('logout') ?><span>خروج از حساب</span></button>
      </form>
    </div>
  </aside>
  <div class="admin-scrim" data-side-toggle></div>

  <div class="admin-main">
    <header class="admin-top">
      <button type="button" class="iconbtn admin-top__burger" data-side-toggle aria-label="باز کردن منو" aria-controls="admin-side"><?= icon('menu') ?></button>
      <div class="admin-top__title">
        <h1><?= e($title) ?></h1>
        <span class="admin-top__crumb"><?= e($draftStatus ?? '') ?></span>
      </div>
      <div class="admin-top__actions">
        <a class="abtn abtn--ghost abtn--small" href="<?= e(url('/')) ?>" target="_blank" rel="noopener"><?= icon('external') ?><span>دیدن سایت</span></a>
        <a class="abtn abtn--accent abtn--small" href="<?= e(admin_url('preview')) ?>"><?= icon('eye') ?><span>پیش‌نمایش</span></a>
      </div>
    </header>

    <main class="admin-content" id="admin-main">
      <?php if (!empty($flashes)): ?>
        <div class="admin-flashes" role="status" aria-live="polite">
          <?php foreach ($flashes as $flash): ?>
            <div class="aflash aflash--<?= e($flash['type']) ?>">
              <span class="aflash__ico"><?= icon($flash['type'] === 'error' ? 'alert' : ($flash['type'] === 'info' ? 'info' : 'check')) ?></span>
              <div class="aflash__list">
                <?php foreach (preg_split('/\R/u', (string) $flash['text']) ?: [] as $line): ?>
                  <?php if (trim($line) !== ''): ?><p><?= e($line) ?></p><?php endif; ?>
                <?php endforeach; ?>
              </div>
              <button type="button" class="aflash__x" data-dismiss aria-label="بستن پیام"><?= icon('x') ?></button>
            </div>
          <?php endforeach; ?>
        </div>
      <?php endif; ?>

      <?= $content ?>
    </main>
  </div>
</div>

<!-- Shared media picker -->
<dialog class="media-dialog" id="media-dialog" aria-label="انتخاب از کتابخانه رسانه">
  <div class="media-dialog__head">
    <div>
      <h2>کتابخانه رسانه</h2>
      <p class="media-dialog__hint">روی هر فایل بزن تا در فیلد انتخاب شود.</p>
    </div>
    <button type="button" class="iconbtn" data-media-close aria-label="بستن"><?= icon('x') ?></button>
  </div>
  <div class="media-dialog__search">
    <span class="media-dialog__search-ico"><?= icon('search') ?></span>
    <input type="search" class="ainput" placeholder="جستجو بر اساس نام فایل…" data-media-search aria-label="جستجوی رسانه">
  </div>
  <div class="media-dialog__grid" data-media-grid>
    <?php $mediaImages = $mediaImages ?? []; $mediaPdfs = $mediaPdfs ?? []; ?>
    <?php if (empty($mediaImages) && empty($mediaPdfs)): ?>
      <p class="media-dialog__empty">هنوز فایلی آپلود نشده. از صفحه «کتابخانه رسانه» اولین فایل را اضافه کن.</p>
    <?php endif; ?>
    <?php foreach ($mediaImages as $m): ?>
      <button type="button" class="media-pick" data-media-item data-kind="image" data-path="<?= e((string) $m['path']) ?>" data-name="<?= e((string) $m['original_name']) ?>">
        <span class="media-pick__thumb"><img src="<?= e(media_url((string) $m['path'])) ?>" alt="" loading="lazy" decoding="async"></span>
        <span class="media-pick__name"><?= e((string) $m['original_name']) ?></span>
      </button>
    <?php endforeach; ?>
    <?php foreach ($mediaPdfs as $m): ?>
      <button type="button" class="media-pick" data-media-item data-kind="pdf" data-path="<?= e((string) $m['path']) ?>" data-name="<?= e((string) $m['original_name']) ?>">
        <span class="media-pick__thumb media-pick__thumb--pdf"><?= icon('file') ?><span>PDF</span></span>
        <span class="media-pick__name"><?= e((string) $m['original_name']) ?></span>
      </button>
    <?php endforeach; ?>
  </div>
  <p class="media-dialog__none" data-media-none hidden>چیزی پیدا نشد.</p>
</dialog>

<script src="<?= e(asset('/assets/js/admin.js')) ?>" defer></script>
</body>
</html>

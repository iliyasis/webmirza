<?php
/**
 * @var array<string,mixed> $settings
 * @var array<string,mixed>|null $publishedRow
 * @var array<string,mixed>|null $draftRow
 * @var array<int,string> $validationErrors
 */
$draftHero = loc_raw($settings['hero']['title'], 'fa') ?: loc_raw($settings['hero']['title'], 'en');
$links = [
    [
        'title' => 'پیش‌نویس · انگلیسی',
        'desc' => 'نسخه سه‌بعدی با محتوای ذخیره‌شده در پیش‌نویس',
        'url' => url('/?preview=1'),
        'icon' => 'sparkles',
        'tone' => 'amber',
        'tag' => '3D',
    ],
    [
        'title' => 'پیش‌نویس · فارسی',
        'desc' => 'نسخه سه‌بعدی فارسی با محتوای پیش‌نویس',
        'url' => url('/fa?preview=1'),
        'icon' => 'globe',
        'tone' => 'teal',
        'tag' => '3D',
    ],
    [
        'title' => 'نسخه ساده · انگلیسی',
        'desc' => 'بدون WebGL؛ برای تست سرعت و دستگاه‌های ضعیف',
        'url' => url('/?preview=1&lite=1'),
        'icon' => 'notebook',
        'tone' => 'violet',
        'tag' => 'Lite',
    ],
    [
        'title' => 'نسخه ساده · فارسی',
        'desc' => 'نسخه ساده فارسی با محتوای پیش‌نویس',
        'url' => url('/fa?preview=1&lite=1'),
        'icon' => 'notebook',
        'tone' => 'coral',
        'tag' => 'Lite',
    ],
    [
        'title' => 'سایت عمومی · انگلیسی',
        'desc' => 'آخرین نسخه منتشرشده برای همه بازدیدکننده‌ها',
        'url' => url('/'),
        'icon' => 'external',
        'tone' => 'teal',
        'tag' => 'Live',
    ],
    [
        'title' => 'سایت عمومی · فارسی',
        'desc' => 'آخرین نسخه منتشرشده به زبان فارسی',
        'url' => url('/fa'),
        'icon' => 'external',
        'tone' => 'amber',
        'tag' => 'Live',
    ],
];
?>
<div class="stack">
  <div class="page-intro">
    <div>
      <h2>پیش‌نمایش سایت</h2>
      <p>پیش‌نمایش پیش‌نویس فقط در همین مرورگر (به‌خاطر نشست مدیریت) قابل مشاهده است و بازدیدکننده‌ها آن را نمی‌بینند. بالای صفحه یک نوار رنگی «حالت پیش‌نمایش» نمایش داده می‌شود.</p>
    </div>
  </div>

  <section class="acard preview-summary">
    <div class="preview-summary__orb" aria-hidden="true"><?= icon('eye') ?></div>
    <div class="preview-summary__body">
      <small>عنوان اصلی پیش‌نویس</small>
      <h3>«<?= e($draftHero) ?>»</h3>
      <p>
        <?php if ($draftRow): ?><span><?= icon('clock') ?>آخرین ذخیره پیش‌نویس: <?= e(format_dt((string) ($draftRow['updated_at'] ?? $draftRow['created_at']))) ?></span><?php endif; ?>
        <?php if ($publishedRow): ?><span><?= icon('upload') ?>آخرین انتشار: <?= e(format_dt((string) ($publishedRow['published_at'] ?? $publishedRow['updated_at']))) ?></span><?php endif; ?>
      </p>
    </div>
    <a class="abtn abtn--primary" href="<?= e(url('/?preview=1')) ?>" target="_blank" rel="noopener"><?= icon('eye') ?><span>باز کردن پیش‌نمایش</span></a>
  </section>

  <?php if (!empty($validationErrors)): ?>
    <div class="acard">
      <div class="acard__head">
        <h3><?= icon('alert') ?><span>پیش‌نویس خطا دارد</span></h3>
        <span class="pill pill--warn"><?= count($validationErrors) ?> مورد</span>
      </div>
      <div class="acard__body">
        <p class="side-note">پیش‌نمایش همچنان کار می‌کند، اما تا رفع این خطاها امکان انتشار نیست:</p>
        <ul class="issue-list">
          <?php foreach ($validationErrors as $err): ?><li><?= icon('alert') ?><span><?= e($err) ?></span></li><?php endforeach; ?>
        </ul>
      </div>
    </div>
  <?php endif; ?>

  <div class="preview-grid">
    <?php foreach ($links as $link): ?>
      <a class="preview-card" href="<?= e($link['url']) ?>" target="_blank" rel="noopener">
        <span class="preview-card__ico preview-card__ico--<?= e($link['tone']) ?>"><?= icon($link['icon']) ?></span>
        <span class="preview-card__body">
          <strong><?= e($link['title']) ?></strong>
          <small><?= e($link['desc']) ?></small>
        </span>
        <span class="preview-card__tag"><?= e($link['tag']) ?></span>
      </a>
    <?php endforeach; ?>
  </div>

  <p class="form-note"><?= icon('info') ?><span>اگر پیش‌نمایش را در پنجره ناشناس (Incognito) باز کنی، چون نشست مدیریت وجود ندارد، نسخه منتشرشده نمایش داده می‌شود. برای دیدن پیش‌نویس در مرورگر دیگر، اول در همان مرورگر وارد پنل شو.</span></p>
</div>

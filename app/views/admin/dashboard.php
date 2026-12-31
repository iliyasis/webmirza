<?php
/**
 * @var array<string,mixed> $draft
 * @var array<string,mixed>|null $published
 * @var array<string,mixed>|null $draftRow
 * @var int $unreadMessages
 * @var int $totalMessages
 * @var array<int,array<string,mixed>> $recentMessages
 * @var int $mediaCount
 * @var int $imageCount
 * @var int $versionsCount
 * @var int $projectCount
 * @var int $visibleProjectCount
 * @var int $customCount
 * @var array<int,string> $validationErrors
 * @var array<string,mixed>|null $publishedAt
 */
$heroTitle = loc_raw($draft['settings']['hero']['title'], 'fa') ?: loc_raw($draft['settings']['hero']['title'], 'en');
$errorsCount = count($validationErrors);
$stats = [
    ['label' => 'پروژه‌ها', 'value' => $visibleProjectCount . ' / ' . $projectCount, 'hint' => 'نمایش‌داده‌شده از کل', 'icon' => 'folder', 'href' => admin_url('projects'), 'tone' => 'amber'],
    ['label' => 'پیام‌های نخوانده', 'value' => (string) $unreadMessages, 'hint' => $totalMessages . ' پیام در کل', 'icon' => 'mail', 'href' => admin_url('messages'), 'tone' => 'coral'],
    ['label' => 'فایل‌های رسانه', 'value' => (string) $mediaCount, 'hint' => $imageCount . ' تصویر', 'icon' => 'image', 'href' => admin_url('media'), 'tone' => 'teal'],
    ['label' => 'نسخه‌های منتشرشده', 'value' => (string) $versionsCount, 'hint' => 'تاریخچه قابل بازگردانی', 'icon' => 'clock', 'href' => admin_url('versions'), 'tone' => 'violet'],
];
?>
<div class="dash">
  <section class="dash-hero">
    <div class="dash-hero__copy">
      <p class="dash-hero__eyebrow"><?= icon('sparkles') ?><span>اتاق فرمان</span></p>
      <h2>دنیای کوچکت اینجاست.</h2>
      <p>هر چیزی که در سایت می‌بینی از همین‌جا قابل تغییر است؛ از جمله عنوان اصلی:</p>
      <p class="dash-hero__quote">«<?= e($heroTitle) ?>»</p>
      <div class="dash-hero__actions">
        <a class="abtn abtn--primary" href="<?= e(admin_url('sections')) ?>"><?= icon('edit') ?><span>ویرایش محتوا</span></a>
        <a class="abtn abtn--ghost" href="<?= e(admin_url('versions')) ?>"><?= icon('upload') ?><span>انتشار تغییرات</span></a>
      </div>
    </div>
    <div class="dash-hero__orb" aria-hidden="true">
      <span class="orb-ring orb-ring--a"></span>
      <span class="orb-ring orb-ring--b"></span>
      <span class="orb-planet"></span>
      <span class="orb-star orb-star--a"></span>
      <span class="orb-star orb-star--b"></span>
      <span class="orb-star orb-star--c"></span>
    </div>
  </section>

  <section class="stat-grid" aria-label="آمار کلی">
    <?php foreach ($stats as $s): ?>
      <a class="stat-card stat-card--<?= e($s['tone']) ?>" href="<?= e($s['href']) ?>">
        <span class="stat-card__ico"><?= icon($s['icon']) ?></span>
        <span class="stat-card__meta">
          <span class="stat-card__label"><?= e($s['label']) ?></span>
          <strong class="stat-card__value"><?= e($s['value']) ?></strong>
          <small><?= e($s['hint']) ?></small>
        </span>
      </a>
    <?php endforeach; ?>
  </section>

  <div class="dash-grid">
    <section class="acard dash-publish">
      <div class="acard__head">
        <h3><?= icon('upload') ?><span>وضعیت انتشار</span></h3>
        <span class="pill <?= $errorsCount === 0 ? 'pill--ok' : 'pill--warn' ?>"><?= $errorsCount === 0 ? 'آماده انتشار' : $errorsCount . ' مورد نیاز به اصلاح' ?></span>
      </div>
      <?php if ($errorsCount > 0): ?>
        <p class="dash-publish__lead">پیش‌نویس ذخیره شده، اما برای انتشار این موارد را درست کن:</p>
        <ul class="issue-list">
          <?php foreach ($validationErrors as $err): ?><li><?= icon('alert') ?><span><?= e($err) ?></span></li><?php endforeach; ?>
        </ul>
        <a class="abtn abtn--ghost abtn--small" href="<?= e(admin_url('versions')) ?>">دیدن جزئیات در نسخه‌ها</a>
      <?php else: ?>
        <p class="dash-publish__lead">پیش‌نویس سالم است. می‌توانی اول پیش‌نمایش بگیری یا همین حالا منتشرش کنی.</p>
        <form class="publish-quick" method="post" action="<?= e(admin_url('versions')) ?>" data-confirm="تغییرات فعلی روی سایت عمومی منتشر شود؟">
          <?= csrf_field() ?>
          <input type="hidden" name="action" value="publish">
          <label class="afield">
            <span class="afield__label">یادداشت انتشار (اختیاری)</span>
            <input class="ainput" type="text" name="note" maxlength="200" placeholder="مثلاً: اضافه شدن پروژه جدید">
          </label>
          <button class="abtn abtn--primary" type="submit"><?= icon('upload') ?><span>انتشار روی سایت</span></button>
        </form>
      <?php endif; ?>
      <dl class="meta-list">
        <div><dt>آخرین انتشار عمومی</dt><dd><?= e(format_dt((string) ($publishedAt['published_at'] ?? $publishedAt['updated_at'] ?? ''))) ?></dd></div>
        <div><dt>آخرین ویرایش پیش‌نویس</dt><dd><?= e(format_dt((string) ($draftRow['updated_at'] ?? $draftRow['created_at'] ?? ''))) ?></dd></div>
        <div><dt>بخش‌های سفارشی</dt><dd><?= (int) $customCount ?> بخش</dd></div>
      </dl>
      <div class="dash-preview-links">
        <a class="text-btn" href="<?= e(admin_url('preview')) ?>"><?= icon('eye') ?><span>پیش‌نمایش پیش‌نویس</span></a>
        <a class="text-btn" href="<?= e(url('/')) ?>" target="_blank" rel="noopener"><?= icon('external') ?><span>سایت منتشرشده</span></a>
      </div>
    </section>

    <section class="acard dash-messages">
      <div class="acard__head">
        <h3><?= icon('mail') ?><span>آخرین پیام‌ها</span></h3>
        <a class="text-btn" href="<?= e(admin_url('messages')) ?>">همه پیام‌ها <?= icon('arrow-left') ?></a>
      </div>
      <?php if (empty($recentMessages)): ?>
        <div class="aempty">
          <span class="aempty__ico"><?= icon('mail') ?></span>
          <strong>هنوز پیامی نرسیده</strong>
          <p>وقتی کسی از فرم تماس سایت پیام بفرستد، اینجا ظاهر می‌شود.</p>
        </div>
      <?php else: ?>
        <ul class="msg-mini">
          <?php foreach ($recentMessages as $m): ?>
            <li class="<?= empty($m['is_read']) ? 'is-unread' : '' ?>">
              <span class="msg-mini__dot" aria-hidden="true"></span>
              <div class="msg-mini__body">
                <p><strong><?= e((string) $m['name']) ?></strong><span><?= e((string) $m['subject'] ?: 'بدون موضوع') ?></span></p>
                <small><?= e(str_limit((string) $m['body'], 80)) ?></small>
              </div>
              <time datetime="<?= e((string) $m['created_at']) ?>"><?= e(format_dt((string) $m['created_at'], 'm/d H:i')) ?></time>
            </li>
          <?php endforeach; ?>
        </ul>
      <?php endif; ?>
    </section>
  </div>

  <section class="acard">
    <div class="acard__head">
      <h3><?= icon('sparkles') ?><span>میان‌بُرها</span></h3>
    </div>
    <div class="quick-grid">
      <a class="quick-card" href="<?= e(admin_url('project', ['id' => 'new'])) ?>"><span class="quick-card__ico quick-card__ico--amber"><?= icon('plus') ?></span><strong>پروژه جدید</strong><small>افزودن نمونه‌کار به WebMirza OS</small></a>
      <a class="quick-card" href="<?= e(admin_url('section', ['key' => 'about'])) ?>"><span class="quick-card__ico quick-card__ico--teal"><?= icon('user') ?></span><strong>درباره من</strong><small>داستان، حقایق و رزومه</small></a>
      <a class="quick-card" href="<?= e(admin_url('section', ['key' => 'skills'])) ?>"><span class="quick-card__ico quick-card__ico--violet"><?= icon('telescope') ?></span><strong>مهارت‌ها و AI</strong><small>گروه‌ها و چیزهایی که یاد می‌گیری</small></a>
      <a class="quick-card" href="<?= e(admin_url('appearance')) ?>"><span class="quick-card__ico quick-card__ico--coral"><?= icon('palette') ?></span><strong>ظاهر و کاراکتر</strong><small>رنگ هودی، روز/شب و افکت‌ها</small></a>
      <a class="quick-card" href="<?= e(admin_url('seo')) ?>"><span class="quick-card__ico quick-card__ico--teal"><?= icon('search') ?></span><strong>سئو</strong><small>عنوان، توضیح و تصویر اشتراک‌گذاری</small></a>
      <a class="quick-card" href="<?= e(admin_url('media')) ?>"><span class="quick-card__ico quick-card__ico--amber"><?= icon('upload') ?></span><strong>رسانه‌ها</strong><small>آپلود کاور، تصویر و PDF</small></a>
    </div>
  </section>
</div>

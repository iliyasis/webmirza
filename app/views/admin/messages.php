<?php
/**
 * @var array<int,array<string,mixed>> $messages
 * @var string $filter
 * @var int $unread
 * @var int $total
 */
$tabs = [
    'all' => ['label' => 'همه', 'count' => $total],
    'unread' => ['label' => 'خوانده‌نشده', 'count' => $unread],
    'read' => ['label' => 'خوانده‌شده', 'count' => max(0, $total - $unread)],
];
?>
<div class="stack">
  <div class="page-intro">
    <div>
      <h2>پیام‌های دریافتی</h2>
      <p>پیام‌هایی که از فرم تماس سایت فرستاده شده‌اند. ایمیل فرستنده را می‌توانی با دکمه «پاسخ» در برنامه ایمیلت جواب بدهی.</p>
    </div>
  </div>

  <div class="tabs" role="tablist" aria-label="فیلتر پیام‌ها">
    <?php foreach ($tabs as $key => $tab): ?>
      <a class="tab<?= $filter === $key ? ' is-active' : '' ?>" href="<?= e(admin_url('messages', ['filter' => $key])) ?>" role="tab" aria-selected="<?= $filter === $key ? 'true' : 'false' ?>">
        <span><?= e($tab['label']) ?></span><span class="tab__count"><?= (int) $tab['count'] ?></span>
      </a>
    <?php endforeach; ?>
  </div>

  <?php if (empty($messages)): ?>
    <div class="acard">
      <div class="aempty aempty--lg">
        <span class="aempty__ico"><?= icon('mail') ?></span>
        <strong><?= $filter === 'all' ? 'هنوز پیامی نرسیده' : 'پیامی در این دسته نیست' ?></strong>
        <p>وقتی کسی فرم تماس سایت را پر کند، پیامش همین‌جا ذخیره می‌شود و در پیشخوان خبردار می‌شوی.</p>
      </div>
    </div>
  <?php else: ?>
    <div class="message-list">
      <?php foreach ($messages as $m): ?>
        <?php $isRead = !empty($m['is_read']); ?>
        <article class="message-card<?= $isRead ? '' : ' is-unread' ?>">
          <header class="message-card__head">
            <span class="message-card__avatar" aria-hidden="true"><?= e(mb_strtoupper(mb_substr((string) $m['name'], 0, 1))) ?></span>
            <div class="message-card__who">
              <div class="message-card__name">
                <strong><?= e((string) $m['name']) ?></strong>
                <a href="mailto:<?= e((string) $m['email']) ?>" dir="ltr"><?= e((string) $m['email']) ?></a>
                <?php if (!$isRead): ?><span class="pill pill--new">جدید</span><?php endif; ?>
              </div>
              <small>
                <span><?= e(format_dt((string) $m['created_at'])) ?></span>
                <span class="dot-sep">·</span>
                <span><?= ($m['locale'] ?? 'en') === 'fa' ? 'ارسال از نسخه فارسی' : 'Sent from English version' ?></span>
              </small>
            </div>
            <div class="message-card__actions">
              <a class="abtn abtn--ghost abtn--small" href="mailto:<?= e((string) $m['email']) ?>?subject=<?= e(rawurlencode('Re: ' . ((string) $m['subject'] ?: 'Your message'))) ?>"><?= icon('send') ?><span>پاسخ</span></a>
              <form method="post" action="<?= e(admin_url('messages')) ?>">
                <?= csrf_field() ?><input type="hidden" name="action" value="message_read"><input type="hidden" name="id" value="<?= (int) $m['id'] ?>"><input type="hidden" name="filter" value="<?= e($filter) ?>"><input type="hidden" name="read" value="<?= $isRead ? '0' : '1' ?>">
                <button class="abtn abtn--ghost abtn--small" type="submit" title="<?= $isRead ? 'علامت‌گذاری به‌عنوان خوانده‌نشده' : 'علامت‌گذاری به‌عنوان خوانده‌شده' ?>"><?= icon($isRead ? 'eye-off' : 'check') ?><span><?= $isRead ? 'خوانده‌نشده' : 'خوانده شد' ?></span></button>
              </form>
              <form method="post" action="<?= e(admin_url('messages')) ?>" data-confirm="پیام «<?= e((string) $m['name']) ?>» برای همیشه حذف شود؟">
                <?= csrf_field() ?><input type="hidden" name="action" value="message_delete"><input type="hidden" name="id" value="<?= (int) $m['id'] ?>"><input type="hidden" name="filter" value="<?= e($filter) ?>">
                <button class="iconbtn iconbtn--danger" type="submit" title="حذف پیام" aria-label="حذف پیام"><?= icon('trash') ?></button>
              </form>
            </div>
          </header>
          <div class="message-card__subject"><?= e((string) $m['subject'] ?: 'بدون موضوع') ?></div>
          <div class="message-card__body"><?= nl2br(e((string) $m['body'])) ?></div>
        </article>
      <?php endforeach; ?>
    </div>
  <?php endif; ?>
</div>

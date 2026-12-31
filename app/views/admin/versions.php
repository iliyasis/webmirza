<?php
/**
 * @var array<int,array<string,mixed>> $versions
 * @var array<string,mixed>|null $draftRow
 * @var array<string,mixed>|null $publishedRow
 * @var array<int,string> $validationErrors
 * @var int $projectsCount
 * @var int $sectionsCount
 */
$errorsCount = count($validationErrors);
?>
<div class="stack">
  <div class="page-intro">
    <div>
      <h2>نسخه‌ها و انتشار</h2>
      <p>هر بار که منتشر می‌کنی، یک نسخه کامل و تغییرناپذیر از سایت ساخته می‌شود. اگر چیزی اشتباه شد، می‌توانی هر نسخه قدیمی را دوباره منتشر کنی.</p>
    </div>
  </div>

  <div class="dash-grid">
    <section class="acard publish-card">
      <div class="acard__head">
        <h3><?= icon('upload') ?><span>انتشار پیش‌نویس فعلی</span></h3>
        <span class="pill <?= $errorsCount === 0 ? 'pill--ok' : 'pill--warn' ?>"><?= $errorsCount === 0 ? 'آماده انتشار' : $errorsCount . ' خطا' ?></span>
      </div>
      <div class="acard__body form-stack">
        <dl class="meta-list meta-list--plain">
          <div><dt>وضعیت پیش‌نویس</dt><dd><?= $draftRow ? e(format_dt((string) ($draftRow['updated_at'] ?? $draftRow['created_at']))) : 'بدون پیش‌نویس جدا' ?></dd></div>
          <div><dt>آخرین انتشار عمومی</dt><dd><?= $publishedRow ? e(format_dt((string) ($publishedRow['published_at'] ?? $publishedRow['updated_at']))) : 'هنوز منتشر نشده' ?></dd></div>
          <div><dt>محتوای پیش‌نویس</dt><dd><?= (int) $projectsCount ?> پروژه · <?= (int) $sectionsCount ?> بخش</dd></div>
        </dl>
        <?php if ($errorsCount > 0): ?>
          <ul class="issue-list">
            <?php foreach ($validationErrors as $err): ?><li><?= icon('alert') ?><span><?= e($err) ?></span></li><?php endforeach; ?>
          </ul>
          <p class="form-note form-note--warn"><?= icon('info') ?><span>تا وقتی این خطاها برطرف نشوند، دکمه انتشار کار نمی‌کند. موارد را از صفحات مربوطه اصلاح کن.</span></p>
        <?php else: ?>
          <form class="publish-form" method="post" action="<?= e(admin_url('versions')) ?>" data-confirm="پیش‌نویس فعلی روی سایت عمومی منتشر شود؟">
            <?= csrf_field() ?>
            <input type="hidden" name="action" value="publish">
            <label class="afield">
              <span class="afield__label">یادداشت انتشار (اختیاری)</span>
              <input class="ainput" type="text" name="note" maxlength="200" placeholder="مثلاً: پروژه جدید + به‌روزرسانی مهارت‌ها">
            </label>
            <button class="abtn abtn--primary abtn--block" type="submit"><?= icon('upload') ?><span>انتشار روی سایت عمومی</span></button>
          </form>
        <?php endif; ?>
        <div class="dash-preview-links">
          <a class="text-btn" href="<?= e(admin_url('preview')) ?>"><?= icon('eye') ?><span>پیش‌نمایش پیش‌نویس</span></a>
          <a class="text-btn" href="<?= e(url('/')) ?>" target="_blank" rel="noopener"><?= icon('external') ?><span>مشاهده سایت عمومی</span></a>
        </div>
      </div>
    </section>

    <section class="acard help-card">
      <div class="acard__head"><h3><?= icon('info') ?><span>نسخه‌ها چطور کار می‌کنند؟</span></h3></div>
      <div class="acard__body">
        <ul class="tip-list tip-list--steps">
          <li><b>۱.</b><span><strong>پیش‌نویس</strong> فقط برای تو قابل مشاهده است و سایت عمومی را تغییر نمی‌دهد.</span></li>
          <li><b>۲.</b><span><strong>انتشار</strong> از پیش‌نویس یک نسخه کامل می‌سازد و آن را روی سایت عمومی می‌گذارد.</span></li>
          <li><b>۳.</b><span><strong>بازگردانی</strong> یک نسخه قدیمی را دوباره منتشر می‌کند و پیش‌نویس را هم با آن هماهنگ می‌کند.</span></li>
          <li><b>۴.</b><span><strong>بارگذاری در پیش‌نویس</strong> فقط محتوای نسخه را کپی می‌کند تا بتوانی قبل از انتشار تغییرش بدهی.</span></li>
        </ul>
      </div>
    </section>
  </div>

  <section class="acard">
    <div class="acard__head">
      <h3><?= icon('clock') ?><span>تاریخچه نسخه‌های منتشرشده</span></h3>
      <span class="pill pill--info"><?= count($versions) ?> نسخه</span>
    </div>
    <?php if (empty($versions)): ?>
      <div class="aempty">
        <span class="aempty__ico"><?= icon('clock') ?></span>
        <strong>هنوز نسخه‌ای منتشر نشده</strong>
        <p>اولین انتشار را از کارت بالا انجام بده.</p>
      </div>
    <?php else: ?>
      <ol class="version-list">
        <?php foreach ($versions as $v): ?>
          <?php $isCurrent = $v['status'] === 'published'; ?>
          <li class="version-row<?= $isCurrent ? ' is-current' : '' ?>">
            <span class="version-row__dot" aria-hidden="true"></span>
            <div class="version-row__body">
              <div class="version-row__title">
                <strong>نسخه #<?= (int) $v['id'] ?></strong>
                <?php if ($isCurrent): ?><span class="pill pill--ok"><?= icon('check') ?>نسخه فعلی سایت</span><?php else: ?><span class="pill pill--muted">بایگانی</span><?php endif; ?>
              </div>
              <p class="version-row__note"><?= e((string) ($v['note'] ?: 'بدون یادداشت')) ?></p>
              <small>
                <span>انتشار: <?= e(format_dt((string) ($v['published_at'] ?? $v['created_at']))) ?></span>
                <?php if (!empty($v['author'])): ?><span class="dot-sep">·</span><span>توسط <?= e((string) $v['author']) ?></span><?php endif; ?>
              </small>
            </div>
            <div class="version-row__actions">
              <?php if (!$isCurrent): ?>
                <form method="post" action="<?= e(admin_url('versions')) ?>" data-confirm="نسخه #<?= (int) $v['id'] ?> دوباره روی سایت عمومی منتشر شود؟ پیش‌نویس فعلی هم با این نسخه جایگزین می‌شود.">
                  <?= csrf_field() ?><input type="hidden" name="action" value="version_restore"><input type="hidden" name="id" value="<?= (int) $v['id'] ?>">
                  <button class="abtn abtn--primary abtn--small" type="submit"><?= icon('rotate') ?><span>بازگردانی و انتشار</span></button>
                </form>
              <?php endif; ?>
              <form method="post" action="<?= e(admin_url('versions')) ?>" data-confirm="محتوای نسخه #<?= (int) $v['id'] ?> در پیش‌نویس فعلی بارگذاری شود؟ (هنوز منتشر نمی‌شود)">
                <?= csrf_field() ?><input type="hidden" name="action" value="version_load"><input type="hidden" name="id" value="<?= (int) $v['id'] ?>">
                <button class="abtn abtn--ghost abtn--small" type="submit"><?= icon('download') ?><span>بارگذاری در پیش‌نویس</span></button>
              </form>
            </div>
          </li>
        <?php endforeach; ?>
      </ol>
    <?php endif; ?>
  </section>
</div>

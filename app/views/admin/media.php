<?php
/**
 * @var array<int,array<string,mixed>> $images
 * @var array<int,array<string,mixed>> $pdfs
 * @var array<int,bool> $usage
 * @var int $uploadMax
 * @var int $postMax
 */
use App\MediaLibrary;
$limit = min($uploadMax ?: 6291456, 6291456);
?>
<div class="stack">
  <div class="page-intro">
    <div>
      <h2>کتابخانه رسانه</h2>
      <p>تصاویر (برای کاور پروژه‌ها، تصویر سئو و رزومه) و فایل‌های PDF را اینجا نگه‌دار. تصاویر به‌صورت خودکار به WebP تبدیل و در صورت نیاز کوچک‌تر می‌شوند.</p>
    </div>
  </div>

  <section class="acard">
    <div class="acard__head">
      <h3><?= icon('upload') ?><span>آپلود فایل جدید</span></h3>
      <span class="pill pill--info">حداقلِ سقف سرور: <?= e(MediaLibrary::formatBytes($uploadMax ?: 0)) ?></span>
    </div>
    <div class="acard__body">
      <form class="upload-form" method="post" action="<?= e(admin_url('media')) ?>" enctype="multipart/form-data" data-upload-form data-upload-max="<?= (int) $limit ?>">
        <?= csrf_field() ?>
        <input type="hidden" name="action" value="media_upload">
        <div class="afield">
          <label class="afield__label" for="up-kind">نوع فایل</label>
          <select class="ainput" id="up-kind" name="kind" data-upload-kind>
            <option value="image">تصویر (JPG، PNG، WebP، GIF — حداکثر <?= e(MediaLibrary::formatBytes($limit)) ?>)</option>
            <option value="pdf">PDF (حداکثر ۱۰ مگابایت)</option>
          </select>
        </div>
        <div class="afield upload-form__file">
          <label class="afield__label" for="up-file">انتخاب فایل</label>
          <label class="dropzone" data-dropzone>
            <input id="up-file" type="file" name="file" required accept=".jpg,.jpeg,.png,.webp,.gif" data-upload-input>
            <span class="dropzone__ico"><?= icon('upload') ?></span>
            <span class="dropzone__text" data-dropzone-text>فایل را اینجا رها کن یا کلیک کن</span>
            <span class="dropzone__meta">JPG · PNG · WebP · GIF — تا <?= e(MediaLibrary::formatBytes($limit)) ?></span>
          </label>
        </div>
        <div class="afield afield--end">
          <button class="abtn abtn--primary" type="submit"><?= icon('upload') ?><span>آپلود</span></button>
        </div>
      </form>
      <?php if ($postMax > 0 && $postMax < $limit + 262144): ?>
        <p class="form-note form-note--warn"><?= icon('alert') ?><span>سقف <code>post_max_size</code> سرور (<?= e(MediaLibrary::formatBytes($postMax)) ?>) کمتر از حد معمول است؛ فایل‌های بزرگ‌تر ممکن است رد شوند.</span></p>
      <?php endif; ?>
    </div>
  </section>

  <section class="acard">
    <div class="acard__head">
      <h3><?= icon('image') ?><span>تصاویر</span></h3>
      <span class="pill pill--info"><?= count($images) ?> فایل</span>
    </div>
    <?php if (empty($images)): ?>
      <div class="aempty">
        <span class="aempty__ico"><?= icon('image') ?></span>
        <strong>هنوز تصویری آپلود نشده</strong>
        <p>اولین تصویر را از فرم بالا اضافه کن؛ بعد از آن می‌توانی آن را برای کاور پروژه یا تصویر سئو انتخاب کنی.</p>
      </div>
    <?php else: ?>
      <div class="media-grid">
        <?php foreach ($images as $m): ?>
          <?php $used = !empty($usage[(int) $m['id']]); ?>
          <article class="media-card">
            <div class="media-card__thumb">
              <img src="<?= e(media_url((string) $m['path'])) ?>" alt="<?= e((string) $m['original_name']) ?>" loading="lazy" decoding="async">
              <?php if ($used): ?><span class="media-card__used" title="در محتوای پیش‌نویس یا منتشرشده استفاده شده"><?= icon('check') ?>در حال استفاده</span><?php endif; ?>
            </div>
            <div class="media-card__body">
              <strong title="<?= e((string) $m['original_name']) ?>"><?= e((string) $m['original_name']) ?></strong>
              <small><?= $m['width'] ? (int) $m['width'] . '×' . (int) $m['height'] . ' · ' : '' ?><?= e(MediaLibrary::formatBytes((int) $m['size'])) ?> · <?= e(format_dt((string) $m['created_at'], 'Y/m/d')) ?></small>
              <code dir="ltr"><?= e((string) $m['path']) ?></code>
              <div class="media-card__actions">
                <button class="abtn abtn--ghost abtn--small" type="button" data-copy="<?= e((string) $m['path']) ?>"><?= icon('copy') ?><span>کپی مسیر</span></button>
                <form method="post" action="<?= e(admin_url('media')) ?>" data-confirm="<?= $used ? 'این فایل در محتوا استفاده شده و ممکن است حذف نشود. ادامه می‌دهی؟' : 'این فایل برای همیشه حذف شود؟' ?>">
                  <?= csrf_field() ?><input type="hidden" name="action" value="media_delete"><input type="hidden" name="id" value="<?= (int) $m['id'] ?>">
                  <button class="iconbtn iconbtn--danger" type="submit" title="حذف فایل" aria-label="حذف فایل"><?= icon('trash') ?></button>
                </form>
              </div>
            </div>
          </article>
        <?php endforeach; ?>
      </div>
    <?php endif; ?>
  </section>

  <section class="acard">
    <div class="acard__head">
      <h3><?= icon('file') ?><span>فایل‌های PDF</span></h3>
      <span class="pill pill--info"><?= count($pdfs) ?> فایل</span>
    </div>
    <?php if (empty($pdfs)): ?>
      <div class="aempty">
        <span class="aempty__ico"><?= icon('file') ?></span>
        <strong>هنوز PDF آپلود نشده</strong>
        <p>رزومه یا هر فایل PDF دیگری را با نوع «PDF» آپلود کن تا در تنظیمات سایت قابل انتخاب باشد.</p>
      </div>
    <?php else: ?>
      <ul class="pdf-list">
        <?php foreach ($pdfs as $m): ?>
          <?php $used = !empty($usage[(int) $m['id']]); ?>
          <li class="pdf-row">
            <span class="pdf-row__ico"><?= icon('file') ?></span>
            <div class="pdf-row__body">
              <strong><?= e((string) $m['original_name']) ?><?php if ($used): ?> <span class="pill pill--ok">در حال استفاده</span><?php endif; ?></strong>
              <small><?= e(MediaLibrary::formatBytes((int) $m['size'])) ?> · <?= e(format_dt((string) $m['created_at'], 'Y/m/d')) ?> · <span dir="ltr"><?= e((string) $m['path']) ?></span></small>
            </div>
            <div class="pdf-row__actions">
              <a class="iconbtn" href="<?= e(media_url((string) $m['path'])) ?>" target="_blank" rel="noopener" title="باز کردن PDF" aria-label="باز کردن PDF"><?= icon('eye') ?></a>
              <button class="iconbtn" type="button" data-copy="<?= e((string) $m['path']) ?>" title="کپی مسیر" aria-label="کپی مسیر فایل"><?= icon('copy') ?></button>
              <form method="post" action="<?= e(admin_url('media')) ?>" data-confirm="<?= $used ? 'این فایل در محتوا استفاده شده و ممکن است حذف نشود. ادامه می‌دهی؟' : 'این فایل برای همیشه حذف شود؟' ?>">
                <?= csrf_field() ?><input type="hidden" name="action" value="media_delete"><input type="hidden" name="id" value="<?= (int) $m['id'] ?>">
                <button class="iconbtn iconbtn--danger" type="submit" title="حذف فایل" aria-label="حذف فایل"><?= icon('trash') ?></button>
              </form>
            </div>
          </li>
        <?php endforeach; ?>
      </ul>
    <?php endif; ?>
  </section>
</div>

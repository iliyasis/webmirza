<?php
/**
 * @var array<string,mixed> $seo
 */
$og = (string) ($seo['og_image'] ?? '');
?>
<form class="aform" method="post" action="<?= e(admin_url('seo')) ?>" data-dirty-guard>
  <?= csrf_field() ?>
  <input type="hidden" name="action" value="seo_save">

  <div class="aform__grid">
    <div class="aform__main">
      <section class="acard">
        <div class="acard__head">
          <h3><?= icon('search') ?><span>عنوان و توضیح در نتایج جستجو</span></h3>
        </div>
        <div class="acard__body form-stack">
          <?= adm_bi('seo[title]', $seo['title'], 'عنوان سئو', ['required' => true, 'hint' => 'بهتر است بین ۵۰ تا ۶۰ کاراکتر باشد.']) ?>
          <?= adm_bi('seo[description]', $seo['description'], 'توضیح متا', ['rows' => 3, 'hint' => 'حدود ۱۵۰ تا ۱۶۰ کاراکتر؛ خلاصه‌ای جذاب از سایت.']) ?>
        </div>
      </section>

      <section class="acard">
        <div class="acard__head">
          <h3><?= icon('image') ?><span>تصویر اشتراک‌گذاری (Open Graph)</span></h3>
        </div>
        <div class="acard__body form-stack">
          <div class="afield">
            <label class="afield__label" for="f-og">آدرس تصویر</label>
            <div class="input-action">
              <input class="ainput ainput--ltr" id="f-og" type="text" name="og_image" value="<?= e($og) ?>" dir="ltr" placeholder="/uploads/2026/01/og-cover.webp" data-media-target data-media-preview-input>
              <button type="button" class="abtn abtn--ghost abtn--small" data-media-open data-media-kind="image"><?= icon('image') ?><span>انتخاب تصویر</span></button>
            </div>
            <p class="afield__hint">اندازه پیشنهادی ۱۲۰۰×۶۳۰ پیکسل. اگر خالی باشد از تصویر پیش‌فرض سایت استفاده می‌شود.</p>
          </div>
          <div class="og-preview" data-og-preview>
            <div class="og-preview__img">
              <img src="<?= e($og !== '' ? media_url($og) : asset('/assets/img/island-poster.svg')) ?>" alt="" data-og-image data-og-fallback="<?= e(asset('/assets/img/island-poster.svg')) ?>">
            </div>
            <div class="og-preview__body">
              <small><?= e(parse_url(base_url(), PHP_URL_HOST) ?: 'webmirza') ?></small>
              <strong data-og-title><?= e(loc_raw($seo['title'], 'en')) ?></strong>
              <p data-og-desc><?= e(str_limit(loc_raw($seo['description'], 'en'), 120)) ?></p>
            </div>
          </div>
        </div>
      </section>
    </div>

    <aside class="aform__side">
      <section class="acard acard--sticky">
        <div class="acard__head">
          <h3><?= icon('save') ?><span>ذخیره تغییرات</span></h3>
        </div>
        <div class="acard__body">
          <p class="side-note">عنوان و توضیح سئو در تگ‌های title، meta description و کارت‌های شبکه‌های اجتماعی استفاده می‌شود.</p>
          <button class="abtn abtn--primary abtn--block" type="submit"><?= icon('save') ?><span>ذخیره پیش‌نویس</span></button>
        </div>
      </section>
      <section class="acard">
        <div class="acard__head"><h3><?= icon('info') ?><span>نکته‌ها</span></h3></div>
        <div class="acard__body">
          <ul class="tip-list">
            <li>عنوان انگلیسی الزامی است؛ فارسی در نسخه فارسی استفاده می‌شود.</li>
            <li>برای هر پروژه یک صفحه اختصاصی با عنوان و توضیح خودش ساخته می‌شود.</li>
            <li>نقشه سایت و robots.txt به‌صورت خودکار از همین محتوا ساخته می‌شوند.</li>
          </ul>
        </div>
      </section>
    </aside>
  </div>
</form>

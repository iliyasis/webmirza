<?php
/**
 * @var array<string,mixed> $settings
 * @var array<int,array<string,mixed>> $pdfs
 */
use App\Content;
$hero = $settings['hero'];
$resume = (string) ($settings['resume'] ?? '');
?>
<form class="aform" method="post" action="<?= e(admin_url('site')) ?>" data-dirty-guard>
  <?= csrf_field() ?>
  <input type="hidden" name="action" value="site_save">

  <div class="aform__grid">
    <div class="aform__main">
      <section class="acard">
        <div class="acard__head">
          <h3><?= icon('globe') ?><span>هویت سایت</span></h3>
        </div>
        <div class="acard__body form-stack">
          <div class="form-cols">
            <?= adm_field('brand', (string) $settings['brand'], 'نام برند', ['required' => true, 'placeholder' => 'webmirza', 'hint' => 'در لوگو، فوتر و عنوان‌ها استفاده می‌شود.']) ?>
            <?= adm_field('default_locale', (string) $settings['default_locale'], 'زبان پیش‌فرض', [], ['en' => 'English (پیش‌فرض)', 'fa' => 'فارسی']) ?>
          </div>
          <div class="afield">
            <label class="afield__label" for="f-resume">فایل رزومه (PDF)</label>
            <div class="input-action">
              <input class="ainput ainput--ltr" id="f-resume" type="text" name="resume" value="<?= e($resume) ?>" dir="ltr" placeholder="/uploads/2026/01/resume.pdf" data-media-target>
              <button type="button" class="abtn abtn--ghost abtn--small" data-media-open data-media-kind="pdf"><?= icon('folder') ?><span>انتخاب PDF</span></button>
            </div>
            <p class="afield__hint">اگر خالی باشد، دکمه «دانلود رزومه» در سایت نمایش داده نمی‌شود. PDF را از <a class="inline-link" href="<?= e(admin_url('media')) ?>">کتابخانه رسانه</a> آپلود کن.</p>
            <?php if (!empty($pdfs)): ?>
              <div class="chip-row">
                <?php foreach (array_slice($pdfs, 0, 4) as $pdf): ?>
                  <button type="button" class="pick-chip" data-fill-target="#f-resume" data-fill-value="<?= e((string) $pdf['path']) ?>"><?= icon('file') ?><span><?= e((string) $pdf['original_name']) ?></span></button>
                <?php endforeach; ?>
              </div>
            <?php endif; ?>
          </div>
        </div>
      </section>

      <section class="acard">
        <div class="acard__head">
          <h3><?= icon('sparkles') ?><span>بخش قهرمان (Hero)</span></h3>
          <span class="pill pill--info">بالای صفحه اصلی</span>
        </div>
        <div class="acard__body form-stack">
          <?= adm_bi('hero[eyebrow]', $hero['eyebrow'], 'برچسب کوچک بالای عنوان', ['placeholder' => "Hello, I'm WebMirza"]) ?>
          <?= adm_bi('hero[title]', $hero['title'], 'عنوان اصلی', ['rows' => 2, 'required' => true, 'placeholder' => 'I build little worlds for the web.']) ?>
          <?= adm_bi('hero[subtitle]', $hero['subtitle'], 'زیرعنوان', ['rows' => 3, 'placeholder' => 'A short introduction…']) ?>
          <div class="form-cols">
            <?= adm_bi('hero[primary_cta]', $hero['primary_cta'], 'دکمه اصلی', ['placeholder' => 'Step inside']) ?>
            <?= adm_bi('hero[secondary_cta]', $hero['secondary_cta'], 'دکمه دوم', ['placeholder' => 'Peek at projects']) ?>
          </div>
          <p class="form-note"><?= icon('info') ?><span>اگر ترجمه فارسی یک فیلد را خالی بگذاری، همان متن انگلیسی در نسخه فارسی هم نمایش داده می‌شود.</span></p>
        </div>
      </section>
    </div>

    <aside class="aform__side">
      <section class="acard acard--sticky">
        <div class="acard__head">
          <h3><?= icon('save') ?><span>ذخیره تغییرات</span></h3>
        </div>
        <div class="acard__body">
          <p class="side-note">تغییرات اول در «پیش‌نویس» ذخیره می‌شود و تا وقتی از صفحه نسخه‌ها منتشر نکنی، سایت عمومی تغییری نمی‌کند.</p>
          <button class="abtn abtn--primary abtn--block" type="submit"><?= icon('save') ?><span>ذخیره پیش‌نویس</span></button>
          <a class="abtn abtn--ghost abtn--block abtn--small" href="<?= e(admin_url('preview')) ?>"><?= icon('eye') ?><span>پیش‌نمایش نتیجه</span></a>
        </div>
      </section>
    </aside>
  </div>
</form>

<?php
/**
 * @var array<string,mixed> $project
 * @var bool $isNew
 * @var bool $justSaved
 */
$cover = (string) $project['cover'];
$isVisible = !empty($project['visible']);
$publicHref = !$isNew && $isVisible ? public_project_url('en', (string) $project['slug']) . '?preview=1' : '';
$previewHome = url('/?preview=1');
?>
<form class="aform" method="post" action="<?= e(admin_url('project')) ?>" data-dirty-guard>
  <?= csrf_field() ?>
  <input type="hidden" name="action" value="project_save">
  <input type="hidden" name="id" value="<?= e((string) $project['id']) ?>">

  <div class="aform__grid">
    <div class="aform__main">
      <section class="acard">
        <div class="acard__head">
          <h3><?= icon('folder') ?><span><?= $isNew ? 'اطلاعات پروژه جدید' : 'اطلاعات پروژه' ?></span></h3>
          <?php if ($justSaved && !$isNew): ?><span class="pill pill--ok"><?= icon('check') ?>ذخیره شد</span><?php endif; ?>
        </div>
        <div class="acard__body form-stack">
          <?= adm_bi('title', $project['title'], 'عنوان پروژه', ['required' => true, 'placeholder' => 'My Awesome Project']) ?>
          <div class="afield">
            <label class="afield__label" for="f-slug">نامک (Slug) <b class="req">*</b></label>
            <div class="slug-input">
              <span class="slug-input__prefix" dir="ltr">/projects/</span>
              <input class="ainput ainput--ltr" id="f-slug" type="text" name="slug" value="<?= e((string) $project['slug']) ?>" dir="ltr" placeholder="my-awesome-project" data-slug-input data-slug-source='[name="title[en]"]' data-slug-locked="<?= !$isNew && (string) $project['slug'] !== '' ? '1' : '0' ?>" pattern="[a-z0-9\-]*">
            </div>
            <p class="afield__hint">فقط حروف کوچک انگلیسی، عدد و خط تیره. اگر خالی بگذاری، خودکار از عنوان انگلیسی ساخته می‌شود. تغییر نامک بعد از انتشار، لینک قبلی را از کار می‌اندازد.</p>
          </div>
          <?= adm_bi('summary', $project['summary'], 'خلاصه پروژه', ['rows' => 2, 'placeholder' => 'One or two lines shown on the project card.']) ?>
          <?= adm_bi('description', $project['description'], 'توضیح کامل', ['rows' => 8, 'placeholder' => 'Tell the story of this project…', 'hint' => 'برای پاراگراف جدید یک خط خالی بگذار.']) ?>
        </div>
      </section>

      <section class="acard">
        <div class="acard__head">
          <h3><?= icon('image') ?><span>تصویر کاور</span></h3>
        </div>
        <div class="acard__body form-stack">
          <div class="cover-field">
            <div class="cover-field__preview" data-media-preview>
              <?php if ($cover !== ''): ?><img src="<?= e(media_url($cover)) ?>" alt="پیش‌نمایش کاور"><?php else: ?><span class="cover-field__empty"><?= icon('image') ?><small>بدون کاور</small></span><?php endif; ?>
            </div>
            <div class="cover-field__controls">
              <div class="input-action">
                <input class="ainput ainput--ltr" type="text" name="cover" id="f-cover" value="<?= e($cover) ?>" dir="ltr" placeholder="/uploads/2026/01/cover.webp" data-media-target data-media-preview-input>
                <button type="button" class="abtn abtn--ghost abtn--small" data-media-open data-media-kind="image"><?= icon('folder') ?><span>انتخاب از رسانه</span></button>
              </div>
              <p class="afield__hint">نسبت پیشنهادی ۱۶:۱۰ (مثلاً ۱۲۰۰×۷۵۰). اگر کاور خالی باشد، یک پس‌زمینه رنگی ساده نمایش داده می‌شود.</p>
              <button type="button" class="text-btn text-btn--danger" data-clear-target="#f-cover"<?= $cover === '' ? ' hidden' : '' ?>><?= icon('trash') ?><span>حذف کاور</span></button>
            </div>
          </div>
        </div>
      </section>

      <section class="acard">
        <div class="acard__head">
          <h3><?= icon('link') ?><span>لینک‌ها</span></h3>
        </div>
        <div class="acard__body form-stack">
          <div class="form-cols">
            <?= adm_field('demo_url', (string) $project['demo_url'], 'لینک نسخه آنلاین', ['class' => 'ainput--ltr', 'dir' => 'ltr', 'placeholder' => 'https://example.com', 'hint' => 'می‌تواند مسیر داخلی مثل / هم باشد.']) ?>
            <?= adm_field('github_url', (string) $project['github_url'], 'لینک مخزن گیت‌هاب', ['class' => 'ainput--ltr', 'dir' => 'ltr', 'placeholder' => 'https://github.com/username/repo']) ?>
          </div>
        </div>
      </section>
    </div>

    <aside class="aform__side">
      <section class="acard acard--sticky">
        <div class="acard__head">
          <h3><?= icon('settings') ?><span>تنظیمات نمایش</span></h3>
        </div>
        <div class="acard__body form-stack">
          <div class="form-cols form-cols--tight">
            <?= adm_field('folder', (string) $project['folder'], 'پوشه در WebMirza OS', [], ['web' => 'وب (web)', 'ai' => 'هوش مصنوعی (ai)', 'experiments' => 'آزمایش‌ها (experiments)']) ?>
            <?= adm_field('status', (string) $project['status'], 'وضعیت', [], ['live' => 'منتشرشده (live)', 'wip' => 'در حال ساخت (wip)', 'archived' => 'بایگانی (archived)']) ?>
          </div>
          <div class="form-cols form-cols--tight">
            <?= adm_field('year', (string) $project['year'], 'سال', ['class' => 'ainput--ltr', 'placeholder' => '2026', 'maxlength' => '12']) ?>
            <?= adm_field('sort', (int) $project['sort'], 'ترتیب نمایش', ['type' => 'number', 'class' => 'ainput--ltr', 'attrs' => ['min' => '0', 'step' => '1'], 'hint' => 'عدد کمتر = بالاتر']) ?>
          </div>
          <?= adm_field('tech', implode(', ', $project['tech']), 'تکنولوژی‌ها', ['class' => 'ainput--ltr', 'dir' => 'ltr', 'placeholder' => 'PHP, MySQL, Three.js', 'hint' => 'با ویرگول جدا کن.']) ?>
          <div class="check-stack">
            <?= adm_check('visible', $isVisible, 'در سایت نمایش داده شود', 'اگر خاموش باشد فقط در پیش‌نویس می‌ماند.') ?>
            <?= adm_check('featured', !empty($project['featured']), 'پروژه ویژه', 'با نشان ستاره در کارت پروژه مشخص می‌شود.') ?>
          </div>
          <div class="form-actions">
            <button class="abtn abtn--primary abtn--block" type="submit"><?= icon('save') ?><span><?= $isNew ? 'ساختن پروژه' : 'ذخیره تغییرات' ?></span></button>
            <?php if ($publicHref !== ''): ?>
              <a class="abtn abtn--ghost abtn--block abtn--small" href="<?= e($publicHref) ?>" target="_blank" rel="noopener"><?= icon('eye') ?><span>دیدن صفحه پروژه (پیش‌نویس)</span></a>
            <?php endif; ?>
            <a class="abtn abtn--ghost abtn--block abtn--small" href="<?= e(admin_url('projects')) ?>"><?= icon('arrow-right') ?><span>بازگشت به پروژه‌ها</span></a>
          </div>
        </div>
      </section>
      <?php if ($isNew): ?>
        <section class="acard">
          <div class="acard__body">
            <p class="side-note"><?= icon('info') ?><span>پروژه جدید بعد از ذخیره در پیش‌نویس ساخته می‌شود. برای دیده‌شدن در سایت عمومی، از صفحه <a class="inline-link" href="<?= e(admin_url('versions')) ?>">نسخه‌ها</a> منتشرش کن.</span></p>
          </div>
        </section>
      <?php endif; ?>
    </aside>
  </div>
</form>

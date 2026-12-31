<?php
/**
 * @var array<int,array<string,mixed>> $core
 * @var array<int,array<string,mixed>> $custom
 * @var array<string,string> $customTypes
 */
$coreMeta = [
    'about' => ['icon' => 'user', 'where' => 'اتاق کار · میز تحریر', 'hint' => 'داستان، حقایق و رزومه'],
    'projects' => ['icon' => 'monitor', 'where' => 'اتاق کار · مانیتور', 'hint' => 'نمایش وب‌سایت پروژه‌ها (WebMirza OS)'],
    'skills' => ['icon' => 'telescope', 'where' => 'جزیره · تلسکوپ', 'hint' => 'گروه‌های مهارت و یادگیری هوش مصنوعی'],
    'journey' => ['icon' => 'map', 'where' => 'جزیره · دفترچه', 'hint' => 'خط زمانی مسیر'],
    'contact' => ['icon' => 'radio', 'where' => 'اتاق کار · رادیو', 'hint' => 'ایمیل، شبکه‌ها و فرم تماس'],
];
$customIcons = ['cards' => 'layers', 'text' => 'notebook', 'timeline' => 'map', 'links' => 'link'];
?>
<div class="stack">
  <div class="page-intro">
    <div>
      <h2>بخش‌های سایت</h2>
      <p>هر بخش روی یکی از اشیای دنیای سه‌بعدی نشسته است. می‌توانی ترتیب منو را عوض کنی، بخشی را خاموش یا ویرایش کنی یا بخش سفارشی تازه‌ای بسازی.</p>
    </div>
    <a class="abtn abtn--ghost" href="<?= e(admin_url('preview')) ?>"><?= icon('eye') ?><span>دیدن نتیجه</span></a>
  </div>

  <section class="acard">
    <div class="acard__head">
      <h3><?= icon('layers') ?><span>بخش‌های اصلی</span></h3>
      <span class="pill pill--info">۵ بخش ثابت</span>
    </div>
    <ul class="section-list">
      <?php foreach ($core as $i => $section): ?>
        <?php $meta = $coreMeta[$section['key']] ?? ['icon' => 'sparkles', 'where' => 'دنیای کوچک', 'hint' => '']; ?>
        <li class="section-row<?= $section['enabled'] ? '' : ' is-off' ?>">
          <span class="section-row__move">
            <form method="post" action="<?= e(admin_url('sections')) ?>">
              <?= csrf_field() ?><input type="hidden" name="action" value="core_move"><input type="hidden" name="key" value="<?= e((string) $section['key']) ?>"><input type="hidden" name="dir" value="-1">
              <button class="iconbtn" type="submit" title="انتقال به بالا" aria-label="انتقال <?= e(loc_raw($section['title'], 'fa')) ?> به بالا" <?= $i === 0 ? 'disabled' : '' ?>><?= icon('chevron-up') ?></button>
            </form>
            <form method="post" action="<?= e(admin_url('sections')) ?>">
              <?= csrf_field() ?><input type="hidden" name="action" value="core_move"><input type="hidden" name="key" value="<?= e((string) $section['key']) ?>"><input type="hidden" name="dir" value="1">
              <button class="iconbtn" type="submit" title="انتقال به پایین" aria-label="انتقال <?= e(loc_raw($section['title'], 'fa')) ?> به پایین" <?= $i === count($core) - 1 ? 'disabled' : '' ?>><?= icon('chevron-down') ?></button>
            </form>
          </span>
          <span class="section-row__ico"><?= icon($meta['icon']) ?></span>
          <div class="section-row__body">
            <div class="section-row__title">
              <strong><?= e(loc_raw($section['title'], 'fa') ?: loc_raw($section['title'], 'en')) ?></strong>
              <span class="tag tag--code"><?= e((string) $section['key']) ?></span>
              <span class="pill <?= $section['enabled'] ? 'pill--ok' : 'pill--muted' ?>"><?= $section['enabled'] ? 'فعال' : 'خاموش' ?></span>
            </div>
            <p><?= e($meta['where']) ?> <span class="dot-sep">·</span> <?= e($meta['hint']) ?></p>
            <small>منو: <?= e(loc_raw($section['nav'], 'fa') ?: loc_raw($section['nav'], 'en')) ?> <span class="dot-sep">·</span> EN: <?= e(loc_raw($section['title'], 'en')) ?></small>
          </div>
          <div class="section-row__actions">
            <form method="post" action="<?= e(admin_url('sections')) ?>">
              <?= csrf_field() ?><input type="hidden" name="action" value="core_toggle"><input type="hidden" name="key" value="<?= e((string) $section['key']) ?>">
              <button class="abtn abtn--ghost abtn--small" type="submit"><?= icon($section['enabled'] ? 'eye-off' : 'eye') ?><span><?= $section['enabled'] ? 'خاموش کن' : 'روشن کن' ?></span></button>
            </form>
            <a class="abtn abtn--primary abtn--small" href="<?= e(admin_url('section', ['key' => $section['key']])) ?>"><?= icon('edit') ?><span>ویرایش</span></a>
          </div>
        </li>
      <?php endforeach; ?>
    </ul>
  </section>

  <section class="acard">
    <div class="acard__head">
      <h3><?= icon('notebook') ?><span>بخش‌های سفارشی</span></h3>
      <span class="pill pill--info"><?= count($custom) ?> بخش</span>
    </div>
    <?php if (empty($custom)): ?>
      <div class="aempty">
        <span class="aempty__ico"><?= icon('notebook') ?></span>
        <strong>هنوز بخش سفارشی نداری</strong>
        <p>می‌توانی یادداشت‌ها، لینک‌های موردعلاقه، خط زمانی مطالعه یا هر چیز دیگری را از فرم پایین اضافه کنی.</p>
      </div>
    <?php else: ?>
      <ul class="section-list">
        <?php foreach ($custom as $i => $cs): ?>
          <li class="section-row<?= $cs['enabled'] ? '' : ' is-off' ?>">
            <span class="section-row__move">
              <form method="post" action="<?= e(admin_url('sections')) ?>">
                <?= csrf_field() ?><input type="hidden" name="action" value="custom_move"><input type="hidden" name="id" value="<?= e((string) $cs['id']) ?>"><input type="hidden" name="dir" value="-1">
                <button class="iconbtn" type="submit" title="انتقال به بالا" aria-label="انتقال به بالا" <?= $i === 0 ? 'disabled' : '' ?>><?= icon('chevron-up') ?></button>
              </form>
              <form method="post" action="<?= e(admin_url('sections')) ?>">
                <?= csrf_field() ?><input type="hidden" name="action" value="custom_move"><input type="hidden" name="id" value="<?= e((string) $cs['id']) ?>"><input type="hidden" name="dir" value="1">
                <button class="iconbtn" type="submit" title="انتقال به پایین" aria-label="انتقال به پایین" <?= $i === count($custom) - 1 ? 'disabled' : '' ?>><?= icon('chevron-down') ?></button>
              </form>
            </span>
            <span class="section-row__ico section-row__ico--custom"><?= icon($customIcons[$cs['type']] ?? 'layers') ?></span>
            <div class="section-row__body">
              <div class="section-row__title">
                <strong><?= e(loc_raw($cs['title'], 'fa') ?: loc_raw($cs['title'], 'en')) ?></strong>
                <span class="tag"><?= e($customTypes[$cs['type']] ?? $cs['type']) ?></span>
                <span class="pill <?= $cs['enabled'] ? 'pill--ok' : 'pill--muted' ?>"><?= $cs['enabled'] ? 'فعال' : 'خاموش' ?></span>
              </div>
              <p><?= count($cs['items']) ?> آیتم <span class="dot-sep">·</span> منو: <?= e(loc_raw($cs['nav'], 'fa') ?: loc_raw($cs['nav'], 'en') ?: '—') ?></p>
              <small>شناسه: <?= e((string) $cs['id']) ?> <span class="dot-sep">·</span> EN: <?= e(loc_raw($cs['title'], 'en')) ?></small>
            </div>
            <div class="section-row__actions">
              <form method="post" action="<?= e(admin_url('sections')) ?>">
                <?= csrf_field() ?><input type="hidden" name="action" value="custom_toggle"><input type="hidden" name="id" value="<?= e((string) $cs['id']) ?>">
                <button class="abtn abtn--ghost abtn--small" type="submit"><?= icon($cs['enabled'] ? 'eye-off' : 'eye') ?><span><?= $cs['enabled'] ? 'خاموش' : 'روشن' ?></span></button>
              </form>
              <a class="abtn abtn--primary abtn--small" href="<?= e(admin_url('custom', ['id' => $cs['id']])) ?>"><?= icon('edit') ?><span>ویرایش</span></a>
              <form method="post" action="<?= e(admin_url('sections')) ?>" data-confirm="بخش «<?= e(loc_raw($cs['title'], 'fa') ?: loc_raw($cs['title'], 'en')) ?>» و همه آیتم‌هایش از پیش‌نویس حذف شود؟">
                <?= csrf_field() ?><input type="hidden" name="action" value="custom_delete"><input type="hidden" name="id" value="<?= e((string) $cs['id']) ?>">
                <button class="iconbtn iconbtn--danger" type="submit" title="حذف بخش" aria-label="حذف بخش"><?= icon('trash') ?></button>
              </form>
            </div>
          </li>
        <?php endforeach; ?>
      </ul>
    <?php endif; ?>
  </section>

  <section class="acard">
    <div class="acard__head">
      <h3><?= icon('plus') ?><span>ساخت بخش سفارشی جدید</span></h3>
    </div>
    <div class="acard__body">
      <form class="create-section" method="post" action="<?= e(admin_url('sections')) ?>">
        <?= csrf_field() ?>
        <input type="hidden" name="action" value="custom_create">
        <div class="form-cols">
          <div class="afield">
            <label class="afield__label" for="new-title-en">عنوان انگلیسی <b class="req">*</b></label>
            <input class="ainput ainput--ltr" id="new-title-en" type="text" name="title[en]" required placeholder="Bookmarks" data-slug-target="#new-custom-type" data-auto-id>
          </div>
          <div class="afield">
            <label class="afield__label" for="new-title-fa">عنوان فارسی</label>
            <input class="ainput ainput--fa" id="new-title-fa" type="text" name="title[fa]" dir="rtl" lang="fa" placeholder="نشان‌شده‌ها">
          </div>
          <div class="afield">
            <label class="afield__label" for="new-custom-type">نوع نمایش</label>
            <select class="ainput" id="new-custom-type" name="type">
              <?php foreach ($customTypes as $typeKey => $typeLabel): ?>
                <option value="<?= e($typeKey) ?>"><?= e($typeLabel) ?></option>
              <?php endforeach; ?>
            </select>
          </div>
          <div class="afield afield--end">
            <button class="abtn abtn--primary abtn--block" type="submit"><?= icon('plus') ?><span>ساختن بخش</span></button>
          </div>
        </div>
        <p class="form-note"><?= icon('info') ?><span>بعد از ساختن، به صفحه ویرایش همان بخش می‌روی تا متن‌ها و آیتم‌ها را کامل کنی. بخش‌های سفارشی در دفترچه (پنل «بیشتر») و انتهای نسخه ساده نمایش داده می‌شوند.</span></p>
      </form>
    </div>
  </section>
</div>

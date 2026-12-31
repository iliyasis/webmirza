<?php
/**
 * @var array<string,mixed> $appearance
 */
$mode = (string) $appearance['time_mode'];
$modes = [
    'auto' => ['title' => 'خودکار', 'text' => 'بر اساس ساعت محلی مرورگر بین روز و شب جابه‌جا می‌شود.', 'icon' => 'sparkles'],
    'day' => ['title' => 'همیشه روز', 'text' => 'آسمان آبی، ابرهای روشن و نور گرم.', 'icon' => 'sun'],
    'night' => ['title' => 'همیشه شب', 'text' => 'ستاره‌ها، ماه و چراغ‌های گرم اتاق.', 'icon' => 'moon'],
];
$presets = ['#e3a43b' => 'خردلی', '#e88366' => 'مرجانی', '#3f8f95' => 'فیروزه‌ای', '#7c6bd6' => 'بنفش', '#d9584f' => 'قرمز'];
?>
<form class="aform" method="post" action="<?= e(admin_url('appearance')) ?>" data-dirty-guard>
  <?= csrf_field() ?>
  <input type="hidden" name="action" value="appearance_save">

  <div class="aform__grid">
    <div class="aform__main">
      <section class="acard">
        <div class="acard__head">
          <h3><?= icon('clock') ?><span>حال‌وهوای جزیره</span></h3>
          <span class="pill pill--info">قابل تغییر توسط بازدیدکننده</span>
        </div>
        <div class="acard__body form-stack">
          <div class="mode-grid" role="radiogroup" aria-label="حالت زمان">
            <?php foreach ($modes as $key => $info): ?>
              <label class="mode-card">
                <input type="radio" name="time_mode" value="<?= e($key) ?>" <?= $mode === $key ? 'checked' : '' ?>>
                <span class="mode-card__body">
                  <span class="mode-card__ico mode-card__ico--<?= e($key) ?>"><?= icon($info['icon']) ?></span>
                  <strong><?= e($info['title']) ?></strong>
                  <small><?= e($info['text']) ?></small>
                </span>
              </label>
            <?php endforeach; ?>
          </div>
          <p class="form-note"><?= icon('info') ?><span>بازدیدکننده همیشه می‌تواند با دکمه خورشید/ماه در هدر، حالت روز و شب را دستی عوض کند. این تنظیم فقط حالت اولیه را تعیین می‌کند.</span></p>
        </div>
      </section>

      <section class="acard">
        <div class="acard__head">
          <h3><?= icon('palette') ?><span>هودی Mini Mirza</span></h3>
        </div>
        <div class="acard__body form-stack">
          <div class="color-row">
            <span class="color-preview" data-color-preview style="--swatch: <?= e((string) $appearance['hoodie_color']) ?>">
              <span class="color-preview__head"></span>
              <span class="color-preview__body"></span>
            </span>
            <div class="color-controls">
              <label class="afield__label" for="f-hoodie">رنگ هودی کاراکتر</label>
              <div class="input-action input-action--tight">
                <input type="color" id="f-hoodie" name="hoodie_color" value="<?= e((string) $appearance['hoodie_color']) ?>" data-color-input aria-label="انتخاب رنگ هودی">
                <input class="ainput ainput--ltr ainput--short" type="text" value="<?= e((string) $appearance['hoodie_color']) ?>" readonly data-color-text aria-label="کد رنگ هودی">
              </div>
              <div class="chip-row">
                <?php foreach ($presets as $hex => $name): ?>
                  <button type="button" class="swatch-btn" style="--swatch: <?= e($hex) ?>" data-color-preset="<?= e($hex) ?>" title="<?= e($name) ?>" aria-label="<?= e($name) ?>"></button>
                <?php endforeach; ?>
              </div>
            </div>
          </div>
          <p class="form-note"><?= icon('info') ?><span>رنگ بعد از ذخیره و انتشار، روی هودی Mini Mirza در صحنه سه‌بعدی اعمال می‌شود.</span></p>
        </div>
      </section>

      <section class="acard">
        <div class="acard__head">
          <h3><?= icon('sparkles') ?><span>جزئیات زنده صحنه</span></h3>
        </div>
        <div class="acard__body form-stack">
          <?= adm_check('show_cat', (bool) $appearance['show_cat'], 'گربه جزیره', 'گربه نارنجی روی چمن؛ با کلیک روی آن، دیالوگ‌های بامزه نشان داده می‌شود.') ?>
          <?= adm_check('show_fireflies', (bool) $appearance['show_fireflies'], 'کرم‌های شب‌تاب', 'در حالت شب، ذرات نورانی دور جزیره و اتاق می‌درخشند.') ?>
          <?= adm_check('show_clouds', (bool) $appearance['show_clouds'], 'ابرها و پرنده‌ها', 'ابرهای شناور و پرنده‌های چرخان دور جزیره.') ?>
          <p class="form-note"><?= icon('info') ?><span>خاموش کردن این موارد، صحنه را سبک‌تر هم می‌کند؛ مناسب دستگاه‌های ضعیف‌تر.</span></p>
        </div>
      </section>
    </div>

    <aside class="aform__side">
      <section class="acard acard--sticky">
        <div class="acard__head">
          <h3><?= icon('save') ?><span>ذخیره تغییرات</span></h3>
        </div>
        <div class="acard__body">
          <p class="side-note">این تنظیمات روی صحنه سه‌بعدی و نسخه ساده (Lite) اثر می‌گذارند.</p>
          <button class="abtn abtn--primary abtn--block" type="submit"><?= icon('save') ?><span>ذخیره پیش‌نویس</span></button>
          <a class="abtn abtn--ghost abtn--block abtn--small" href="<?= e(admin_url('preview')) ?>"><?= icon('eye') ?><span>پیش‌نمایش نتیجه</span></a>
        </div>
      </section>
    </aside>
  </div>
</form>

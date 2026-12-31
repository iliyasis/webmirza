<?php
/**
 * @var array<string,mixed> $section
 * @var array<string,string> $customTypes
 */
$items = $section['items'];
$typeHelp = [
    'cards' => 'آیتم‌ها به شکل کارت‌های رنگی کنار هم نمایش داده می‌شوند. عنوان، زیرعنوان (اختیاری) و متن هر کارت را وارد کن.',
    'text' => 'آیتم‌ها به شکل فهرست ساده با عنوان و متن نمایش داده می‌شوند.',
    'timeline' => 'زیرعنوان هر آیتم به‌عنوان برچسب دوره زمانی (مثلاً «۲۰۲۵») نمایش داده می‌شود.',
    'links' => 'عنوان و زیرعنوان هر آیتم در یک ردیف لینک نمایش داده می‌شود؛ آدرس لینک را پر کن.',
];
?>
<form class="aform" method="post" action="<?= e(admin_url('custom', ['id' => $section['id']])) ?>" data-dirty-guard>
  <?= csrf_field() ?>
  <input type="hidden" name="action" value="custom_save">
  <input type="hidden" name="id" value="<?= e((string) $section['id']) ?>">

  <div class="aform__grid">
    <div class="aform__main">
      <section class="acard">
        <div class="acard__head">
          <h3><?= icon('notebook') ?><span>اطلاعات بخش سفارشی</span></h3>
          <span class="tag tag--code"><?= e((string) $section['id']) ?></span>
        </div>
        <div class="acard__body form-stack">
          <?= adm_bi('title', $section['title'], 'عنوان بخش', ['required' => true, 'placeholder' => 'Bookmarks']) ?>
          <div class="form-cols">
            <?= adm_bi('nav', $section['nav'], 'برچسب در منو', ['placeholder' => 'یادداشت‌ها', 'hint' => 'در منوی نسخه سه‌بعدی زیر «بیشتر» و در نسخه ساده به‌عنوان لینک منو دیده می‌شود.']) ?>
            <div class="afield">
              <label class="afield__label" for="f-custom-type">نوع نمایش</label>
              <select class="ainput" id="f-custom-type" name="type" data-custom-type-select>
                <?php foreach ($customTypes as $typeKey => $typeLabel): ?><option value="<?= e($typeKey) ?>" <?= $section['type'] === $typeKey ? 'selected' : '' ?>><?= e($typeLabel) ?></option><?php endforeach; ?>
              </select>
              <?php foreach ($typeHelp as $tk => $help): ?><p class="afield__hint" data-type-help="<?= e($tk) ?>" <?= $section['type'] === $tk ? '' : 'hidden' ?>><?= e($help) ?></p><?php endforeach; ?>
            </div>
          </div>
          <?= adm_bi('eyebrow', $section['eyebrow'], 'برچسب کوچک بالای عنوان', ['placeholder' => 'From the notebook']) ?>
          <?= adm_bi('intro', $section['intro'], 'توضیح معرفی', ['rows' => 2, 'placeholder' => 'A short introduction…']) ?>
          <?= adm_bi('body', $section['body'], 'متن دلخواه (اختیاری)', ['rows' => 4, 'hint' => 'برای پاراگراف جدید یک خط خالی بگذار.']) ?>
        </div>
      </section>

      <section class="acard">
        <div class="acard__head">
          <h3><?= icon('layers') ?><span>آیتم‌های بخش</span></h3>
          <span class="pill pill--info"><?= count($items) ?> آیتم</span>
        </div>
        <div class="acard__body">
          <div class="rep" data-repeater="items">
            <div class="rep__list" data-rep-list>
              <?php foreach ($items as $i => $item): ?>
                <div class="rep__row" data-rep-row>
                  <?= adm_rep_tools('آیتم') ?>
                  <div class="rep__grid rep__grid--2">
                    <?= adm_bi("items[$i][title]", $item['title'], 'عنوان') ?>
                    <?= adm_bi("items[$i][subtitle]", $item['subtitle'], 'زیرعنوان / دوره زمانی (اختیاری)') ?>
                  </div>
                  <div class="rep__grid rep__grid--2">
                    <?= adm_bi("items[$i][body]", $item['body'], 'متن (اختیاری)', ['rows' => 2]) ?>
                    <div class="afield">
                      <label class="afield__label" for="ci-url-<?= $i ?>">آدرس لینک (اختیاری)</label>
                      <input class="ainput ainput--ltr" id="ci-url-<?= $i ?>" type="text" name="items[<?= $i ?>][url]" value="<?= e((string) $item['url']) ?>" dir="ltr" placeholder="https://example.com">
                    </div>
                  </div>
                </div>
              <?php endforeach; ?>
            </div>
            <p class="rep__empty" data-rep-empty <?= $items ? 'hidden' : '' ?>>هنوز آیتمی نداری. اولین مورد را اضافه کن.</p>
            <?= adm_rep_add('افزودن آیتم') ?>
            <template data-rep-template>
              <div class="rep__row" data-rep-row>
                <?= adm_rep_tools('آیتم') ?>
                <div class="rep__grid rep__grid--2">
                  <?= adm_bi('items[__INDEX__][title]', ['en' => '', 'fa' => ''], 'عنوان') ?>
                  <?= adm_bi('items[__INDEX__][subtitle]', ['en' => '', 'fa' => ''], 'زیرعنوان / دوره زمانی (اختیاری)') ?>
                </div>
                <div class="rep__grid rep__grid--2">
                  <?= adm_bi('items[__INDEX__][body]', ['en' => '', 'fa' => ''], 'متن (اختیاری)', ['rows' => 2]) ?>
                  <div class="afield">
                    <label class="afield__label">آدرس لینک (اختیاری)</label>
                    <input class="ainput ainput--ltr" type="text" name="items[__INDEX__][url]" dir="ltr" placeholder="https://example.com">
                  </div>
                </div>
              </div>
            </template>
          </div>
        </div>
      </section>
    </div>

    <aside class="aform__side">
      <section class="acard acard--sticky">
        <div class="acard__head">
          <h3><?= icon('save') ?><span>ذخیره تغییرات</span></h3>
        </div>
        <div class="acard__body form-stack">
          <?= adm_check('enabled', (bool) $section['enabled'], 'این بخش فعال باشد', 'بخش‌های خاموش در سایت نمایش داده نمی‌شوند.') ?>
          <button class="abtn abtn--primary abtn--block" type="submit"><?= icon('save') ?><span>ذخیره پیش‌نویس</span></button>
          <a class="abtn abtn--ghost abtn--block abtn--small" href="<?= e(admin_url('sections')) ?>"><?= icon('arrow-right') ?><span>بازگشت به بخش‌ها</span></a>
          <a class="abtn abtn--ghost abtn--block abtn--small" href="<?= e(admin_url('preview')) ?>"><?= icon('eye') ?><span>پیش‌نمایش نتیجه</span></a>
        </div>
      </section>
    </aside>
  </div>
</form>

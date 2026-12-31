<?php
/**
 * @var string $key
 * @var array<string,mixed> $section
 * @var string $label
 * @var array<string,string> $iconOptions
 */
use App\Content;

$facts = $section['facts'] ?? [];
$groups = $section['groups'] ?? [];
$learning = $section['learning'] ?? [];
$items = $section['items'] ?? [];
$socials = $section['socials'] ?? [];
$kindLabels = ['education' => 'تحصیل', 'work' => 'کار', 'learning' => 'یادگیری', 'milestone' => 'نقطه عطف'];
$repHint = '<p class="rep__empty" data-rep-empty' . (empty($facts) && empty($groups) && empty($learning) && empty($items) && empty($socials) ? '' : ' hidden') . '>هنوز آیتمی نداری. با دکمه پایین اولین مورد را اضافه کن.</p>';
?>
<form class="aform" method="post" action="<?= e(admin_url('section', ['key' => $key])) ?>" data-dirty-guard>
  <?= csrf_field() ?>
  <input type="hidden" name="action" value="section_save">

  <div class="aform__grid">
    <div class="aform__main">
      <section class="acard">
        <div class="acard__head">
          <h3><?= icon('edit') ?><span>متن‌های بخش «<?= e($label) ?>»</span></h3>
          <span class="tag tag--code"><?= e($key) ?></span>
        </div>
        <div class="acard__body form-stack">
          <?= adm_bi('title', $section['title'], 'عنوان بخش', ['required' => true, 'placeholder' => 'Section title']) ?>
          <div class="form-cols">
            <?= adm_bi('nav', $section['nav'], 'برچسب در منو', ['required' => true, 'placeholder' => 'Menu label', 'hint' => 'کوتاه باشد؛ در منوی بالا و موبایل دیده می‌شود.']) ?>
            <?= adm_bi('eyebrow', $section['eyebrow'], 'برچسب کوچک بالای عنوان', ['placeholder' => 'A tiny eyebrow']) ?>
          </div>
          <?= adm_bi('intro', $section['intro'], 'توضیح کوتاه معرفی', ['rows' => 2, 'placeholder' => 'A short intro…']) ?>
        </div>
      </section>

      <?php if ($key === 'about'): ?>
        <section class="acard">
          <div class="acard__head">
            <h3><?= icon('user') ?><span>داستان من</span></h3>
          </div>
          <div class="acard__body form-stack">
            <?= adm_bi('body', $section['body'], 'متن درباره من', ['rows' => 10, 'hint' => 'برای ساختن پاراگراف جدید، یک خط خالی بین متن‌ها بگذار.']) ?>
            <p class="form-note"><?= icon('info') ?><span>دکمه دانلود رزومه از تنظیمات «تنظیمات سایت» کنترل می‌شود.</span></p>
          </div>
        </section>

        <section class="acard">
          <div class="acard__head">
            <h3><?= icon('layers') ?><span>حقایق سریع (Facts)</span></h3>
            <span class="pill pill--info"><?= count($facts) ?> مورد</span>
          </div>
          <div class="acard__body">
            <div class="rep" data-repeater="facts">
              <div class="rep__list" data-rep-list>
                <?php foreach ($facts as $i => $fact): ?>
                  <div class="rep__row" data-rep-row>
                    <?= adm_rep_tools() ?>
                    <div class="rep__grid rep__grid--2">
                      <?= adm_bi("facts[$i][label]", $fact['label'], 'برچسب') ?>
                      <?= adm_bi("facts[$i][value]", $fact['value'], 'مقدار') ?>
                    </div>
                  </div>
                <?php endforeach; ?>
              </div>
              <p class="rep__empty" data-rep-empty <?= $facts ? 'hidden' : '' ?>>هنوز موردی اضافه نکردی. مثلاً «تمرکز / توسعه وب».</p>
              <?= adm_rep_add('افزودن مورد جدید') ?>
              <template data-rep-template>
                <div class="rep__row" data-rep-row>
                  <?= adm_rep_tools() ?>
                  <div class="rep__grid rep__grid--2">
                    <?= adm_bi('facts[__INDEX__][label]', ['en' => '', 'fa' => ''], 'برچسب') ?>
                    <?= adm_bi('facts[__INDEX__][value]', ['en' => '', 'fa' => ''], 'مقدار') ?>
                  </div>
                </div>
              </template>
            </div>
          </div>
        </section>

      <?php elseif ($key === 'projects'): ?>
        <section class="acard">
          <div class="acard__head">
            <h3><?= icon('monitor') ?><span>پنجره WebMirza OS</span></h3>
          </div>
          <div class="acard__body form-stack">
            <?= adm_bi('os_title', $section['os_title'], 'عنوان پنجره پروژه‌ها', ['placeholder' => 'WebMirza OS', 'hint' => 'در نوار بالای پنجره شبیه‌سیستم‌عامل و در نسخه ساده استفاده می‌شود.']) ?>
            <p class="form-note"><?= icon('folder') ?><span>خود پروژه‌ها، پوشه‌ها و وضعیت‌ها را از صفحه <a class="inline-link" href="<?= e(admin_url('projects')) ?>">پروژه‌ها</a> مدیریت کن.</span></p>
          </div>
        </section>

      <?php elseif ($key === 'skills'): ?>
        <section class="acard">
          <div class="acard__head">
            <h3><?= icon('layers') ?><span>گروه‌های مهارت</span></h3>
            <span class="pill pill--info"><?= count($groups) ?> گروه</span>
          </div>
          <div class="acard__body">
            <div class="rep" data-repeater="groups">
              <div class="rep__list" data-rep-list>
                <?php foreach ($groups as $i => $group): ?>
                  <div class="rep__row" data-rep-row>
                    <?= adm_rep_tools() ?>
                    <div class="rep__grid rep__grid--2">
                      <?= adm_bi("groups[$i][name]", $group['name'], 'نام گروه') ?>
                      <div class="afield">
                        <label class="afield__label" for="g-tags-<?= $i ?>">مهارت‌ها <small>(با ویرگول جدا کن)</small></label>
                        <input class="ainput ainput--ltr" id="g-tags-<?= $i ?>" type="text" name="groups[<?= $i ?>][tags]" value="<?= e(implode(', ', $group['tags'])) ?>" placeholder="HTML, CSS, JavaScript">
                      </div>
                    </div>
                  </div>
                <?php endforeach; ?>
              </div>
              <p class="rep__empty" data-rep-empty <?= $groups ? 'hidden' : '' ?>>هنوز گروهی نداری.</p>
              <?= adm_rep_add('افزودن گروه مهارت') ?>
              <template data-rep-template>
                <div class="rep__row" data-rep-row>
                  <?= adm_rep_tools() ?>
                  <div class="rep__grid rep__grid--2">
                    <?= adm_bi('groups[__INDEX__][name]', ['en' => '', 'fa' => ''], 'نام گروه') ?>
                    <div class="afield">
                      <label class="afield__label">مهارت‌ها <small>(با ویرگول جدا کن)</small></label>
                      <input class="ainput ainput--ltr" type="text" name="groups[__INDEX__][tags]" placeholder="HTML, CSS, JavaScript">
                    </div>
                  </div>
                </div>
              </template>
            </div>
          </div>
        </section>

        <section class="acard">
          <div class="acard__head">
            <h3><?= icon('telescope') ?><span>در حال یادگیری (هوش مصنوعی)</span></h3>
            <span class="pill pill--info"><?= count($learning) ?> مورد</span>
          </div>
          <div class="acard__body">
            <div class="rep" data-repeater="learning">
              <div class="rep__list" data-rep-list>
                <?php foreach ($learning as $i => $item): ?>
                  <div class="rep__row" data-rep-row>
                    <?= adm_rep_tools() ?>
                    <div class="rep__grid">
                      <?= adm_bi("learning[$i][title]", $item['title'], 'عنوان') ?>
                      <?= adm_bi("learning[$i][note]", $item['note'], 'توضیح کوتاه', ['rows' => 2]) ?>
                    </div>
                  </div>
                <?php endforeach; ?>
              </div>
              <p class="rep__empty" data-rep-empty <?= $learning ? 'hidden' : '' ?>>هنوز موردی برای یادگیری ثبت نکردی.</p>
              <?= adm_rep_add('افزودن مورد یادگیری') ?>
              <template data-rep-template>
                <div class="rep__row" data-rep-row>
                  <?= adm_rep_tools() ?>
                  <div class="rep__grid">
                    <?= adm_bi('learning[__INDEX__][title]', ['en' => '', 'fa' => ''], 'عنوان') ?>
                    <?= adm_bi('learning[__INDEX__][note]', ['en' => '', 'fa' => ''], 'توضیح کوتاه', ['rows' => 2]) ?>
                  </div>
                </div>
              </template>
            </div>
          </div>
        </section>

      <?php elseif ($key === 'journey'): ?>
        <section class="acard">
          <div class="acard__head">
            <h3><?= icon('map') ?><span>خط زمانی مسیر</span></h3>
            <span class="pill pill--info"><?= count($items) ?> ایستگاه</span>
          </div>
          <div class="acard__body">
            <div class="rep" data-repeater="items">
              <div class="rep__list" data-rep-list>
                <?php foreach ($items as $i => $item): ?>
                  <div class="rep__row" data-rep-row>
                    <?= adm_rep_tools() ?>
                    <div class="rep__grid rep__grid--3">
                      <?= adm_bi("items[$i][period]", $item['period'], 'دوره زمانی', ['placeholder' => '2025 — Now']) ?>
                      <div class="afield">
                        <label class="afield__label" for="j-kind-<?= $i ?>">نوع</label>
                        <select class="ainput" id="j-kind-<?= $i ?>" name="items[<?= $i ?>][kind]">
                          <?php foreach ($kindLabels as $k => $kl): ?><option value="<?= e($k) ?>" <?= $item['kind'] === $k ? 'selected' : '' ?>><?= e($kl) ?></option><?php endforeach; ?>
                        </select>
                      </div>
                      <?= adm_bi("items[$i][title]", $item['title'], 'عنوان') ?>
                    </div>
                    <div class="rep__grid rep__grid--2">
                      <?= adm_bi("items[$i][place]", $item['place'], 'مکان / محل') ?>
                      <?= adm_bi("items[$i][description]", $item['description'], 'توضیح', ['rows' => 2]) ?>
                    </div>
                  </div>
                <?php endforeach; ?>
              </div>
              <p class="rep__empty" data-rep-empty <?= $items ? 'hidden' : '' ?>>هنوز ایستگاهی اضافه نکردی.</p>
              <?= adm_rep_add('افزودن ایستگاه') ?>
              <template data-rep-template>
                <div class="rep__row" data-rep-row>
                  <?= adm_rep_tools() ?>
                  <div class="rep__grid rep__grid--3">
                    <?= adm_bi('items[__INDEX__][period]', ['en' => '', 'fa' => ''], 'دوره زمانی', ['placeholder' => '2025 — Now']) ?>
                    <div class="afield">
                      <label class="afield__label">نوع</label>
                      <select class="ainput" name="items[__INDEX__][kind]">
                        <?php foreach ($kindLabels as $k => $kl): ?><option value="<?= e($k) ?>"><?= e($kl) ?></option><?php endforeach; ?>
                      </select>
                    </div>
                    <?= adm_bi('items[__INDEX__][title]', ['en' => '', 'fa' => ''], 'عنوان') ?>
                  </div>
                  <div class="rep__grid rep__grid--2">
                    <?= adm_bi('items[__INDEX__][place]', ['en' => '', 'fa' => ''], 'مکان / محل') ?>
                    <?= adm_bi('items[__INDEX__][description]', ['en' => '', 'fa' => ''], 'توضیح', ['rows' => 2]) ?>
                  </div>
                </div>
              </template>
            </div>
          </div>
        </section>

      <?php elseif ($key === 'contact'): ?>
        <section class="acard">
          <div class="acard__head">
            <h3><?= icon('radio') ?><span>راه‌های ارتباطی</span></h3>
          </div>
          <div class="acard__body form-stack">
            <div class="form-cols">
              <?= adm_field('email', (string) $section['email'], 'ایمیل', ['type' => 'email', 'class' => 'ainput--ltr', 'dir' => 'ltr', 'placeholder' => 'hello@example.com', 'hint' => 'در کارت تماس و دکمه mailto استفاده می‌شود.']) ?>
              <div class="afield afield--check">
                <span class="afield__label">فرم تماس</span>
                <?= adm_check('form_enabled', (bool) $section['form_enabled'], 'فرم تماس فعال باشد', 'پیام‌ها در پنل مدیریت ذخیره می‌شوند.') ?>
              </div>
            </div>
            <?= adm_bi('note', $section['note'], 'یادداشت کوتاه', ['rows' => 2, 'placeholder' => 'I usually reply within a couple of days.']) ?>
          </div>
        </section>

        <section class="acard">
          <div class="acard__head">
            <h3><?= icon('link') ?><span>شبکه‌های اجتماعی و لینک‌ها</span></h3>
            <span class="pill pill--info"><?= count($socials) ?> لینک</span>
          </div>
          <div class="acard__body">
            <div class="rep" data-repeater="socials">
              <div class="rep__list" data-rep-list>
                <?php foreach ($socials as $i => $social): ?>
                  <div class="rep__row" data-rep-row>
                    <?= adm_rep_tools() ?>
                    <div class="rep__grid rep__grid--3">
                      <div class="afield">
                        <label class="afield__label" for="s-label-<?= $i ?>">نام نمایشی</label>
                        <input class="ainput" id="s-label-<?= $i ?>" type="text" name="socials[<?= $i ?>][label]" value="<?= e((string) $social['label']) ?>" placeholder="GitHub">
                      </div>
                      <div class="afield">
                        <label class="afield__label" for="s-url-<?= $i ?>">آدرس لینک</label>
                        <input class="ainput ainput--ltr" id="s-url-<?= $i ?>" type="text" name="socials[<?= $i ?>][url]" value="<?= e((string) $social['url']) ?>" dir="ltr" placeholder="https://github.com/username">
                      </div>
                      <div class="afield">
                        <label class="afield__label" for="s-icon-<?= $i ?>">آیکون</label>
                        <select class="ainput" id="s-icon-<?= $i ?>" name="socials[<?= $i ?>][icon]">
                          <?php foreach ($iconOptions as $ico => $icoLabel): ?><option value="<?= e($ico) ?>" <?= $social['icon'] === $ico ? 'selected' : '' ?>><?= e($icoLabel) ?></option><?php endforeach; ?>
                        </select>
                      </div>
                    </div>
                  </div>
                <?php endforeach; ?>
              </div>
              <p class="rep__empty" data-rep-empty <?= $socials ? 'hidden' : '' ?>>هنوز لینکی اضافه نکردی.</p>
              <?= adm_rep_add('افزودن لینک') ?>
              <template data-rep-template>
                <div class="rep__row" data-rep-row>
                  <?= adm_rep_tools() ?>
                  <div class="rep__grid rep__grid--3">
                    <div class="afield"><label class="afield__label">نام نمایشی</label><input class="ainput" type="text" name="socials[__INDEX__][label]" placeholder="GitHub"></div>
                    <div class="afield"><label class="afield__label">آدرس لینک</label><input class="ainput ainput--ltr" type="text" name="socials[__INDEX__][url]" dir="ltr" placeholder="https://github.com/username"></div>
                    <div class="afield"><label class="afield__label">آیکون</label><select class="ainput" name="socials[__INDEX__][icon]"><?php foreach ($iconOptions as $ico => $icoLabel): ?><option value="<?= e($ico) ?>"><?= e($icoLabel) ?></option><?php endforeach; ?></select></div>
                  </div>
                </div>
              </template>
            </div>
            <p class="form-note"><?= icon('info') ?><span>لینک‌ها باید با https:// شروع شوند (یا mailto: / tel:). لینک خالی یا نامعتبر در سایت نمایش داده نمی‌شود.</span></p>
          </div>
        </section>
      <?php endif; ?>
    </div>

    <aside class="aform__side">
      <section class="acard acard--sticky">
        <div class="acard__head">
          <h3><?= icon('save') ?><span>ذخیره تغییرات</span></h3>
        </div>
        <div class="acard__body form-stack">
          <?= adm_check('enabled', (bool) $section['enabled'], 'این بخش فعال باشد', 'اگر خاموش باشد، از منو و صفحه حذف می‌شود.') ?>
          <button class="abtn abtn--primary abtn--block" type="submit"><?= icon('save') ?><span>ذخیره پیش‌نویس</span></button>
          <a class="abtn abtn--ghost abtn--block abtn--small" href="<?= e(admin_url('sections')) ?>"><?= icon('arrow-right') ?><span>بازگشت به بخش‌ها</span></a>
          <a class="abtn abtn--ghost abtn--block abtn--small" href="<?= e(admin_url('preview')) ?>"><?= icon('eye') ?><span>پیش‌نمایش نتیجه</span></a>
        </div>
      </section>
    </aside>
  </div>
</form>

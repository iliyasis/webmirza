<?php
/**
 * @var array<int,array<string,mixed>> $projects
 */
$statusLabels = ['live' => 'منتشرشده', 'wip' => 'در حال ساخت', 'archived' => 'بایگانی'];
$folderLabels = ['web' => 'وب', 'ai' => 'هوش مصنوعی', 'experiments' => 'آزمایش‌ها'];
?>
<div class="stack">
  <div class="page-intro">
    <div>
      <h2>پروژه‌ها</h2>
      <p>پروژه‌ها در پنجره «WebMirza OS» و در بخش پروژه‌های نسخه ساده نمایش داده می‌شوند. ترتیب اینجا، ترتیب نمایش در سایت است.</p>
    </div>
    <a class="abtn abtn--primary" href="<?= e(admin_url('project', ['id' => 'new'])) ?>"><?= icon('plus') ?><span>پروژه جدید</span></a>
  </div>

  <?php if (empty($projects)): ?>
    <div class="acard">
      <div class="aempty aempty--lg">
        <span class="aempty__ico"><?= icon('folder') ?></span>
        <strong>هنوز پروژه‌ای نداری</strong>
        <p>اولین پروژه‌ات را بساز تا در پنجره WebMirza OS و صفحه پروژه‌ها ظاهر شود.</p>
        <a class="abtn abtn--primary" href="<?= e(admin_url('project', ['id' => 'new'])) ?>"><?= icon('plus') ?><span>ساختن اولین پروژه</span></a>
      </div>
    </div>
  <?php else: ?>
    <div class="project-list">
      <?php foreach ($projects as $i => $p): ?>
        <?php
        $cover = media_url((string) $p['cover']);
        $titleFa = loc_raw($p['title'], 'fa');
        $titleEn = loc_raw($p['title'], 'en');
        $title = $titleFa !== '' ? $titleFa : $titleEn;
        ?>
        <article class="project-row<?= $p['visible'] ? '' : ' is-hidden' ?>">
          <div class="project-row__order">
            <form method="post" action="<?= e(admin_url('projects')) ?>">
              <?= csrf_field() ?><input type="hidden" name="action" value="project_move"><input type="hidden" name="id" value="<?= e((string) $p['id']) ?>"><input type="hidden" name="dir" value="-1">
              <button class="iconbtn" type="submit" title="انتقال به بالا" aria-label="انتقال به بالا" <?= $i === 0 ? 'disabled' : '' ?>><?= icon('chevron-up') ?></button>
            </form>
            <span class="project-row__num"><?= (int) $p['sort'] ?></span>
            <form method="post" action="<?= e(admin_url('projects')) ?>">
              <?= csrf_field() ?><input type="hidden" name="action" value="project_move"><input type="hidden" name="id" value="<?= e((string) $p['id']) ?>"><input type="hidden" name="dir" value="1">
              <button class="iconbtn" type="submit" title="انتقال به پایین" aria-label="انتقال به پایین" <?= $i === count($projects) - 1 ? 'disabled' : '' ?>><?= icon('chevron-down') ?></button>
            </form>
          </div>

          <a class="project-row__thumb" href="<?= e(admin_url('project', ['id' => $p['id']])) ?>" tabindex="-1" aria-hidden="true">
            <?php if ($cover !== ''): ?><img src="<?= e($cover) ?>" alt="" loading="lazy" decoding="async"><?php else: ?><span><?= icon('image') ?></span><?php endif; ?>
          </a>

          <div class="project-row__body">
            <div class="project-row__title">
              <a href="<?= e(admin_url('project', ['id' => $p['id']])) ?>"><strong><?= e($title) ?></strong></a>
              <?php if (!empty($p['featured'])): ?><span class="pill pill--star" title="پروژه ویژه"><?= icon('star') ?>ویژه</span><?php endif; ?>
              <?php if (empty($p['visible'])): ?><span class="pill pill--muted">مخفی</span><?php endif; ?>
            </div>
            <p class="project-row__en" dir="ltr"><?= e($titleEn) ?> <span class="dot-sep">·</span> /projects/<?= e((string) $p['slug']) ?></p>
            <div class="project-row__meta">
              <span class="pill pill--status pill--<?= e((string) $p['status']) ?>"><?= e($statusLabels[$p['status']] ?? $p['status']) ?></span>
              <span class="tag"><?= icon('folder') ?><?= e($folderLabels[$p['folder']] ?? $p['folder']) ?></span>
              <?php if ($p['year']): ?><span class="tag"><?= e((string) $p['year']) ?></span><?php endif; ?>
              <?php foreach (array_slice($p['tech'], 0, 3) as $tech): ?><span class="tag tag--soft"><?= e($tech) ?></span><?php endforeach; ?>
              <?php if (count($p['tech']) > 3): ?><span class="tag tag--soft">+<?= count($p['tech']) - 3 ?></span><?php endif; ?>
            </div>
          </div>

          <div class="project-row__actions">
            <div class="project-row__btns">
              <a class="abtn abtn--primary abtn--small" href="<?= e(admin_url('project', ['id' => $p['id']])) ?>"><?= icon('edit') ?><span>ویرایش</span></a>
              <form method="post" action="<?= e(admin_url('projects')) ?>">
                <?= csrf_field() ?><input type="hidden" name="action" value="project_toggle"><input type="hidden" name="id" value="<?= e((string) $p['id']) ?>">
                <button class="iconbtn" type="submit" title="<?= $p['visible'] ? 'مخفی کردن' : 'نمایش دادن' ?>" aria-label="<?= $p['visible'] ? 'مخفی کردن پروژه' : 'نمایش پروژه' ?>"><?= icon($p['visible'] ? 'eye' : 'eye-off') ?></button>
              </form>
              <form method="post" action="<?= e(admin_url('projects')) ?>">
                <?= csrf_field() ?><input type="hidden" name="action" value="project_feature"><input type="hidden" name="id" value="<?= e((string) $p['id']) ?>">
                <button class="iconbtn<?= !empty($p['featured']) ? ' is-starred' : '' ?>" type="submit" title="<?= !empty($p['featured']) ? 'حذف از ویژه‌ها' : 'ویژه کردن' ?>" aria-label="<?= !empty($p['featured']) ? 'حذف از ویژه‌ها' : 'ویژه کردن پروژه' ?>"><?= icon('star') ?></button>
              </form>
              <form method="post" action="<?= e(admin_url('projects')) ?>">
                <?= csrf_field() ?><input type="hidden" name="action" value="project_duplicate"><input type="hidden" name="id" value="<?= e((string) $p['id']) ?>">
                <button class="iconbtn" type="submit" title="ساخت کپی" aria-label="ساخت کپی از پروژه"><?= icon('copy') ?></button>
              </form>
              <form method="post" action="<?= e(admin_url('projects')) ?>" data-confirm="پروژه «<?= e($title) ?>» از پیش‌نویس حذف شود؟ (نسخه منتشرشده تا انتشار بعدی تغییر نمی‌کند)">
                <?= csrf_field() ?><input type="hidden" name="action" value="project_delete"><input type="hidden" name="id" value="<?= e((string) $p['id']) ?>">
                <button class="iconbtn iconbtn--danger" type="submit" title="حذف پروژه" aria-label="حذف پروژه"><?= icon('trash') ?></button>
              </form>
            </div>
          </div>
        </article>
      <?php endforeach; ?>
    </div>
  <?php endif; ?>
</div>

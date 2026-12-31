<?php
/**
 * @var array<string,mixed> $user
 */
?>
<div class="aform__grid">
  <div class="aform__main stack">
    <section class="acard">
      <div class="acard__head">
        <h3><?= icon('user') ?><span>اطلاعات حساب</span></h3>
      </div>
      <div class="acard__body">
        <div class="account-card">
          <span class="account-card__avatar" aria-hidden="true"><?= e(mb_strtoupper(mb_substr((string) ($user['username'] ?? 'A'), 0, 1))) ?></span>
          <div class="account-card__meta">
            <strong><?= e((string) ($user['username'] ?? '')) ?></strong>
            <a href="mailto:<?= e((string) ($user['email'] ?? '')) ?>" dir="ltr"><?= e((string) ($user['email'] ?? '')) ?></a>
            <small>عضو از <?= e(format_dt((string) ($user['created_at'] ?? ''), 'Y/m/d')) ?><?php if (!empty($user['last_login_at'])): ?> · آخرین ورود <?= e(format_dt((string) $user['last_login_at'])) ?><?php endif; ?></small>
          </div>
        </div>
        <dl class="meta-list meta-list--plain account-meta">
          <div><dt>نشست فعال</dt><dd>بعد از ۲ ساعت بی‌کاری یا ۱۲ ساعت به‌طور خودکار بسته می‌شود.</dd></div>
          <div><dt>آدرس پنل</dt><dd><code dir="ltr"><?= e(url('/admin/')) ?></code></dd></div>
        </dl>
      </div>
    </section>

    <section class="acard">
      <div class="acard__head">
        <h3><?= icon('lock') ?><span>تغییر رمز عبور</span></h3>
      </div>
      <div class="acard__body">
        <form class="form-stack" method="post" action="<?= e(admin_url('account')) ?>" autocomplete="off">
          <?= csrf_field() ?>
          <input type="hidden" name="action" value="account_password">
          <?= adm_field('current_password', '', 'رمز عبور فعلی', ['type' => 'password', 'required' => true, 'autocomplete' => 'current-password', 'class' => 'ainput--ltr', 'dir' => 'ltr']) ?>
          <div class="form-cols">
            <?= adm_field('new_password', '', 'رمز عبور جدید', ['type' => 'password', 'required' => true, 'autocomplete' => 'new-password', 'class' => 'ainput--ltr', 'dir' => 'ltr', 'hint' => 'حداقل ۸ کاراکتر. ترکیبی از حروف، عدد و نماد بهتر است.']) ?>
            <?= adm_field('confirm_password', '', 'تکرار رمز عبور جدید', ['type' => 'password', 'required' => true, 'autocomplete' => 'new-password', 'class' => 'ainput--ltr', 'dir' => 'ltr']) ?>
          </div>
          <div class="form-actions form-actions--start">
            <button class="abtn abtn--primary" type="submit"><?= icon('lock') ?><span>تغییر رمز عبور</span></button>
          </div>
        </form>
      </div>
    </section>
  </div>

  <aside class="aform__side">
    <section class="acard">
      <div class="acard__head"><h3><?= icon('info') ?><span>امنیت حساب</span></h3></div>
      <div class="acard__body">
        <ul class="tip-list">
          <li>رمز عبور را در جای امن نگه‌دار و از رمزهای تکراری استفاده نکن.</li>
          <li>بعد از ۶ تلاش ناموفق، ورود از آن آی‌پی یا با آن نام کاربری برای ۱۵ دقیقه قفل می‌شود.</li>
          <li>همه فرم‌های پنل با توکن CSRF محافظت می‌شوند.</li>
          <li>برای خروج، از دکمه «خروج از حساب» در پایین منو استفاده کن.</li>
        </ul>
      </div>
    </section>
  </aside>
</div>

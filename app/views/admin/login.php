<?php
/**
 * @var array<int,array{type:string,text:string}> $flashes
 */
?>
<!doctype html>
<html lang="fa" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <meta name="theme-color" content="#1f2444">
  <title>ورود به پنل مدیریت · WebMirza</title>
  <link rel="icon" href="<?= e(asset('/assets/img/favicon.svg')) ?>" type="image/svg+xml">
  <link rel="preload" href="<?= e(asset('/assets/fonts/vazirmatn-arabic.woff2')) ?>" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="<?= e(asset('/assets/css/admin.css')) ?>">
</head>
<body class="admin-body admin-login-body">
  <main class="login-wrap">
    <section class="login-card" aria-labelledby="login-title">
      <div class="login-art" aria-hidden="true">
        <span class="login-art__moon"></span>
        <span class="login-art__star login-art__star--a"></span>
        <span class="login-art__star login-art__star--b"></span>
        <span class="login-art__star login-art__star--c"></span>
        <span class="login-art__isle"></span>
        <span class="login-art__house"></span>
      </div>
      <div class="login-head">
        <span class="login-brand"><span class="admin-brand__mark" aria-hidden="true">W</span><strong>WebMirza</strong></span>
        <h1 id="login-title">اتاق فرمان دنیای کوچک</h1>
        <p>برای ویرایش محتوا، پروژه‌ها و ظاهر سایت وارد شو.</p>
      </div>

      <?php foreach (($flashes ?? []) as $flash): ?>
        <div class="aflash aflash--<?= e($flash['type']) ?>" role="alert">
          <span class="aflash__ico"><?= icon($flash['type'] === 'error' ? 'alert' : 'check') ?></span>
          <div class="aflash__list"><p><?= e($flash['text']) ?></p></div>
        </div>
      <?php endforeach; ?>

      <form class="login-form" method="post" action="<?= e(admin_url('login')) ?>" novalidate>
        <?= csrf_field() ?>
        <input type="hidden" name="action" value="login">
        <label class="afield">
          <span class="afield__label">نام کاربری یا ایمیل</span>
          <input class="ainput ainput--ltr" type="text" name="login" autocomplete="username" required autofocus spellcheck="false" placeholder="username">
        </label>
        <label class="afield">
          <span class="afield__label">رمز عبور</span>
          <input class="ainput ainput--ltr" type="password" name="password" autocomplete="current-password" required placeholder="••••••••">
        </label>
        <button class="abtn abtn--primary abtn--block abtn--lg" type="submit"><?= icon('lock') ?><span>ورود به پنل</span></button>
      </form>

      <p class="login-note"><?= icon('info') ?><span>بعد از چند تلاش ناموفق، ورود برای ۱۵ دقیقه قفل می‌شود.</span></p>
      <a class="login-back" href="<?= e(url('/')) ?>"><?= icon('arrow-left') ?><span>بازگشت به سایت</span></a>
    </section>
  </main>
</body>
</html>

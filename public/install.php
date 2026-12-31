<?php
declare(strict_types=1);

/**
 * One-page installer for shared hosting (cPanel).
 * Creates app/config.php, imports the schema, seeds the default content and
 * creates the first admin. It locks itself once the install is complete.
 */

define('APP_PATH', dirname(__DIR__) . '/app');
define('WM_PUBLIC_PATH', __DIR__);

$configFile = APP_PATH . '/config.php';
$lockFile = APP_PATH . '/installed.lock';
$installed = is_file($configFile) && is_file($lockFile);

session_name('wm_install');
session_set_cookie_params(['httponly' => true, 'samesite' => 'Lax', 'secure' => !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off']);
session_start();

function h(mixed $v): string
{
    return htmlspecialchars((string) $v, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function install_csrf(): string
{
    if (empty($_SESSION['install_csrf'])) {
        $_SESSION['install_csrf'] = bin2hex(random_bytes(32));
    }
    return $_SESSION['install_csrf'];
}

function guess_site_url(): string
{
    $https = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') || (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https');
    $host = $_SERVER['HTTP_HOST'] ?? 'localhost';
    return ($https ? 'https' : 'http') . '://' . $host;
}

function split_sql(string $sql): array
{
    $lines = preg_split('/\R/', $sql) ?: [];
    $clean = [];
    foreach ($lines as $line) {
        if (preg_match('/^\s*--/', $line)) {
            continue;
        }
        $clean[] = $line;
    }
    $sql = implode("\n", $clean);
    $parts = explode(";\n", $sql . "\n");
    $out = [];
    foreach ($parts as $part) {
        $part = trim($part, " \t\r\n;");
        if ($part !== '') {
            $out[] = $part;
        }
    }
    return $out;
}

$requirements = [
    'PHP 8.2 یا بالاتر' => version_compare(PHP_VERSION, '8.2.0', '>='),
    'افزونه PDO MySQL' => extension_loaded('pdo_mysql'),
    'افزونه mbstring' => extension_loaded('mbstring'),
    'افزونه fileinfo' => extension_loaded('fileinfo'),
    'افزونه GD (برای تصاویر)' => extension_loaded('gd') && function_exists('imagewebp'),
    'افزونه OpenSSL' => extension_loaded('openssl'),
    'پوشه app قابل نوشتن' => is_writable(APP_PATH),
    'پوشه public/uploads قابل نوشتن' => is_dir(WM_PUBLIC_PATH . '/uploads') && is_writable(WM_PUBLIC_PATH . '/uploads'),
];
$requirementsOk = !in_array(false, $requirements, true);

$errors = [];
$success = false;
$manualConfig = '';
$form = [
    'db_host' => 'localhost',
    'db_port' => '3306',
    'db_name' => '',
    'db_user' => '',
    'site_url' => guess_site_url(),
    'admin_username' => 'admin',
    'admin_email' => '',
    'timezone' => 'Asia/Tehran',
];

if (!$installed && ($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'POST') {
    $form = array_merge($form, [
        'db_host' => trim((string) ($_POST['db_host'] ?? 'localhost')) ?: 'localhost',
        'db_port' => trim((string) ($_POST['db_port'] ?? '3306')) ?: '3306',
        'db_name' => trim((string) ($_POST['db_name'] ?? '')),
        'db_user' => trim((string) ($_POST['db_user'] ?? '')),
        'site_url' => rtrim(trim((string) ($_POST['site_url'] ?? '')), '/'),
        'admin_username' => trim((string) ($_POST['admin_username'] ?? '')),
        'admin_email' => trim((string) ($_POST['admin_email'] ?? '')),
        'timezone' => trim((string) ($_POST['timezone'] ?? 'Asia/Tehran')) ?: 'Asia/Tehran',
    ]);
    $dbPass = (string) ($_POST['db_pass'] ?? '');
    $adminPass = (string) ($_POST['admin_password'] ?? '');
    $adminPass2 = (string) ($_POST['admin_password_confirm'] ?? '');

    if (!hash_equals(install_csrf(), (string) ($_POST['_token'] ?? ''))) {
        $errors[] = 'نشست منقضی شده است. صفحه را دوباره باز کن و فرم را پر کن.';
    }
    if (!$requirementsOk) {
        $errors[] = 'ابتدا موارد قرمز رنگ بالا را روی هاست درست کن.';
    }
    if ($form['db_host'] === '' || $form['db_name'] === '' || $form['db_user'] === '') {
        $errors[] = 'اطلاعات دیتابیس کامل نیست.';
    }
    if ($form['site_url'] !== '' && !filter_var($form['site_url'], FILTER_VALIDATE_URL)) {
        $errors[] = 'آدرس سایت معتبر نیست. مثال: https://webmirza.ir';
    }
    if (!preg_match('/^[a-zA-Z0-9_.-]{3,60}$/', $form['admin_username'])) {
        $errors[] = 'نام کاربری ادمین باید ۳ تا ۶۰ کاراکتر انگلیسی، عدد، نقطه، خط تیره یا زیرخط باشد.';
    }
    if (!filter_var($form['admin_email'], FILTER_VALIDATE_EMAIL)) {
        $errors[] = 'ایمیل ادمین معتبر نیست.';
    }
    if (strlen($adminPass) < 10) {
        $errors[] = 'رمز عبور ادمین باید حداقل ۱۰ کاراکتر باشد.';
    }
    if ($adminPass !== $adminPass2) {
        $errors[] = 'تکرار رمز عبور ادمین مطابقت ندارد.';
    }
    if (!in_array($form['timezone'], timezone_identifiers_list(), true)) {
        $errors[] = 'منطقه زمانی نامعتبر است.';
    }

    if (!$errors) {
        try {
            $port = (int) $form['db_port'];
            $dsn = 'mysql:host=' . $form['db_host'] . ';port=' . $port . ';dbname=' . $form['db_name'] . ';charset=utf8mb4';
            $pdo = new PDO($dsn, $form['db_user'], $dbPass, [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES => false,
            ]);

            $schema = file_get_contents(__DIR__ . '/../database/schema.sql');
            if ($schema === false) {
                throw new RuntimeException('فایل database/schema.sql پیدا نشد.');
            }
            foreach (split_sql($schema) as $statement) {
                $pdo->exec($statement);
            }

            // Shortcuts for the seed helpers.
            require_once APP_PATH . '/helpers.php';
            require_once APP_PATH . '/src/Content.php';
            $defaults = \App\Content::normalize(\App\Content::defaults());
            $json = json_encode($defaults, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
            if ($json === false) {
                throw new RuntimeException('ساخت محتوای اولیه ممکن نشد.');
            }

            $now = date('Y-m-d H:i:s');
            $hasAdmin = (int) $pdo->query('SELECT COUNT(*) FROM admins')->fetchColumn() > 0;
            if (!$hasAdmin) {
                $stmt = $pdo->prepare('INSERT INTO admins (username, email, password_hash, created_at) VALUES (?, ?, ?, ?)');
                $stmt->execute([$form['admin_username'], $form['admin_email'], password_hash($adminPass, PASSWORD_DEFAULT), $now]);
            }
            $adminId = (int) $pdo->query('SELECT id FROM admins ORDER BY id ASC LIMIT 1')->fetchColumn();

            $hasVersions = (int) $pdo->query('SELECT COUNT(*) FROM content_versions')->fetchColumn() > 0;
            if (!$hasVersions) {
                $stmt = $pdo->prepare("INSERT INTO content_versions (status, payload, note, created_by, created_at, updated_at, published_at) VALUES (?, ?, ?, ?, ?, ?, ?)");
                $stmt->execute(['draft', $json, 'محتوای اولیه', $adminId, $now, $now, null]);
                $stmt->execute(['published', $json, 'انتشار اولیه', $adminId, $now, $now, $now]);
            }

            $appKey = bin2hex(random_bytes(32));
            $config = [
                'app_url' => $form['site_url'] !== '' ? $form['site_url'] : guess_site_url(),
                'timezone' => $form['timezone'],
                'debug' => false,
                'app_key' => $appKey,
                'db' => [
                    'host' => $form['db_host'],
                    'port' => $port,
                    'name' => $form['db_name'],
                    'user' => $form['db_user'],
                    'pass' => $dbPass,
                ],
            ];
            $configPhp = "<?php\n// Generated by install.php on " . date('Y-m-d H:i:s') . ".\n// Keep this file private.\nreturn " . var_export($config, true) . ";\n";
            if (@file_put_contents($configFile, $configPhp, LOCK_EX) === false) {
                $manualConfig = $configPhp;
                throw new RuntimeException('نوشتن فایل app/config.php ممکن نشد. محتوای آن را دستی در همین مسیر بساز.');
            }
            @chmod($configFile, 0640);
            @file_put_contents($lockFile, 'installed ' . date('c') . "\n", LOCK_EX);

            $success = true;
        } catch (Throwable $e) {
            $errors[] = $e->getMessage();
        }
    }
}

$title = $installed || $success ? 'نصب کامل شد' : 'نصب WebMirza Little Universe';
?>
<!doctype html>
<html lang="fa" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title><?= h($title) ?></title>
<style>
@font-face{font-family:Vazirmatn;src:url('/assets/fonts/vazirmatn-arabic.woff2') format('woff2');font-weight:100 900;font-display:swap;unicode-range:U+0600-06FF,U+0750-077F,U+08A0-08FF,U+FB50-FDFF,U+FE70-FEFF,U+200C-200F}
@font-face{font-family:Vazirmatn;src:url('/assets/fonts/vazirmatn-latin.woff2') format('woff2');font-weight:100 900;font-display:swap;unicode-range:U+0000-00FF,U+2000-206F}
:root{--ink:#273043;--muted:#687085;--cream:#fff8ec;--paper:#fffdf8;--line:#e9decb;--coral:#e8795a;--teal:#3e7f86;--mustard:#e7ad45;--ok:#3d8b6a;--bad:#c95045}
*{box-sizing:border-box}
body{margin:0;font-family:Vazirmatn,system-ui,sans-serif;color:var(--ink);background:radial-gradient(1100px 600px at 80% -10%,#ffe5c4 0,transparent 55%),radial-gradient(900px 600px at -10% 100%,#d8eef2 0,transparent 50%),#fbf4e7;min-height:100vh;line-height:1.8}
.wrap{max-width:900px;margin:0 auto;padding:40px 20px 70px}
.brand{display:flex;align-items:center;gap:12px;margin-bottom:26px}
.logo{width:46px;height:46px;border-radius:16px 18px 14px 20px;background:linear-gradient(145deg,var(--coral),#f0aa63);display:grid;place-items:center;color:#fff;font-weight:800;font-size:22px;box-shadow:0 10px 24px -12px rgba(232,121,90,.8);transform:rotate(-4deg)}
.brand b{font-size:20px;letter-spacing:-.01em}
.brand small{display:block;color:var(--muted);font-size:12px}
.card{background:rgba(255,253,248,.9);border:1px solid rgba(233,222,203,.9);border-radius:26px;padding:28px;box-shadow:0 24px 60px -36px rgba(70,50,30,.35);backdrop-filter:blur(10px)}
h1{font-size:clamp(24px,4vw,34px);line-height:1.35;margin:0 0 8px;letter-spacing:-.02em}
.lead{color:var(--muted);margin:0 0 22px;font-size:14.5px}
.req{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px;margin:16px 0 24px;padding:0;list-style:none}
.req li{display:flex;align-items:center;gap:8px;background:#fff;border:1px solid var(--line);border-radius:12px;padding:8px 12px;font-size:13px}
.req .dot{width:9px;height:9px;border-radius:50%;flex:none}
.req .ok .dot{background:var(--ok);box-shadow:0 0 0 4px rgba(61,139,106,.13)}
.req .no .dot{background:var(--bad);box-shadow:0 0 0 4px rgba(201,80,69,.13)}
.req .no{color:#9e3d34;border-color:#f0c9c3;background:#fff7f5}
fieldset{border:0;padding:0;margin:0 0 22px}
legend{font-weight:700;font-size:15px;margin-bottom:12px;display:flex;align-items:center;gap:8px}
legend span{width:24px;height:24px;border-radius:9px;background:#fbe8da;color:#c76347;display:grid;place-items:center;font-size:12px}
.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
.field{display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600}
.field.full{grid-column:1/-1}
.field small{font-weight:400;color:var(--muted);font-size:12px}
input[type=text],input[type=password],input[type=email],input[type=url],input[type=number]{font:inherit;font-size:14px;padding:11px 13px;border-radius:13px;border:1.5px solid var(--line);background:#fff;color:var(--ink);outline:none;transition:border-color .15s,box-shadow .15s;width:100%}
input:focus{border-color:#e8a27f;box-shadow:0 0 0 4px rgba(232,121,90,.14)}
.ltr{direction:ltr;text-align:left}
.alert{border-radius:15px;padding:13px 16px;margin-bottom:18px;font-size:13.5px}
.alert.err{background:#fff1ee;border:1px solid #f2c7c0;color:#8f352d}
.alert.ok{background:#eef9f2;border:1px solid #bfe3cd;color:#266146}
.alert ul{margin:0;padding-inline-start:18px}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;font:inherit;font-weight:700;font-size:15px;border:0;border-radius:15px;padding:13px 26px;background:linear-gradient(135deg,var(--coral),#f09a63);color:#fff;cursor:pointer;box-shadow:0 14px 28px -14px rgba(232,121,90,.85);text-decoration:none;transition:transform .15s}
.btn:hover{transform:translateY(-2px)}
.btn.ghost{background:#fff;color:var(--ink);border:1.5px solid var(--line);box-shadow:none}
.btn[disabled]{opacity:.5;cursor:not-allowed;transform:none}
.actions{display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin-top:8px}
.actions small{color:var(--muted);font-size:12px}
pre{background:#20263a;color:#e7ebfa;padding:16px;border-radius:14px;direction:ltr;text-align:left;overflow:auto;font-size:12px}
.done-emoji{font-size:46px;line-height:1;margin-bottom:8px}
@media(max-width:640px){.grid{grid-template-columns:1fr}.card{padding:20px;border-radius:20px}.wrap{padding:24px 14px 50px}}
</style>
</head>
<body>
<div class="wrap">
  <div class="brand">
    <div class="logo">w</div>
    <div><b>webmirza</b><small>Little Universe · نصب‌کننده</small></div>
  </div>

<?php if ($installed): ?>
  <div class="card">
    <div class="done-emoji">🏝️</div>
    <h1>سایت قبلاً نصب شده است</h1>
    <p class="lead">برای امنیت، نصب‌کننده بعد از تکمیل نصب خودش را قفل می‌کند. اگر می‌خواهی دوباره نصب کنی، باید <code>app/config.php</code>، <code>app/installed.lock</code> و جدول‌های دیتابیس را پاک کنی.</p>
    <div class="actions">
      <a class="btn" href="/admin/">ورود به پنل مدیریت</a>
      <a class="btn ghost" href="/">دیدن سایت</a>
    </div>
  </div>
<?php elseif ($success): ?>
  <div class="card">
    <div class="done-emoji">🎉</div>
    <h1>همه‌چیز آماده است!</h1>
    <p class="lead">دیتابیس ساخته شد، محتوای اولیه منتشر شد و حساب ادمین آماده است. حالا می‌توانی وارد پنل شوی و سایت را مال خودت کنی.</p>
    <div class="alert ok">
      <strong>یک نکته امنیتی:</strong> فایل <code>public_html/install.php</code> را بعد از نصب از هاست حذف کن. (حتی اگر بماند، دیگر کار نمی‌کند.)
    </div>
    <div class="actions">
      <a class="btn" href="/admin/">ورود به پنل مدیریت</a>
      <a class="btn ghost" href="/">دیدن سایت</a>
    </div>
  </div>
<?php else: ?>
  <div class="card">
    <h1>بیا دنیای کوچیکت را روی هاست بالا بیاوریم</h1>
    <p class="lead">این نصب‌کننده فقط یک بار اجرا می‌شود: اول اطلاعات دیتابیس MySQL را می‌گیرد، بعد جدول‌ها و محتوای اولیه را می‌سازد و در آخر حساب ادمین را تحویل می‌دهد.</p>

    <ul class="req">
      <?php foreach ($requirements as $label => $pass): ?>
        <li class="<?= $pass ? 'ok' : 'no' ?>"><span class="dot"></span><?= h($label) ?><?= $pass ? '' : ' — هنوز آماده نیست' ?></li>
      <?php endforeach; ?>
    </ul>

    <?php if ($errors): ?>
      <div class="alert err">
        <ul>
          <?php foreach ($errors as $error): ?><li><?= h($error) ?></li><?php endforeach; ?>
        </ul>
      </div>
      <?php if ($manualConfig !== ''): ?>
        <p style="font-size:13px">اگر نوشتن خودکار ممکن نشد، این محتوا را در فایل <code>app/config.php</code> بگذار و سپس صفحه را رفرش کن:</p>
        <pre><?= h($manualConfig) ?></pre>
      <?php endif; ?>
    <?php endif; ?>

    <form method="post" action="/install.php" autocomplete="off">
      <input type="hidden" name="_token" value="<?= h(install_csrf()) ?>">

      <fieldset>
        <legend><span>۱</span> اطلاعات دیتابیس</legend>
        <div class="grid">
          <label class="field">هاست دیتابیس
            <input class="ltr" type="text" name="db_host" value="<?= h($form['db_host']) ?>" required>
            <small>روی cPanel معمولاً <code>localhost</code> است.</small>
          </label>
          <label class="field">پورت
            <input class="ltr" type="number" name="db_port" value="<?= h($form['db_port']) ?>" required>
          </label>
          <label class="field">نام دیتابیس
            <input class="ltr" type="text" name="db_name" value="<?= h($form['db_name']) ?>" required>
            <small>مثلاً <code>username_webmirza</code></small>
          </label>
          <label class="field">نام کاربری دیتابیس
            <input class="ltr" type="text" name="db_user" value="<?= h($form['db_user']) ?>" required>
          </label>
          <label class="field full">رمز عبور دیتابیس
            <input class="ltr" type="password" name="db_pass" autocomplete="new-password">
            <small>رمز را در همین فرم وارد کن؛ جایی ذخیره نمی‌شود جز فایل خصوصی <code>app/config.php</code>.</small>
          </label>
        </div>
      </fieldset>

      <fieldset>
        <legend><span>۲</span> حساب ادمین</legend>
        <div class="grid">
          <label class="field">نام کاربری
            <input class="ltr" type="text" name="admin_username" value="<?= h($form['admin_username']) ?>" required pattern="[A-Za-z0-9_.\-]{3,60}">
          </label>
          <label class="field">ایمیل
            <input class="ltr" type="email" name="admin_email" value="<?= h($form['admin_email']) ?>" required>
          </label>
          <label class="field">رمز عبور <small>حداقل ۱۰ کاراکتر</small>
            <input class="ltr" type="password" name="admin_password" minlength="10" autocomplete="new-password" required>
          </label>
          <label class="field">تکرار رمز عبور
            <input class="ltr" type="password" name="admin_password_confirm" minlength="10" autocomplete="new-password" required>
          </label>
        </div>
      </fieldset>

      <fieldset>
        <legend><span>۳</span> تنظیمات سایت</legend>
        <div class="grid">
          <label class="field">آدرس سایت
            <input class="ltr" type="url" name="site_url" value="<?= h($form['site_url']) ?>" required>
            <small>مثلاً <code>https://webmirza.ir</code> — بدون اسلش آخر.</small>
          </label>
          <label class="field">منطقه زمانی
            <input class="ltr" type="text" name="timezone" value="<?= h($form['timezone']) ?>" required>
            <small>پیش‌فرض <code>Asia/Tehran</code></small>
          </label>
        </div>
      </fieldset>

      <div class="actions">
        <button class="btn" type="submit" <?= $requirementsOk ? '' : 'disabled' ?>>نصب و ساخت سایت</button>
        <small>بعد از نصب، به پنل مدیریت هدایت می‌شوی.</small>
      </div>
    </form>
  </div>
<?php endif; ?>
</div>
</body>
</html>

<?php
declare(strict_types=1);

/**
 * WebMirza admin panel — single front controller.
 * Persian RTL UI, query-string pages, PRG redirects, CSRF on every POST.
 */

define('WM_PUBLIC_PATH', dirname(__DIR__));

require dirname(__DIR__, 2) . '/app/bootstrap.php';
require APP_PATH . '/views/admin/_ui.php';

use App\Auth;
use App\Content;
use App\ContentRepository;
use App\Database;
use App\MediaLibrary;
use App\MessageRepository;
use App\Security;

/* ------------------------------------------------------------------ helpers */

function admin_flash(string $type, string $text): void
{
    $_SESSION['_admin_flash'][] = ['type' => $type, 'text' => $text];
}

/** @return array<int,array{type:string,text:string}> */
function admin_flashes_take(): array
{
    $all = $_SESSION['_admin_flash'] ?? [];
    unset($_SESSION['_admin_flash']);
    return is_array($all) ? array_values($all) : [];
}

function admin_go(string $page, array $params = []): never
{
    $params = array_merge(['page' => $page], $params);
    redirect('/admin/?' . http_build_query($params));
}

/** @return array{en:string,fa:string} */
function bi_in(mixed $value): array
{
    $en = is_array($value) && is_string($value['en'] ?? null) ? trim($value['en']) : '';
    $fa = is_array($value) && is_string($value['fa'] ?? null) ? trim($value['fa']) : '';
    return ['en' => $en, 'fa' => $fa];
}

/** @return array<int,array<string,mixed>> */
function rows_in(string $key): array
{
    $rows = $_POST[$key] ?? [];
    return is_array($rows) ? array_values(array_filter($rows, 'is_array')) : [];
}

function admin_save_and_warn(ContentRepository $repo, array $data, string $ok = 'پیش‌نویس ذخیره شد.'): void
{
    $saved = $repo->saveDraft($data, Auth::id());
    admin_flash('ok', $ok);
    $errors = Content::validate($saved);
    if ($errors) {
        admin_flash('error', "پیش‌نویس ذخیره شد، اما تا رفع این موارد اجازه انتشار ندارد:\n" . implode("\n", $errors));
    }
}

function unique_slug(string $base, array $projects, string $ignoreId = ''): string
{
    $base = trim(strtolower($base), '-');
    if ($base === '' || !preg_match('/^[a-z0-9-]+$/', $base)) {
        $base = 'project';
    }
    $taken = [];
    foreach ($projects as $p) {
        if ((string) ($p['id'] ?? '') !== $ignoreId) {
            $taken[(string) ($p['slug'] ?? '')] = true;
        }
    }
    $slug = $base;
    $i = 2;
    while (isset($taken[$slug])) {
        $slug = $base . '-' . $i;
        $i++;
    }
    return $slug;
}

function clean_slug(string $raw): string
{
    $raw = strtolower(trim($raw));
    $raw = preg_replace('/[^a-z0-9]+/', '-', $raw) ?? '';
    return trim($raw, '-');
}

try {
    $pdo = Database::pdo();
} catch (Throwable $e) {
    http_response_code(503);
    header('Content-Type: text/html; charset=utf-8');
    echo '<!doctype html><html lang="fa" dir="rtl"><meta charset="utf-8"><title>خطای پایگاه داده</title><body style="font-family:Vazirmatn,Tahoma,sans-serif;padding:40px;line-height:1.9"><h1>اتصال به پایگاه داده برقرار نشد</h1><p>فایل <code>app/config.php</code> و دسترسی دیتابیس را بررسی کن.</p></body></html>';
    exit;
}

$repo = new ContentRepository($pdo);
$library = new MediaLibrary($pdo);
$inbox = new MessageRepository($pdo);
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$page = (string) ($_GET['page'] ?? 'dashboard');
$pages = ['dashboard', 'site', 'appearance', 'seo', 'sections', 'section', 'projects', 'project', 'custom', 'media', 'messages', 'versions', 'preview', 'account', 'logout', 'login'];
if (!in_array($page, $pages, true)) {
    $page = 'dashboard';
}
$action = (string) ($_POST['action'] ?? '');

/* ------------------------------------------------------------------ login */

if ($page === 'login') {
    if (Auth::check()) {
        admin_go('dashboard');
    }
    if ($method === 'POST' && $action === 'login') {
        $token = is_string($_POST['_token'] ?? null) ? $_POST['_token'] : null;
        if (!Security::verifyCsrf($token)) {
            admin_flash('error', 'نشست منقضی شده بود. دوباره تلاش کن.');
            admin_go('login');
        }
        $login = trim((string) ($_POST['login'] ?? ''));
        $password = (string) ($_POST['password'] ?? '');
        $ip = client_ip();
        if ($login === '' || $password === '') {
            admin_flash('error', 'نام کاربری و رمز عبور را وارد کن.');
            admin_go('login');
        }
        if (Auth::tooManyAttempts($ip, $login)) {
            admin_flash('error', 'تلاش‌های ناموفق زیاد بوده. حدود ۱۵ دقیقه دیگر دوباره امتحان کن.');
            admin_go('login');
        }
        if (Auth::attempt($login, $password, $ip)) {
            admin_flash('ok', 'خوش اومدی! به پنل مدیریت وارد شدی.');
            admin_go('dashboard');
        }
        admin_flash('error', 'نام کاربری یا رمز عبور درست نیست.');
        admin_go('login');
    }
    $flashes = admin_flashes_take();
    header('Content-Type: text/html; charset=utf-8');
    echo render_view('admin/login', ['flashes' => $flashes]);
    exit;
}

/* ------------------------------------------------------------------ auth gate */

if ($page === 'logout') {
    if ($method === 'POST' && Security::verifyCsrf(is_string($_POST['_token'] ?? null) ? $_POST['_token'] : null)) {
        Auth::logout();
        admin_flash('ok', 'از حساب خارج شدی.');
    }
    admin_go('login');
}
Auth::requireLogin();
$user = Auth::user() ?? [];

/* ------------------------------------------------------------------ CSRF gate */

if ($method === 'POST' && !Security::verifyCsrf(is_string($_POST['_token'] ?? null) ? $_POST['_token'] : null)) {
    admin_flash('error', 'اعتبار درخواست تأیید نشد (CSRF). صفحه را دوباره باز کن و امتحان کن.');
    admin_go('dashboard');
}

/* ------------------------------------------------------------------ global POST: publish */

if ($method === 'POST' && $action === 'publish') {
    $note = trim((string) ($_POST['note'] ?? ''));
    $result = $repo->publish(Auth::id(), $note);
    if ($result['ok']) {
        admin_flash('ok', 'تغییرات با موفقیت روی سایت منتشر شد.');
    } else {
        admin_flash('error', "انتشار انجام نشد:\n" . implode("\n", $result['errors']));
    }
    admin_go('versions');
}

/* ------------------------------------------------------------------ POST handlers */

if ($method === 'POST') {
    $data = $repo->draft();

    switch ($page) {
        case 'site':
            if ($action === 'site_save') {
                $data['settings']['brand'] = trim((string) ($_POST['brand'] ?? ''));
                $data['settings']['default_locale'] = in_array($_POST['default_locale'] ?? '', ['en', 'fa'], true) ? (string) $_POST['default_locale'] : 'en';
                $hero = is_array($_POST['hero'] ?? null) ? $_POST['hero'] : [];
                foreach (['eyebrow', 'title', 'subtitle', 'primary_cta', 'secondary_cta'] as $k) {
                    $data['settings']['hero'][$k] = bi_in($hero[$k] ?? []);
                }
                $data['settings']['resume'] = trim((string) ($_POST['resume'] ?? ''));
                admin_save_and_warn($repo, $data, 'تنظیمات سایت ذخیره شد.');
                admin_go('site');
            }
            break;

        case 'appearance':
            if ($action === 'appearance_save') {
                $a = $data['settings']['appearance'];
                $mode = (string) ($_POST['time_mode'] ?? 'auto');
                $a['time_mode'] = in_array($mode, ['auto', 'day', 'night'], true) ? $mode : 'auto';
                $a['hoodie_color'] = Content::hexColor((string) ($_POST['hoodie_color'] ?? ''), $a['hoodie_color']);
                $a['show_cat'] = !empty($_POST['show_cat']);
                $a['show_fireflies'] = !empty($_POST['show_fireflies']);
                $a['show_clouds'] = !empty($_POST['show_clouds']);
                $data['settings']['appearance'] = $a;
                admin_save_and_warn($repo, $data, 'تنظیمات ظاهر ذخیره شد.');
                admin_go('appearance');
            }
            break;

        case 'seo':
            if ($action === 'seo_save') {
                $seo = is_array($_POST['seo'] ?? null) ? $_POST['seo'] : [];
                $data['settings']['seo']['title'] = bi_in($seo['title'] ?? []);
                $data['settings']['seo']['description'] = bi_in($seo['description'] ?? []);
                $data['settings']['seo']['og_image'] = trim((string) ($_POST['og_image'] ?? ''));
                admin_save_and_warn($repo, $data, 'تنظیمات سئو ذخیره شد.');
                admin_go('seo');
            }
            break;

        case 'sections':
            if ($action === 'core_toggle') {
                $key = (string) ($_POST['key'] ?? '');
                if (isset($data['sections'][$key])) {
                    $data['sections'][$key]['enabled'] = !$data['sections'][$key]['enabled'];
                    admin_save_and_warn($repo, $data, 'وضعیت بخش تغییر کرد.');
                }
                admin_go('sections');
            }
            if ($action === 'core_move') {
                $key = (string) ($_POST['key'] ?? '');
                $dir = ((int) ($_POST['dir'] ?? 0)) < 0 ? -1 : 1;
                $ordered = Content::orderedCoreSections($data);
                $keys = array_column($ordered, 'key');
                $pos = array_search($key, $keys, true);
                if ($pos !== false) {
                    $swap = $pos + $dir;
                    if (isset($keys[$swap])) {
                        [$keys[$pos], $keys[$swap]] = [$keys[$swap], $keys[$pos]];
                        foreach ($keys as $i => $k) {
                            $data['sections'][$k]['order'] = $i + 1;
                        }
                        admin_save_and_warn($repo, $data, 'ترتیب بخش‌ها تغییر کرد.');
                    }
                }
                admin_go('sections');
            }
            if ($action === 'custom_toggle') {
                $id = (string) ($_POST['id'] ?? '');
                foreach ($data['custom_sections'] as &$cs) {
                    if ($cs['id'] === $id) {
                        $cs['enabled'] = !$cs['enabled'];
                    }
                }
                unset($cs);
                admin_save_and_warn($repo, $data, 'وضعیت بخش سفارشی تغییر کرد.');
                admin_go('sections');
            }
            if ($action === 'custom_move') {
                $id = (string) ($_POST['id'] ?? '');
                $dir = ((int) ($_POST['dir'] ?? 0)) < 0 ? -1 : 1;
                $ordered = Content::orderedCustomSections($data, false);
                $ids = array_column($ordered, 'id');
                $pos = array_search($id, $ids, true);
                if ($pos !== false && isset($ids[$pos + $dir])) {
                    [$ids[$pos], $ids[$pos + $dir]] = [$ids[$pos + $dir], $ids[$pos]];
                    $orders = array_flip($ids);
                    foreach ($data['custom_sections'] as &$cs) {
                        $cs['order'] = (int) ($orders[$cs['id']] ?? 0) + 1;
                    }
                    unset($cs);
                    admin_save_and_warn($repo, $data, 'ترتیب بخش‌های سفارشی تغییر کرد.');
                }
                admin_go('sections');
            }
            if ($action === 'custom_delete') {
                $id = (string) ($_POST['id'] ?? '');
                $before = count($data['custom_sections']);
                $data['custom_sections'] = array_values(array_filter($data['custom_sections'], static fn (array $cs): bool => $cs['id'] !== $id));
                if (count($data['custom_sections']) !== $before) {
                    admin_save_and_warn($repo, $data, 'بخش سفارشی حذف شد.');
                }
                admin_go('sections');
            }
            if ($action === 'custom_create') {
                $title = bi_in($_POST['title'] ?? []);
                $type = (string) ($_POST['type'] ?? 'cards');
                if (!in_array($type, Content::CUSTOM_TYPES, true)) {
                    $type = 'cards';
                }
                $source = $title['en'] !== '' ? $title['en'] : $title['fa'];
                if ($source === '') {
                    admin_flash('error', 'برای بخش جدید حداقل یک عنوان وارد کن.');
                    admin_go('sections');
                }
                $baseId = str_slug($source, 'section');
                $taken = array_column($data['custom_sections'], 'id');
                $id = $baseId;
                $n = 2;
                while (in_array($id, $taken, true)) {
                    $id = $baseId . '-' . $n;
                    $n++;
                }
                $maxOrder = 0;
                foreach ($data['custom_sections'] as $cs) {
                    $maxOrder = max($maxOrder, (int) $cs['order']);
                }
                $data['custom_sections'][] = [
                    'id' => $id,
                    'type' => $type,
                    'enabled' => true,
                    'order' => $maxOrder + 1,
                    'title' => $title,
                    'nav' => ['en' => $title['en'], 'fa' => $title['fa']],
                    'eyebrow' => ['en' => '', 'fa' => ''],
                    'intro' => ['en' => '', 'fa' => ''],
                    'body' => ['en' => '', 'fa' => ''],
                    'items' => [],
                ];
                admin_save_and_warn($repo, $data, 'بخش سفارشی ساخته شد. حالا محتوایش را کامل کن.');
                admin_go('custom', ['id' => $id]);
            }
            break;

        case 'section':
            $key = (string) ($_GET['key'] ?? '');
            if ($action === 'section_save' && isset($data['sections'][$key])) {
                $s = $data['sections'][$key];
                $s['title'] = bi_in($_POST['title'] ?? []);
                $s['nav'] = bi_in($_POST['nav'] ?? []);
                $s['eyebrow'] = bi_in($_POST['eyebrow'] ?? []);
                $s['intro'] = bi_in($_POST['intro'] ?? []);

                if ($key === 'about') {
                    $s['body'] = bi_in($_POST['body'] ?? []);
                    $facts = [];
                    foreach (rows_in('facts') as $row) {
                        $label = bi_in($row['label'] ?? []);
                        $value = bi_in($row['value'] ?? []);
                        if (implode('', $label) === '' && implode('', $value) === '') {
                            continue;
                        }
                        $facts[] = ['label' => $label, 'value' => $value];
                    }
                    $s['facts'] = $facts;
                } elseif ($key === 'projects') {
                    $s['os_title'] = bi_in($_POST['os_title'] ?? []);
                } elseif ($key === 'skills') {
                    $groups = [];
                    foreach (rows_in('groups') as $row) {
                        $name = bi_in($row['name'] ?? []);
                        $tags = is_string($row['tags'] ?? null) ? $row['tags'] : '';
                        if (implode('', $name) === '' && trim($tags) === '') {
                            continue;
                        }
                        $groups[] = ['name' => $name, 'tags' => Content::tags($tags)];
                    }
                    $s['groups'] = $groups;
                    $learning = [];
                    foreach (rows_in('learning') as $row) {
                        $title = bi_in($row['title'] ?? []);
                        $note = bi_in($row['note'] ?? []);
                        if (implode('', $title) === '' && implode('', $note) === '') {
                            continue;
                        }
                        $learning[] = ['title' => $title, 'note' => $note];
                    }
                    $s['learning'] = $learning;
                } elseif ($key === 'journey') {
                    $items = [];
                    foreach (rows_in('items') as $row) {
                        $item = [
                            'period' => bi_in($row['period'] ?? []),
                            'kind' => in_array($row['kind'] ?? '', Content::JOURNEY_KINDS, true) ? (string) $row['kind'] : 'milestone',
                            'title' => bi_in($row['title'] ?? []),
                            'place' => bi_in($row['place'] ?? []),
                            'description' => bi_in($row['description'] ?? []),
                        ];
                        $flat = array_merge($item['period'], $item['title'], $item['place'], $item['description']);
                        if (implode('', $flat) === '') {
                            continue;
                        }
                        $items[] = $item;
                    }
                    $s['items'] = $items;
                } elseif ($key === 'contact') {
                    $s['email'] = trim((string) ($_POST['email'] ?? ''));
                    $s['form_enabled'] = !empty($_POST['form_enabled']);
                    $s['note'] = bi_in($_POST['note'] ?? []);
                    $socials = [];
                    $iconKeys = array_keys(adm_icon_options());
                    foreach (rows_in('socials') as $row) {
                        $label = trim((string) ($row['label'] ?? ''));
                        $url = trim((string) ($row['url'] ?? ''));
                        if ($label === '' && $url === '') {
                            continue;
                        }
                        $icon = (string) ($row['icon'] ?? 'link');
                        $socials[] = [
                            'label' => $label,
                            'url' => $url,
                            'icon' => in_array($icon, $iconKeys, true) ? $icon : 'link',
                        ];
                    }
                    $s['socials'] = $socials;
                }
                $s['enabled'] = !empty($_POST['enabled']);
                $data['sections'][$key] = $s;
                admin_save_and_warn($repo, $data, 'بخش ذخیره شد.');
                admin_go('section', ['key' => $key]);
            }
            admin_go('sections');
            break;

        case 'projects':
            if ($action === 'project_move') {
                $id = (string) ($_POST['id'] ?? '');
                $dir = ((int) ($_POST['dir'] ?? 0)) < 0 ? -1 : 1;
                $projects = $data['projects'];
                usort($projects, static fn (array $a, array $b): int => (int) $a['sort'] <=> (int) $b['sort']);
                $ids = array_column($projects, 'id');
                $pos = array_search($id, $ids, true);
                if ($pos !== false && isset($ids[$pos + $dir])) {
                    [$ids[$pos], $ids[$pos + $dir]] = [$ids[$pos + $dir], $ids[$pos]];
                    $order = array_flip($ids);
                    foreach ($data['projects'] as &$p) {
                        $p['sort'] = (int) ($order[$p['id']] ?? 0) + 1;
                    }
                    unset($p);
                    admin_save_and_warn($repo, $data, 'ترتیب پروژه‌ها تغییر کرد.');
                }
                admin_go('projects');
            }
            if ($action === 'project_toggle' || $action === 'project_feature') {
                $id = (string) ($_POST['id'] ?? '');
                $field = $action === 'project_toggle' ? 'visible' : 'featured';
                foreach ($data['projects'] as &$p) {
                    if ($p['id'] === $id) {
                        $p[$field] = !$p[$field];
                    }
                }
                unset($p);
                admin_save_and_warn($repo, $data, $field === 'visible' ? 'وضعیت نمایش پروژه تغییر کرد.' : 'وضعیت ویژه‌بودن پروژه تغییر کرد.');
                admin_go('projects');
            }
            if ($action === 'project_duplicate') {
                $id = (string) ($_POST['id'] ?? '');
                $copy = null;
                $maxSort = 0;
                foreach ($data['projects'] as $p) {
                    $maxSort = max($maxSort, (int) $p['sort']);
                    if ($p['id'] === $id) {
                        $copy = $p;
                    }
                }
                if ($copy) {
                    $copy['id'] = random_id('prj-');
                    $copy['slug'] = unique_slug((string) $copy['slug'] . '-copy', $data['projects']);
                    $copy['title']['en'] = trim((string) $copy['title']['en'] . ' (copy)');
                    $copy['visible'] = false;
                    $copy['featured'] = false;
                    $copy['sort'] = $maxSort + 1;
                    $data['projects'][] = $copy;
                    admin_save_and_warn($repo, $data, 'یک کپی از پروژه ساخته شد (نامرئی).');
                    admin_go('project', ['id' => $copy['id']]);
                }
                admin_go('projects');
            }
            if ($action === 'project_delete') {
                $id = (string) ($_POST['id'] ?? '');
                $before = count($data['projects']);
                $data['projects'] = array_values(array_filter($data['projects'], static fn (array $p): bool => $p['id'] !== $id));
                if (count($data['projects']) !== $before) {
                    admin_save_and_warn($repo, $data, 'پروژه از پیش‌نویس حذف شد. (نسخه منتشرشده تا انتشار بعدی دست‌نخورده می‌ماند.)');
                }
                admin_go('projects');
            }
            break;

        case 'project':
            if ($action === 'project_save') {
                $id = (string) ($_POST['id'] ?? '');
                $isNew = $id === '' || $id === 'new';
                $existing = null;
                $maxSort = 0;
                foreach ($data['projects'] as $p) {
                    $maxSort = max($maxSort, (int) $p['sort']);
                    if (!$isNew && $p['id'] === $id) {
                        $existing = $p;
                    }
                }
                if (!$isNew && $existing === null) {
                    admin_flash('error', 'پروژه مورد نظر پیدا نشد.');
                    admin_go('projects');
                }
                $projectId = $isNew ? random_id('prj-') : $id;
                $title = bi_in($_POST['title'] ?? []);
                $rawSlug = clean_slug((string) ($_POST['slug'] ?? ''));
                if ($rawSlug === '') {
                    $rawSlug = str_slug($title['en'] !== '' ? $title['en'] : 'project', 'project');
                    $rawSlug = clean_slug($rawSlug);
                }
                $project = [
                    'id' => $projectId,
                    'slug' => unique_slug($rawSlug, $data['projects'], $projectId),
                    'title' => $title,
                    'summary' => bi_in($_POST['summary'] ?? []),
                    'description' => bi_in($_POST['description'] ?? []),
                    'folder' => in_array($_POST['folder'] ?? '', Content::FOLDERS, true) ? (string) $_POST['folder'] : 'web',
                    'status' => in_array($_POST['status'] ?? '', Content::STATUSES, true) ? (string) $_POST['status'] : 'live',
                    'year' => trim((string) ($_POST['year'] ?? '')),
                    'tech' => Content::tags((string) ($_POST['tech'] ?? '')),
                    'cover' => trim((string) ($_POST['cover'] ?? '')),
                    'demo_url' => trim((string) ($_POST['demo_url'] ?? '')),
                    'github_url' => trim((string) ($_POST['github_url'] ?? '')),
                    'featured' => !empty($_POST['featured']),
                    'visible' => !empty($_POST['visible']),
                    'sort' => (int) ($_POST['sort'] ?? 0),
                ];
                if ($project['sort'] <= 0) {
                    $project['sort'] = $existing ? (int) $existing['sort'] : $maxSort + 1;
                }
                if ($isNew) {
                    $data['projects'][] = $project;
                    admin_save_and_warn($repo, $data, 'پروژه ساخته شد. می‌تونی همین حالا انتشارش بدی.');
                } else {
                    foreach ($data['projects'] as $i => $p) {
                        if ($p['id'] === $projectId) {
                            $data['projects'][$i] = $project;
                        }
                    }
                    admin_save_and_warn($repo, $data, 'پروژه ذخیره شد.');
                }
                admin_go('project', ['id' => $projectId, 'saved' => 1]);
            }
            break;

        case 'custom':
            if ($action === 'custom_save') {
                $id = (string) ($_POST['id'] ?? '');
                $found = false;
                $type = (string) ($_POST['type'] ?? 'cards');
                if (!in_array($type, Content::CUSTOM_TYPES, true)) {
                    $type = 'cards';
                }
                $items = [];
                foreach (rows_in('items') as $row) {
                    $item = [
                        'title' => bi_in($row['title'] ?? []),
                        'subtitle' => bi_in($row['subtitle'] ?? []),
                        'body' => bi_in($row['body'] ?? []),
                        'url' => trim((string) ($row['url'] ?? '')),
                    ];
                    $flat = array_merge($item['title'], $item['subtitle'], $item['body']);
                    if (implode('', $flat) === '' && $item['url'] === '') {
                        continue;
                    }
                    $items[] = $item;
                }
                foreach ($data['custom_sections'] as $i => $cs) {
                    if ($cs['id'] === $id) {
                        $cs['type'] = $type;
                        $cs['enabled'] = !empty($_POST['enabled']);
                        $cs['title'] = bi_in($_POST['title'] ?? []);
                        $cs['nav'] = bi_in($_POST['nav'] ?? []);
                        $cs['eyebrow'] = bi_in($_POST['eyebrow'] ?? []);
                        $cs['intro'] = bi_in($_POST['intro'] ?? []);
                        $cs['body'] = bi_in($_POST['body'] ?? []);
                        $cs['items'] = $items;
                        $data['custom_sections'][$i] = $cs;
                        $found = true;
                    }
                }
                if ($found) {
                    admin_save_and_warn($repo, $data, 'بخش سفارشی ذخیره شد.');
                }
                admin_go('custom', ['id' => $id]);
            }
            break;

        case 'media':
            if ($action === 'media_upload') {
                $kind = ($_POST['kind'] ?? 'image') === 'pdf' ? 'pdf' : 'image';
                $file = $_FILES['file'] ?? null;
                try {
                    if (!is_array($file)) {
                        throw new RuntimeException('فایلی انتخاب نشده است.');
                    }
                    $row = $library->upload($file, $kind, Auth::id());
                    admin_flash('ok', 'فایل آپلود شد: ' . $row['path']);
                } catch (Throwable $e) {
                    admin_flash('error', $e->getMessage());
                }
                admin_go('media');
            }
            if ($action === 'media_delete') {
                $mid = (int) ($_POST['id'] ?? 0);
                $row = $library->find($mid);
                if ($row) {
                    $used = MediaLibrary::pathIsUsed((string) $row['path'], [$repo->draft(), $repo->published()]);
                    if ($used) {
                        admin_flash('error', 'این فایل در پیش‌نویس یا نسخه منتشرشده استفاده شده و حذف نمی‌شود. اول ارجاعش را از محتوا بردار.');
                    } else {
                        $library->delete($mid);
                        admin_flash('ok', 'فایل حذف شد.');
                    }
                }
                admin_go('media');
            }
            break;

        case 'messages':
            $filter = in_array($_POST['filter'] ?? 'all', ['all', 'unread', 'read'], true) ? (string) $_POST['filter'] : 'all';
            if ($action === 'message_read') {
                $mid = (int) ($_POST['id'] ?? 0);
                $inbox->setRead($mid, !empty($_POST['read']));
                admin_flash('ok', !empty($_POST['read']) ? 'پیام خوانده‌شده علامت خورد.' : 'پیام به حالت خوانده‌نشده برگشت.');
                admin_go('messages', ['filter' => $filter]);
            }
            if ($action === 'message_delete') {
                $inbox->delete((int) ($_POST['id'] ?? 0));
                admin_flash('ok', 'پیام حذف شد.');
                admin_go('messages', ['filter' => $filter]);
            }
            admin_go('messages');
            break;

        case 'versions':
            if ($action === 'version_load') {
                $result = $repo->loadVersionIntoDraft((int) ($_POST['id'] ?? 0));
                admin_flash($result['ok'] ? 'ok' : 'error', $result['ok'] ? 'محتوای نسخه در پیش‌نویس بارگذاری شد. هنوز چیزی منتشر نشده.' : implode("\n", $result['errors']));
                admin_go('versions');
            }
            if ($action === 'version_restore') {
                $result = $repo->restoreVersion((int) ($_POST['id'] ?? 0), Auth::id());
                admin_flash($result['ok'] ? 'ok' : 'error', $result['ok'] ? 'این نسخه دوباره منتشر شد و پیش‌نویس هم با آن جایگزین شد.' : implode("\n", $result['errors']));
                admin_go('versions');
            }
            break;

        case 'account':
            if ($action === 'account_password') {
                $current = (string) ($_POST['current_password'] ?? '');
                $new = (string) ($_POST['new_password'] ?? '');
                $confirm = (string) ($_POST['confirm_password'] ?? '');
                $hash = (string) $pdo->query('SELECT password_hash FROM admins WHERE id = ' . (int) Auth::id())->fetchColumn();
                if (!password_verify($current, $hash)) {
                    admin_flash('error', 'رمز عبور فعلی درست نیست.');
                } elseif (mb_strlen($new) < 8) {
                    admin_flash('error', 'رمز عبور جدید باید حداقل ۸ کاراکتر باشد.');
                } elseif ($new !== $confirm) {
                    admin_flash('error', 'تکرار رمز عبور جدید مطابقت ندارد.');
                } else {
                    $pdo->prepare('UPDATE admins SET password_hash = ? WHERE id = ?')->execute([password_hash($new, PASSWORD_DEFAULT), Auth::id()]);
                    admin_flash('ok', 'رمز عبور با موفقیت تغییر کرد.');
                }
                admin_go('account');
            }
            break;
    }
    admin_go($page);
}

/* ------------------------------------------------------------------ GET: data for views */

$latestPublished = $repo->latestPublishedRow();
$draftStatus = $latestPublished
    ? 'آخرین انتشار: ' . format_dt((string) ($latestPublished['published_at'] ?? $latestPublished['updated_at'] ?? ''))
    : 'هنوز نسخه‌ای منتشر نشده';

$view = $page;
$vars = [];
$title = 'پیشخوان';

switch ($page) {
    case 'dashboard':
        $title = 'پیشخوان';
        $draft = $repo->draft();
        $vars = [
            'draft' => $draft,
            'published' => $latestPublished,
            'draftRow' => $repo->draftRow(),
            'unreadMessages' => $inbox->unreadCount(),
            'totalMessages' => $inbox->totalCount(),
            'recentMessages' => $inbox->recent('all', 4),
            'mediaCount' => count($library->all()),
            'imageCount' => count($library->images()),
            'versionsCount' => count($repo->versions(200)),
            'projectCount' => count($draft['projects']),
            'visibleProjectCount' => count(array_filter($draft['projects'], static fn ($p) => (bool) $p['visible'])),
            'customCount' => count($draft['custom_sections']),
            'validationErrors' => Content::validate($draft),
            'publishedAt' => $latestPublished,
        ];
        break;

    case 'site':
        $title = 'تنظیمات سایت';
        $vars = ['settings' => $repo->draft()['settings'], 'pdfs' => array_values(array_filter($library->all(), static fn ($m) => str_contains((string) $m['mime'], 'pdf')))];
        break;

    case 'appearance':
        $title = 'ظاهر و کاراکتر';
        $vars = ['appearance' => $repo->draft()['settings']['appearance']];
        break;

    case 'seo':
        $title = 'سئو و اشتراک‌گذاری';
        $vars = ['seo' => $repo->draft()['settings']['seo']];
        break;

    case 'sections':
        $title = 'بخش‌ها و منو';
        $data = $repo->draft();
        $vars = [
            'core' => Content::orderedCoreSections($data),
            'custom' => Content::orderedCustomSections($data, false),
            'customTypes' => ['cards' => 'کارت‌ها', 'text' => 'متن‌ها', 'timeline' => 'خط زمانی', 'links' => 'لینک‌ها'],
        ];
        break;

    case 'section':
        $key = (string) ($_GET['key'] ?? '');
        $data = $repo->draft();
        if (!isset($data['sections'][$key])) {
            admin_flash('error', 'بخش مورد نظر وجود ندارد.');
            admin_go('sections');
        }
        $labels = ['about' => 'درباره من', 'projects' => 'پروژه‌ها', 'skills' => 'مهارت‌ها و هوش مصنوعی', 'journey' => 'مسیر', 'contact' => 'ارتباط'];
        $title = 'ویرایش بخش «' . ($labels[$key] ?? $key) . '»';
        $vars = ['key' => $key, 'section' => $data['sections'][$key], 'label' => $labels[$key] ?? $key, 'iconOptions' => adm_icon_options()];
        break;

    case 'projects':
        $title = 'پروژه‌ها';
        $data = $repo->draft();
        $projects = $data['projects'];
        usort($projects, static fn (array $a, array $b): int => (int) $a['sort'] <=> (int) $b['sort']);
        $vars = ['projects' => $projects];
        break;

    case 'project':
        $id = (string) ($_GET['id'] ?? 'new');
        $data = $repo->draft();
        $project = null;
        $isNew = $id === 'new';
        if (!$isNew) {
            foreach ($data['projects'] as $p) {
                if ($p['id'] === $id) {
                    $project = $p;
                }
            }
            if ($project === null) {
                admin_flash('error', 'پروژه مورد نظر پیدا نشد.');
                admin_go('projects');
            }
        } else {
            $maxSort = 0;
            foreach ($data['projects'] as $p) {
                $maxSort = max($maxSort, (int) $p['sort']);
            }
            $project = [
                'id' => 'new', 'slug' => '', 'title' => ['en' => '', 'fa' => ''], 'summary' => ['en' => '', 'fa' => ''],
                'description' => ['en' => '', 'fa' => ''], 'folder' => 'web', 'status' => 'wip', 'year' => (string) date('Y'),
                'tech' => [], 'cover' => '', 'demo_url' => '', 'github_url' => '', 'featured' => false, 'visible' => true, 'sort' => $maxSort + 1,
            ];
        }
        $title = $isNew ? 'پروژه جدید' : 'ویرایش پروژه';
        $vars = ['project' => $project, 'isNew' => $isNew, 'justSaved' => isset($_GET['saved'])];
        break;

    case 'custom':
        $id = (string) ($_GET['id'] ?? '');
        $data = $repo->draft();
        $section = null;
        foreach ($data['custom_sections'] as $cs) {
            if ($cs['id'] === $id) {
                $section = $cs;
            }
        }
        if ($section === null) {
            admin_flash('error', 'بخش سفارشی مورد نظر پیدا نشد.');
            admin_go('sections');
        }
        $title = 'ویرایش بخش سفارشی';
        $vars = ['section' => $section, 'customTypes' => ['cards' => 'کارت‌ها', 'text' => 'متن‌ها', 'timeline' => 'خط زمانی', 'links' => 'لینک‌ها']];
        break;

    case 'media':
        $title = 'کتابخانه رسانه';
        $all = $library->all();
        $docs = [$repo->draft(), $repo->published()];
        $usage = [];
        foreach ($all as $m) {
            $usage[(int) $m['id']] = MediaLibrary::pathIsUsed((string) $m['path'], $docs);
        }
        $images = array_values(array_filter($all, static fn ($m) => str_starts_with((string) $m['mime'], 'image/')));
        $pdfs = array_values(array_filter($all, static fn ($m) => str_contains((string) $m['mime'], 'pdf')));
        $vars = ['images' => $images, 'pdfs' => $pdfs, 'usage' => $usage, 'uploadMax' => ini_bytes((string) ini_get('upload_max_filesize')), 'postMax' => ini_bytes((string) ini_get('post_max_size'))];
        break;

    case 'messages':
        $title = 'پیام‌ها';
        $filter = is_string($_GET['filter'] ?? null) ? $_GET['filter'] : 'all';
        if (!in_array($filter, ['all', 'unread', 'read'], true)) {
            $filter = 'all';
        }
        $vars = ['messages' => $inbox->recent($filter, 200), 'filter' => $filter, 'unread' => $inbox->unreadCount(), 'total' => $inbox->totalCount()];
        break;

    case 'versions':
        $title = 'نسخه‌ها و انتشار';
        $draft = $repo->draft();
        $vars = [
            'versions' => $repo->versions(60),
            'draftRow' => $repo->draftRow(),
            'publishedRow' => $latestPublished,
            'validationErrors' => Content::validate($draft),
            'projectsCount' => count($draft['projects']),
            'sectionsCount' => count($draft['custom_sections']) + 5,
        ];
        break;

    case 'preview':
        $title = 'پیش‌نمایش سایت';
        $data = $repo->draft();
        $vars = ['settings' => $data['settings'], 'publishedRow' => $latestPublished, 'draftRow' => $repo->draftRow(), 'validationErrors' => Content::validate($data)];
        break;

    case 'account':
        $title = 'حساب کاربری';
        $vars = ['user' => $user];
        break;
}

$content = render_view('admin/' . $view, $vars);
$flashes = admin_flashes_take();
$mediaImages = $library->images();
$mediaPdfs = array_values(array_filter($library->all(), static fn (array $m): bool => str_contains((string) $m['mime'], 'pdf')));
$unread = $inbox->unreadCount();
$brand = 'WebMirza';
$previewable = true;

header('Content-Type: text/html; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate');
echo render_view('admin/layout', [
    'title' => $title,
    'page' => $page,
    'content' => $content,
    'user' => $user,
    'unread' => $unread,
    'mediaImages' => $mediaImages,
    'mediaPdfs' => $mediaPdfs,
    'flashes' => $flashes,
    'brand' => $brand,
    'draftStatus' => $draftStatus,
    'previewable' => $previewable,
]);

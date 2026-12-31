<?php

use App\Content;

/**
 * Public shell: 3D UI chrome + server-rendered fallback.
 *
 * @var array<string,mixed> $data
 * @var array<string,mixed>|null $project
 * @var string $projectSlug
 * @var string $locale
 * @var array<string,mixed> $payload
 * @var array<string,array{en:string,fa:string}> $uiAll
 * @var bool $isPreview
 * @var string $contactToken
 * @var string $contactStatus
 * @var string $contactReason
 */
$t = static fn (string $key): string => $uiAll[$key][$locale] ?? $uiAll[$key]['en'] ?? $key;
$settings = $data['settings'];
$brand = (string) $settings['brand'];
$isFa = $locale === 'fa';
$dir = $isFa ? 'rtl' : 'ltr';
$otherLocale = $isFa ? 'en' : 'fa';
$homeUrl = public_url($locale);
$resumeUrl = $settings['resume'] ? media_url($settings['resume']) : '';

$coreSections = Content::orderedCoreSections($data);
$enabledCore = array_values(array_filter($coreSections, static fn (array $s): bool => (bool) $s['enabled']));
$customEnabled = Content::orderedCustomSections($data, true);

$navItems = [];
foreach ($enabledCore as $section) {
    $navItems[] = [
        'key' => $section['key'],
        'label' => loc($section['nav'] + ['en' => '', 'fa' => ''], $locale) ?: loc($section['title'], $locale),
        'icon' => match ($section['key']) {
            'about' => 'user',
            'projects' => 'folder',
            'skills' => 'sparkles',
            'journey' => 'map',
            'contact' => 'mail',
            default => 'sparkles',
        },
    ];
}
if ($customEnabled) {
    $navItems[] = ['key' => 'more', 'label' => $t('more_nav'), 'icon' => 'notebook'];
}

$langHref = $project ? public_project_url($otherLocale, (string) $project['slug']) : public_url($otherLocale);
if ($isPreview) {
    $langHref .= '?preview=1';
}

$canonical = $project ? public_project_url($locale, (string) $project['slug']) : public_url($locale);
$metaTitle = $project
    ? loc($project['title'], $locale) . ' — ' . $brand
    : loc($settings['seo']['title'], $locale, $brand);
$metaDescription = $project
    ? str_limit(loc($project['summary'], $locale), 180)
    : str_limit(loc($settings['seo']['description'], $locale), 180);

$ogPath = $project && !empty($project['cover']) ? (string) $project['cover'] : (string) $settings['seo']['og_image'];
if ($ogPath === '') {
    $ogPath = '/assets/img/og-default.png';
}
$ogImage = preg_match('#^https?://#i', $ogPath) ? $ogPath : url(media_url($ogPath));
$brandInitial = mb_strtoupper(mb_substr($brand, 0, 1));
$timeMode = (string) ($settings['appearance']['time_mode'] ?? 'auto');
$previewExit = $canonical;
?>
<!doctype html>
<html lang="<?= $isFa ? 'fa' : 'en' ?>" dir="<?= $dir ?>" data-time="day">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title><?= e($metaTitle) ?></title>
  <meta name="description" content="<?= e($metaDescription) ?>">
  <link rel="canonical" href="<?= e($canonical) ?>">
  <link rel="alternate" hreflang="en" href="<?= e($project ? public_project_url('en', (string) $project['slug']) : public_url('en')) ?>">
  <link rel="alternate" hreflang="fa" href="<?= e($project ? public_project_url('fa', (string) $project['slug']) : public_url('fa')) ?>">
  <link rel="alternate" hreflang="x-default" href="<?= e($project ? public_project_url('en', (string) $project['slug']) : public_url('en')) ?>">
  <meta property="og:type" content="<?= $project ? 'article' : 'website' ?>">
  <meta property="og:site_name" content="<?= e($brand) ?>">
  <meta property="og:title" content="<?= e($metaTitle) ?>">
  <meta property="og:description" content="<?= e($metaDescription) ?>">
  <meta property="og:url" content="<?= e($canonical) ?>">
  <meta property="og:image" content="<?= e($ogImage) ?>">
  <meta property="og:locale" content="<?= $isFa ? 'fa_IR' : 'en_US' ?>">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="<?= e($metaTitle) ?>">
  <meta name="twitter:description" content="<?= e($metaDescription) ?>">
  <meta name="twitter:image" content="<?= e($ogImage) ?>">
  <meta name="theme-color" content="#b8deff">
  <link rel="icon" href="<?= e(asset('/assets/img/favicon.svg')) ?>" type="image/svg+xml">
  <link rel="preload" href="<?= e(asset('/assets/fonts/fredoka-latin.woff2')) ?>" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="<?= e(asset('/assets/fonts/nunito-sans-latin.woff2')) ?>" as="font" type="font/woff2" crossorigin>
  <?php if ($isFa): ?>
  <link rel="preload" href="<?= e(asset('/assets/fonts/vazirmatn-arabic.woff2')) ?>" as="font" type="font/woff2" crossorigin>
  <?php endif; ?>
  <link rel="stylesheet" href="<?= e(asset('/assets/css/site.css')) ?>">
  <link rel="preload" href="<?= e(asset('/assets/img/island-poster.svg')) ?>" as="image" type="image/svg+xml">
  <script>
  (function () {
    var d = document.documentElement;
    var params = new URLSearchParams(location.search);
    var lite = params.get('lite') === '1';
    var mode = <?= json_encode($timeMode) ?>;
    var saved = null;
    try { saved = localStorage.getItem('wm_time'); } catch (e) {}
    if (saved !== 'day' && saved !== 'night') {
      if (mode === 'day') saved = 'day';
      else if (mode === 'night') saved = 'night';
      else { var h = new Date().getHours(); saved = (h >= 7 && h < 19) ? 'day' : 'night'; }
    }
    d.dataset.time = saved;
    if (!lite) {
      try {
        var c = document.createElement('canvas');
        if (window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl'))) {
          d.classList.add('mode-loading');
        }
      } catch (e) {}
    }
    window.setTimeout(function () {
      if (d.classList.contains('mode-loading') && !d.classList.contains('mode-3d')) {
        d.classList.remove('mode-loading');
        var l = document.getElementById('site-loader');
        if (l) l.hidden = true;
      }
    }, 9000);
  })();
  </script>
  <script type="application/ld+json"><?= json_encode([
      '@context' => 'https://schema.org',
      '@type' => 'Person',
      'name' => $brand,
      'url' => $homeUrl,
      'description' => str_limit(loc($settings['seo']['description'], $locale), 200),
      'knowsAbout' => ['Web development', 'PHP', 'JavaScript', 'Artificial intelligence'],
  ], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_HEX_TAG) ?></script>
</head>
<body class="site-body locale-<?= $locale ?> <?= $isPreview ? 'is-preview' : '' ?> <?= $project ? 'has-project' : '' ?>">

<a class="skip-link" href="#panel"><?= e($t('skip')) ?></a>

<!-- Loader (only visible while the 3D world boots) -->
<div class="site-loader" id="site-loader" role="status" aria-live="polite">
  <div class="loader-card">
    <div class="loader-scene" aria-hidden="true">
      <span class="loader-cloud loader-cloud--a"></span>
      <span class="loader-cloud loader-cloud--b"></span>
      <span class="loader-isle"><span class="loader-house"></span></span>
      <span class="loader-spark loader-spark--a"></span>
      <span class="loader-spark loader-spark--b"></span>
      <span class="loader-spark loader-spark--c"></span>
    </div>
    <p class="loader-brand"><?= e($brand) ?></p>
    <p class="loader-text" data-loader-text><?= e($t('loading_1')) ?></p>
    <div class="loader-bar" aria-hidden="true"><span data-loader-bar></span></div>
  </div>
</div>

<?php if ($isPreview): ?>
<div class="preview-banner" role="status">
  <span class="preview-banner__dot"></span>
  <span><?= e($t('preview_banner')) ?></span>
  <span class="preview-banner__links">
    <a href="<?= e(admin_url()) ?>"><?= e($t('preview_back')) ?></a>
    <a href="<?= e($previewExit) ?>"><?= e($t('preview_exit')) ?></a>
  </span>
</div>
<?php endif; ?>

<div class="scene-root" id="scene-root" aria-hidden="true"></div>
<div class="scene-veil" id="scene-veil" aria-hidden="true"></div>

<div class="site-shell" id="site-shell">
  <!-- Hotspot layer lives inside the shell so panels, menus and toasts stack above it. -->
  <div class="hotspot-layer" id="hotspot-layer"></div>
  <header class="site-header" id="site-header">
    <a class="brand" href="<?= e($homeUrl) ?>" data-action="home" aria-label="<?= e($brand . ' — ' . $t('home')) ?>">
      <span class="brand__mark" aria-hidden="true"><?= e($brandInitial) ?></span>
      <span class="brand__word"><?= e($brand) ?><i>.</i></span>
    </a>

    <nav class="main-nav" id="main-nav" aria-label="Primary">
      <?php foreach ($navItems as $item): ?>
        <button type="button" class="nav-link" data-section="<?= e($item['key']) ?>">
          <?= e($item['label']) ?>
        </button>
      <?php endforeach; ?>
    </nav>

    <div class="header-actions">
      <button type="button" class="icon-btn" id="theme-toggle" data-action="theme" aria-label="<?= e($t('theme_to_night')) ?>" title="<?= e($t('theme_to_night')) ?>">
        <span class="icon-sun"><?= icon('sun') ?></span>
        <span class="icon-moon"><?= icon('moon') ?></span>
      </button>
      <button type="button" class="icon-btn" id="sound-toggle" data-action="sound" aria-pressed="false" aria-label="<?= e($t('sound_on')) ?>" title="<?= e($t('sound_on')) ?>">
        <span class="icon-sound-on"><?= icon('volume') ?></span>
        <span class="icon-sound-off"><?= icon('volume-off') ?></span>
      </button>
      <a class="lang-switch" href="<?= e($langHref) ?>" aria-label="<?= e($t('switch_language')) ?>">
        <?= icon('globe') ?><span><?= e($t('lang_label')) ?></span>
      </a>
      <button type="button" class="icon-btn menu-toggle" id="menu-toggle" aria-expanded="false" aria-controls="mobile-menu" aria-label="<?= e($t('menu')) ?>">
        <?= icon('menu') ?>
      </button>
    </div>
  </header>

  <section class="hero" id="hero" aria-labelledby="hero-title">
    <div class="hero__inner">
      <p class="hero__eyebrow"><span class="eyebrow-dot"></span><?= e(loc($settings['hero']['eyebrow'], $locale)) ?></p>
      <h1 class="hero__title" id="hero-title"><?= nl2br(e(loc($settings['hero']['title'], $locale))) ?></h1>
      <p class="hero__subtitle"><?= e(loc($settings['hero']['subtitle'], $locale)) ?></p>
      <div class="hero__actions">
        <button type="button" class="btn btn--primary" data-section="about">
          <span><?= e(loc($settings['hero']['primary_cta'], $locale)) ?></span><?= icon('arrow-right', 'btn__arrow') ?>
        </button>
        <button type="button" class="btn btn--ghost" data-section="projects">
          <span><?= e(loc($settings['hero']['secondary_cta'], $locale)) ?></span><?= icon('folder') ?>
        </button>
      </div>
    </div>
    <div class="hero__hint" aria-hidden="true">
      <span class="hero__hint-icon"><?= icon('mouse') ?></span>
      <span class="hint--desktop"><?= e($t('hero_hint')) ?></span>
      <span class="hint--touch"><?= e($t('hero_hint_touch')) ?></span>
    </div>
  </section>

  <div class="mobile-menu" id="mobile-menu" hidden>
    <div class="mobile-menu__scrim" data-action="close-menu"></div>
    <div class="mobile-menu__panel" role="dialog" aria-modal="true" aria-label="<?= e($t('menu')) ?>">
      <div class="mobile-menu__head">
        <span class="brand__word"><?= e($brand) ?><i>.</i></span>
        <button type="button" class="icon-btn" data-action="close-menu" aria-label="<?= e($t('close_menu')) ?>"><?= icon('x') ?></button>
      </div>
      <nav class="mobile-menu__nav" id="mobile-nav" aria-label="Mobile">
        <?php foreach ($navItems as $item): ?>
          <button type="button" class="mobile-nav-link" data-section="<?= e($item['key']) ?>">
            <span class="mobile-nav-link__icon"><?= icon($item['icon']) ?></span>
            <span><?= e($item['label']) ?></span>
            <?= icon('arrow-right', 'mobile-nav-link__arrow') ?>
          </button>
        <?php endforeach; ?>
      </nav>
      <div class="mobile-menu__foot">
        <a class="btn btn--ghost btn--small" href="<?= e($langHref) ?>"><?= icon('globe') ?><span><?= e($t('lang_label')) ?></span></a>
        <?php if ($resumeUrl): ?><a class="btn btn--ghost btn--small" href="<?= e($resumeUrl) ?>" target="_blank" rel="noopener"><?= icon('file') ?><span><?= e($t('resume_short')) ?></span></a><?php endif; ?>
      </div>
    </div>
  </div>

  <aside class="panel" id="panel" hidden aria-live="polite">
    <div class="panel__inner" id="panel-inner"></div>
  </aside>

  <div class="toast-stack" id="toast-stack" aria-live="polite" aria-atomic="false"></div>
</div>

<!-- Server-rendered storybook version: powers the lite mode, no-WebGL devices and search engines. -->
<?= render_view('fallback', [
    'data' => $data,
    'project' => $project,
    'locale' => $locale,
    'uiAll' => $uiAll,
    'contactToken' => $contactToken,
    'contactStatus' => $contactStatus,
    'contactReason' => $contactReason,
    'homeUrl' => $homeUrl,
    'langHref' => $langHref,
    'otherLocale' => $otherLocale,
    'isPreview' => $isPreview,
]) ?>

<script type="application/json" id="site-data"><?= json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?></script>
<script type="module" src="<?= e(asset('/assets/js/app.js')) ?>"></script>
</body>
</html>

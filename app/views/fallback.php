<?php

use App\Content;

/**
 * Server-rendered, JavaScript-optional version of the portfolio.
 *
 * @var array<string,mixed> $data
 * @var array<string,mixed>|null $project
 * @var string $locale
 * @var array<string,array{en:string,fa:string}> $uiAll
 * @var string $contactToken
 * @var string $contactStatus
 * @var string $contactReason
 * @var string $homeUrl
 * @var string $langHref
 * @var string $otherLocale
 * @var bool $isPreview
 */
$t = static fn (string $key): string => $uiAll[$key][$locale] ?? $uiAll[$key]['en'] ?? $key;
$settings = $data['settings'];
$brand = (string) $settings['brand'];
$isFa = $locale === 'fa';
$core = array_values(array_filter(Content::orderedCoreSections($data), static fn (array $s): bool => (bool) $s['enabled']));
$custom = Content::orderedCustomSections($data, true);
$projects = Content::visibleProjects($data);
$homeAnchor = $homeUrl . '#top';
$statusLabels = [
    'live' => $t('status_live'),
    'wip' => $t('status_wip'),
    'archived' => $t('status_archived'),
];
$folderLabels = [
    'web' => $t('folder_web'),
    'ai' => $t('folder_ai'),
    'experiments' => $t('folder_experiments'),
];
$kindLabels = [
    'education' => $t('journey_education'),
    'work' => $t('journey_work'),
    'learning' => $t('journey_learning'),
    'milestone' => $t('journey_milestone'),
];
$linkAttrs = static function (string $url): string {
    if (preg_match('#^https?://#i', $url)) {
        return ' target="_blank" rel="noopener noreferrer"';
    }
    return '';
};
$currentUrl = $project ? public_project_url($locale, (string) $project['slug']) : public_url($locale);
?>
<div class="static-content" id="static-content">
  <div class="lite-ribbon">
    <span><?= e($t('fallback_note')) ?></span>
    <a href="<?= e($currentUrl) ?>"><?= icon('sparkles') ?><?= e($t('back_to_3d')) ?></a>
  </div>

  <header class="lite-header">
    <a class="brand lite-brand" href="<?= e($homeUrl) ?>">
      <span class="brand__mark" aria-hidden="true"><?= e(mb_strtoupper(mb_substr($brand, 0, 1))) ?></span>
      <span class="brand__word"><?= e($brand) ?><i>.</i></span>
    </a>
    <nav class="lite-nav" aria-label="Primary">
      <?php foreach ($core as $section): ?>
        <a href="#<?= e($section['key']) ?>"><?= e(loc($section['nav'], $locale)) ?></a>
      <?php endforeach; ?>
      <?php if ($custom): ?><a href="#notes"><?= e($t('more_nav')) ?></a><?php endif; ?>
    </nav>
    <div class="lite-header__actions">
      <a class="lite-pill" href="<?= e($langHref) ?>"><?= icon('globe') ?><span><?= e($t('lang_label')) ?></span></a>
      <a class="lite-btn lite-btn--primary lite-btn--small" href="<?= e($currentUrl) ?>"><?= icon('sparkles') ?><span><?= e($t('back_to_3d')) ?></span></a>
    </div>
  </header>

  <main class="lite-main" id="top">
    <section class="lite-hero">
      <div class="lite-hero__copy">
        <p class="lite-eyebrow"><span class="eyebrow-dot"></span><?= e(loc($settings['hero']['eyebrow'], $locale)) ?></p>
        <h1><?= nl2br(e(loc($settings['hero']['title'], $locale))) ?></h1>
        <p class="lite-hero__lead"><?= e(loc($settings['hero']['subtitle'], $locale)) ?></p>
        <div class="lite-hero__actions">
          <?php if ($core): ?><a class="lite-btn lite-btn--primary" href="#<?= e($core[0]['key']) ?>"><?= e(loc($settings['hero']['primary_cta'], $locale)) ?><?= icon('arrow-right') ?></a><?php endif; ?>
          <a class="lite-btn lite-btn--ghost" href="#projects"><?= e(loc($settings['hero']['secondary_cta'], $locale)) ?><?= icon('folder') ?></a>
        </div>
        <ul class="lite-hero__chips" aria-label="<?= e($t('static_intro')) ?>">
          <li><?= icon('sparkles') ?>Web</li>
          <li><?= icon('folder') ?>Projects</li>
          <li><?= icon('map') ?>AI journey</li>
        </ul>
      </div>
      <div class="lite-hero__art">
        <img src="<?= e(asset('/assets/img/island-poster.svg')) ?>" alt="Illustration of a floating island with a little workshop, trees and a waterfall" width="1200" height="800" fetchpriority="high">
      </div>
    </section>

    <?php if ($contactStatus === 'success'): ?>
      <div class="lite-alert lite-alert--ok" role="status"><?= icon('check') ?><?= e($t('contact_success')) ?></div>
    <?php elseif ($contactStatus === 'error'): ?>
      <div class="lite-alert lite-alert--err" role="alert"><?= icon('alert') ?><?= e($contactReason === 'rate' ? $t('contact_rate') : $t('contact_error')) ?></div>
    <?php endif; ?>

    <?php if ($project): ?>
      <?php
      $p = $project;
      $cover = media_url((string) $p['cover']);
      $demo = (string) $p['demo_url'];
      $github = (string) $p['github_url'];
      ?>
      <article class="lite-project lite-reveal" id="project">
        <div class="lite-project__cover">
          <?php if ($cover !== ''): ?><img src="<?= e($cover) ?>" alt="<?= e(loc($p['title'], $locale)) ?>" width="800" height="600"><?php endif; ?>
        </div>
        <div class="lite-project__body">
          <div class="lite-project__meta">
            <span class="status-pill status-pill--<?= e($p['status']) ?>"><?= e($statusLabels[$p['status']] ?? $p['status']) ?></span>
            <span class="lite-chip"><?= e($folderLabels[$p['folder']] ?? $p['folder']) ?></span>
            <?php if ($p['year']): ?><span class="lite-chip"><?= e($p['year']) ?></span><?php endif; ?>
          </div>
          <h2><?= e(loc($p['title'], $locale)) ?></h2>
          <p class="lite-project__summary"><?= e(loc($p['summary'], $locale)) ?></p>
          <?php foreach (paragraphs(loc($p['description'], $locale)) as $para): ?>
            <p><?= e($para) ?></p>
          <?php endforeach; ?>
          <?php if ($p['tech']): ?>
            <div class="tag-row"><?php foreach ($p['tech'] as $tech): ?><span class="tag"><?= e($tech) ?></span><?php endforeach; ?></div>
          <?php endif; ?>
          <div class="lite-project__actions">
            <?php if ($demo !== '' && valid_http_url($demo)): ?><a class="lite-btn lite-btn--primary lite-btn--small" href="<?= e($demo) ?>"<?= $linkAttrs($demo) ?>><?= icon('external') ?><?= e($t('visit')) ?></a><?php endif; ?>
            <?php if ($github !== '' && valid_http_url($github)): ?><a class="lite-btn lite-btn--ghost lite-btn--small" href="<?= e($github) ?>"<?= $linkAttrs($github) ?>><?= icon('github') ?><?= e($t('view_code')) ?></a><?php endif; ?>
            <a class="lite-link" href="<?= e(public_url($locale, '#projects')) ?>"><?= icon('arrow-left') ?><?= e($t('back_to_projects')) ?></a>
          </div>
        </div>
      </article>
    <?php endif; ?>

    <?php foreach ($core as $section): ?>
      <?php if ($section['key'] === 'about'): ?>
        <?php $about = $section; ?>
        <section class="lite-section lite-about lite-reveal" id="about" aria-labelledby="about-title">
          <div class="lite-section__head">
            <p class="lite-eyebrow"><span class="eyebrow-dot"></span><?= e(loc($about['eyebrow'], $locale)) ?></p>
            <h2 id="about-title"><?= e(loc($about['title'], $locale)) ?></h2>
            <p class="lite-section__intro"><?= e(loc($about['intro'], $locale)) ?></p>
          </div>
          <div class="lite-about__grid">
            <div class="lite-card lite-about__story">
              <?php foreach (paragraphs(loc($about['body'], $locale)) as $para): ?><p><?= e($para) ?></p><?php endforeach; ?>
              <div class="lite-about__actions">
                <?php if ($settings['resume']): ?><a class="lite-btn lite-btn--primary lite-btn--small" href="<?= e(media_url((string) $settings['resume'])) ?>" target="_blank" rel="noopener"><?= icon('download') ?><?= e($t('resume')) ?></a><?php endif; ?>
                <a class="lite-link" href="#contact"><?= icon('send') ?><?= e($t('contact_direct')) ?></a>
              </div>
            </div>
            <?php if ($about['facts']): ?>
              <ul class="lite-facts">
                <?php foreach ($about['facts'] as $fact): ?>
                  <li><span><?= e(loc($fact['label'], $locale)) ?></span><strong><?= e(loc($fact['value'], $locale)) ?></strong></li>
                <?php endforeach; ?>
              </ul>
            <?php endif; ?>
          </div>
        </section>
      <?php elseif ($section['key'] === 'projects'): ?>
        <section class="lite-section lite-projects lite-reveal" id="projects" aria-labelledby="projects-title">
          <div class="lite-section__head">
            <p class="lite-eyebrow"><span class="eyebrow-dot"></span><?= e(loc($section['eyebrow'], $locale)) ?></p>
            <h2 id="projects-title"><?= e(loc($section['title'], $locale)) ?></h2>
            <p class="lite-section__intro"><?= e(loc($section['intro'], $locale)) ?></p>
          </div>
          <?php if ($projects): ?>
            <div class="lite-projects__grid">
              <?php foreach ($projects as $p): ?>
                <?php
                $cover = media_url((string) $p['cover']);
                $url = public_project_url($locale, (string) $p['slug']);
                ?>
                <article class="lite-project-card">
                  <a class="lite-project-card__cover" href="<?= e($url) ?>" aria-label="<?= e(loc($p['title'], $locale)) ?>">
                    <?php if ($cover !== ''): ?><img src="<?= e($cover) ?>" alt="" loading="lazy" decoding="async" width="800" height="600"><?php endif; ?>
                    <span class="status-pill status-pill--<?= e($p['status']) ?>"><?= e($statusLabels[$p['status']] ?? $p['status']) ?></span>
                  </a>
                  <div class="lite-project-card__body">
                    <div class="lite-project-card__meta"><span><?= e($folderLabels[$p['folder']] ?? $p['folder']) ?></span><?php if ($p['year']): ?><span><?= e($p['year']) ?></span><?php endif; ?></div>
                    <h3><a href="<?= e($url) ?>"><?= e(loc($p['title'], $locale)) ?></a></h3>
                    <p><?= e(loc($p['summary'], $locale)) ?></p>
                    <div class="tag-row"><?php foreach (array_slice($p['tech'], 0, 4) as $tech): ?><span class="tag"><?= e($tech) ?></span><?php endforeach; ?></div>
                    <a class="lite-link" href="<?= e($url) ?>"><?= e($t('open_in_os')) ?><?= icon('arrow-right') ?></a>
                  </div>
                </article>
              <?php endforeach; ?>
            </div>
          <?php else: ?>
            <p class="lite-empty"><?= e($t('no_projects')) ?></p>
          <?php endif; ?>
        </section>
      <?php elseif ($section['key'] === 'skills'): ?>
        <section class="lite-section lite-skills lite-reveal" id="skills" aria-labelledby="skills-title">
          <div class="lite-section__head">
            <p class="lite-eyebrow"><span class="eyebrow-dot"></span><?= e(loc($section['eyebrow'], $locale)) ?></p>
            <h2 id="skills-title"><?= e(loc($section['title'], $locale)) ?></h2>
            <p class="lite-section__intro"><?= e(loc($section['intro'], $locale)) ?></p>
          </div>
          <div class="lite-skills__grid">
            <?php foreach ($section['groups'] as $group): ?>
              <div class="lite-card lite-skill-group">
                <h3><?= icon('sparkles') ?><?= e(loc($group['name'], $locale)) ?></h3>
                <div class="tag-row"><?php foreach ($group['tags'] as $tag): ?><span class="tag"><?= e($tag) ?></span><?php endforeach; ?></div>
              </div>
            <?php endforeach; ?>
            <?php if ($section['learning']): ?>
              <div class="lite-card lite-learning-card">
                <h3><?= icon('telescope') ?><?= e($t('skills_learning')) ?></h3>
                <ul class="lite-learning">
                  <?php foreach ($section['learning'] as $item): ?>
                    <li><strong><?= e(loc($item['title'], $locale)) ?></strong><span><?= e(loc($item['note'], $locale)) ?></span></li>
                  <?php endforeach; ?>
                </ul>
              </div>
            <?php endif; ?>
          </div>
        </section>
      <?php elseif ($section['key'] === 'journey'): ?>
        <section class="lite-section lite-journey lite-reveal" id="journey" aria-labelledby="journey-title">
          <div class="lite-section__head">
            <p class="lite-eyebrow"><span class="eyebrow-dot"></span><?= e(loc($section['eyebrow'], $locale)) ?></p>
            <h2 id="journey-title"><?= e(loc($section['title'], $locale)) ?></h2>
            <p class="lite-section__intro"><?= e(loc($section['intro'], $locale)) ?></p>
          </div>
          <ol class="lite-timeline">
            <?php foreach ($section['items'] as $item): ?>
              <li class="lite-timeline__item">
                <span class="lite-timeline__dot"></span>
                <div class="lite-timeline__top">
                  <span class="lite-chip"><?= e(loc($item['period'], $locale)) ?></span>
                  <span class="lite-timeline__kind"><?= e($kindLabels[$item['kind']] ?? $item['kind']) ?></span>
                </div>
                <h3><?= e(loc($item['title'], $locale)) ?></h3>
                <p class="lite-timeline__place"><?= e(loc($item['place'], $locale)) ?></p>
                <p><?= e(loc($item['description'], $locale)) ?></p>
              </li>
            <?php endforeach; ?>
          </ol>
        </section>
      <?php elseif ($section['key'] === 'contact'): ?>
        <section class="lite-section lite-contact lite-reveal" id="contact" aria-labelledby="contact-title">
          <div class="lite-section__head">
            <p class="lite-eyebrow"><span class="eyebrow-dot"></span><?= e(loc($section['eyebrow'], $locale)) ?></p>
            <h2 id="contact-title"><?= e(loc($section['title'], $locale)) ?></h2>
            <p class="lite-section__intro"><?= e(loc($section['intro'], $locale)) ?></p>
          </div>
          <div class="lite-contact__grid">
            <div class="lite-card lite-contact__info">
              <?php if ($section['email']): ?>
                <span class="lite-contact__label"><?= e($t('contact_direct')) ?></span>
                <a class="lite-contact__email" href="mailto:<?= e($section['email']) ?>"><?= e($section['email']) ?><?= icon('arrow-up-right') ?></a>
              <?php endif; ?>
              <?php if ($section['socials']): ?>
                <span class="lite-contact__label"><?= e($t('contact_find')) ?></span>
                <div class="lite-socials">
                  <?php foreach ($section['socials'] as $social): ?>
                    <?php if ($social['url'] !== '' && valid_http_url($social['url'])): ?>
                      <a href="<?= e($social['url']) ?>" target="_blank" rel="noopener noreferrer"><?= icon($social['icon'] ?: 'link') ?><span><?= e($social['label'] ?: $social['url']) ?></span></a>
                    <?php endif; ?>
                  <?php endforeach; ?>
                </div>
              <?php endif; ?>
              <p class="lite-contact__note"><?= icon('clock') ?><?= e(loc($section['note'], $locale)) ?></p>
            </div>
            <div class="lite-card lite-contact__form-card" id="contact-form">
              <?php if ($section['form_enabled']): ?>
                <h3><?= e($t('static_contact_heading')) ?></h3>
                <form class="lite-form" action="<?= e(url('/api/contact.php')) ?>" method="post" data-contact-form>
                  <input type="hidden" name="_contact_token" value="<?= e($contactToken) ?>">
                  <input type="hidden" name="locale" value="<?= e($locale) ?>">
                  <input type="hidden" name="return" value="<?= e($currentUrl) ?>">
                  <div class="hp-field" aria-hidden="true"><label>Website<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
                  <div class="lite-form__row">
                    <label><?= e($t('contact_name')) ?><input type="text" name="name" required maxlength="120" autocomplete="name" placeholder="<?= e($t('contact_placeholder_name')) ?>"></label>
                    <label><?= e($t('contact_email')) ?><input type="email" name="email" required maxlength="190" autocomplete="email" placeholder="<?= e($t('contact_placeholder_email')) ?>"></label>
                  </div>
                  <label><?= e($t('contact_subject')) ?><input type="text" name="subject" maxlength="190" placeholder="<?= e($t('contact_placeholder_subject')) ?>"></label>
                  <label><?= e($t('contact_message')) ?><textarea name="message" rows="5" required maxlength="6000" placeholder="<?= e($t('contact_message')) ?>…"></textarea></label>
                  <div class="lite-form__foot">
                    <button class="lite-btn lite-btn--primary" type="submit"><?= icon('send') ?><span data-submit-label><?= e($t('contact_send')) ?></span></button>
                    <p class="form-status" data-form-status role="status" aria-live="polite"></p>
                  </div>
                </form>
              <?php else: ?>
                <p class="lite-empty"><?= e($t('contact_off')) ?></p>
              <?php endif; ?>
            </div>
          </div>
        </section>
      <?php endif; ?>
    <?php endforeach; ?>

    <?php if ($custom): ?>
      <section class="lite-section lite-notes lite-reveal" id="notes" aria-labelledby="notes-title">
        <div class="lite-section__head">
          <p class="lite-eyebrow"><span class="eyebrow-dot"></span><?= e($t('more_title')) ?></p>
          <h2 id="notes-title"><?= e($t('more_nav')) ?></h2>
        </div>
        <div class="lite-notes__list">
          <?php foreach ($custom as $cs): ?>
            <article class="lite-card lite-note lite-note--<?= e($cs['type']) ?>" id="note-<?= e($cs['id']) ?>">
              <p class="lite-eyebrow"><span class="eyebrow-dot"></span><?= e(loc($cs['eyebrow'], $locale)) ?></p>
              <h3><?= e(loc($cs['title'], $locale)) ?></h3>
              <?php if (loc($cs['intro'], $locale) !== ''): ?><p class="lite-note__intro"><?= e(loc($cs['intro'], $locale)) ?></p><?php endif; ?>
              <?php foreach (paragraphs(loc($cs['body'], $locale)) as $para): ?><p><?= e($para) ?></p><?php endforeach; ?>
              <?php if ($cs['type'] === 'links'): ?>
                <div class="lite-note__links">
                  <?php foreach ($cs['items'] as $item): ?>
                    <?php $url = (string) $item['url']; ?>
                    <?php if ($url !== '' && valid_http_url($url)): ?>
                      <a href="<?= e($url) ?>"<?= $linkAttrs($url) ?>><span><strong><?= e(loc($item['title'], $locale)) ?></strong><?php if (loc($item['subtitle'], $locale) !== ''): ?><small><?= e(loc($item['subtitle'], $locale)) ?></small><?php endif; ?></span><?= icon('arrow-up-right') ?></a>
                    <?php endif; ?>
                  <?php endforeach; ?>
                </div>
              <?php elseif ($cs['items']): ?>
                <div class="lite-note__items lite-note__items--<?= e($cs['type']) ?>">
                  <?php foreach ($cs['items'] as $item): ?>
                    <div class="lite-note__item">
                      <?php if ($cs['type'] === 'timeline' && loc($item['subtitle'], $locale) !== ''): ?><span class="lite-chip"><?= e(loc($item['subtitle'], $locale)) ?></span><?php endif; ?>
                      <strong><?= e(loc($item['title'], $locale)) ?></strong>
                      <?php if ($cs['type'] !== 'timeline' && loc($item['subtitle'], $locale) !== ''): ?><span class="lite-note__sub"><?= e(loc($item['subtitle'], $locale)) ?></span><?php endif; ?>
                      <?php if (loc($item['body'], $locale) !== ''): ?><p><?= e(loc($item['body'], $locale)) ?></p><?php endif; ?>
                      <?php if ((string) $item['url'] !== '' && valid_http_url((string) $item['url'])): ?><a class="lite-link" href="<?= e($item['url']) ?>"<?= $linkAttrs((string) $item['url']) ?>><?= e($t('open')) ?><?= icon('arrow-up-right') ?></a><?php endif; ?>
                    </div>
                  <?php endforeach; ?>
                </div>
              <?php endif; ?>
            </article>
          <?php endforeach; ?>
        </div>
      </section>
    <?php endif; ?>
  </main>

  <footer class="lite-footer">
    <a class="brand lite-brand" href="<?= e($homeUrl) ?>">
      <span class="brand__mark" aria-hidden="true"><?= e(mb_strtoupper(mb_substr($brand, 0, 1))) ?></span>
      <span class="brand__word"><?= e($brand) ?><i>.</i></span>
    </a>
    <p><?= e($t('footer_built')) ?></p>
    <div class="lite-footer__links">
      <a href="<?= e($currentUrl) ?>"><?= icon('sparkles') ?><?= e($t('back_to_3d')) ?></a>
      <a href="<?= e($langHref) ?>"><?= icon('globe') ?><?= e($t('lang_label')) ?></a>
      <a href="<?= e(url('/admin/')) ?>">Admin</a>
    </div>
  </footer>
</div>

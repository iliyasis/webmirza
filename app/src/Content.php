<?php
declare(strict_types=1);

namespace App;

/**
 * The shape of the site's content: normalisation, defaults and validation.
 * Content is stored as a versioned JSON document, never executed as PHP.
 */
final class Content
{
    public const FOLDERS = ['web', 'ai', 'experiments'];
    public const STATUSES = ['live', 'wip', 'archived'];
    public const CUSTOM_TYPES = ['cards', 'text', 'timeline', 'links'];
    public const JOURNEY_KINDS = ['education', 'work', 'learning', 'milestone'];
    public const LOCALES = ['en', 'fa'];

    /** @return array<string,mixed> */
    public static function defaults(): array
    {
        /** @var array<string,mixed> $data */
        $data = require APP_PATH . '/default-content.php';
        return $data;
    }

    /** @return array{en:string,fa:string} */
    public static function bilingual(mixed $value): array
    {
        if (is_string($value)) {
            return ['en' => $value, 'fa' => ''];
        }
        if (!is_array($value)) {
            return ['en' => '', 'fa' => ''];
        }
        return [
            'en' => is_string($value['en'] ?? null) ? $value['en'] : '',
            'fa' => is_string($value['fa'] ?? null) ? $value['fa'] : '',
        ];
    }

    public static function bool(mixed $value): bool
    {
        return $value === true || $value === 1 || $value === '1' || $value === 'on' || $value === 'true';
    }

    /** @return array<int,string> */
    public static function tags(mixed $value): array
    {
        if (is_string($value)) {
            $value = explode(',', $value);
        }
        if (!is_array($value)) {
            return [];
        }
        $out = [];
        foreach ($value as $tag) {
            if (!is_string($tag)) {
                continue;
            }
            $tag = trim($tag);
            if ($tag !== '') {
                $out[] = $tag;
            }
        }
        return array_values(array_unique($out));
    }

    /**
     * Fill in structural defaults and coerce types. Safe to call on any array.
     *
     * @param array<string,mixed> $data
     * @return array<string,mixed>
     */
    public static function normalize(array $data): array
    {
        $defaults = self::defaults();
        $out = [];

        // ---- Settings -----------------------------------------------------
        $inSettings = is_array($data['settings'] ?? null) ? $data['settings'] : [];
        $defSettings = $defaults['settings'];
        $inHero = is_array($inSettings['hero'] ?? null) ? $inSettings['hero'] : [];
        $inAppearance = is_array($inSettings['appearance'] ?? null) ? $inSettings['appearance'] : [];
        $inSeo = is_array($inSettings['seo'] ?? null) ? $inSettings['seo'] : [];

        $out['settings'] = [
            'brand' => trim((string) ($inSettings['brand'] ?? $defSettings['brand'])) ?: $defSettings['brand'],
            'default_locale' => in_array($inSettings['default_locale'] ?? '', self::LOCALES, true) ? $inSettings['default_locale'] : 'en',
            'hero' => [
                'eyebrow' => self::bilingual($inHero['eyebrow'] ?? $defSettings['hero']['eyebrow']),
                'title' => self::bilingual($inHero['title'] ?? $defSettings['hero']['title']),
                'subtitle' => self::bilingual($inHero['subtitle'] ?? $defSettings['hero']['subtitle']),
                'primary_cta' => self::bilingual($inHero['primary_cta'] ?? $defSettings['hero']['primary_cta']),
                'secondary_cta' => self::bilingual($inHero['secondary_cta'] ?? $defSettings['hero']['secondary_cta']),
            ],
            'appearance' => [
                'time_mode' => in_array($inAppearance['time_mode'] ?? '', ['auto', 'day', 'night'], true) ? $inAppearance['time_mode'] : 'auto',
                'hoodie_color' => self::hexColor($inAppearance['hoodie_color'] ?? '', (string) $defSettings['appearance']['hoodie_color']),
                'show_cat' => array_key_exists('show_cat', $inAppearance) ? self::bool($inAppearance['show_cat']) : true,
                'show_fireflies' => array_key_exists('show_fireflies', $inAppearance) ? self::bool($inAppearance['show_fireflies']) : true,
                'show_clouds' => array_key_exists('show_clouds', $inAppearance) ? self::bool($inAppearance['show_clouds']) : true,
            ],
            'seo' => [
                'title' => self::bilingual($inSeo['title'] ?? $defSettings['seo']['title']),
                'description' => self::bilingual($inSeo['description'] ?? $defSettings['seo']['description']),
                'og_image' => trim((string) ($inSeo['og_image'] ?? '')),
            ],
            'resume' => trim((string) ($inSettings['resume'] ?? '')),
        ];

        // ---- Core sections ------------------------------------------------
        $inSections = is_array($data['sections'] ?? null) ? $data['sections'] : [];
        $out['sections'] = [];
        foreach ($defaults['sections'] as $key => $def) {
            $in = is_array($inSections[$key] ?? null) ? array_merge($def, $inSections[$key]) : $def;
            $out['sections'][$key] = self::normalizeSection($key, $in, $def);
        }

        // ---- Custom sections ----------------------------------------------
        $hasCustom = array_key_exists('custom_sections', $data);
        $inCustom = $hasCustom && is_array($data['custom_sections']) ? $data['custom_sections'] : ($hasCustom ? [] : $defaults['custom_sections']);
        $out['custom_sections'] = [];
        foreach ($inCustom as $section) {
            if (is_array($section)) {
                $out['custom_sections'][] = self::normalizeCustomSection($section);
            }
        }

        // ---- Projects -----------------------------------------------------
        $hasProjects = array_key_exists('projects', $data);
        $inProjects = $hasProjects && is_array($data['projects']) ? $data['projects'] : ($hasProjects ? [] : $defaults['projects']);
        $out['projects'] = [];
        foreach ($inProjects as $project) {
            if (is_array($project)) {
                $out['projects'][] = self::normalizeProject($project);
            }
        }

        $out['version'] = 1;
        return $out;
    }

    /**
     * @param array<string,mixed> $in
     * @param array<string,mixed> $def
     * @return array<string,mixed>
     */
    private static function normalizeSection(string $key, array $in, array $def): array
    {
        $base = [
            'key' => $key,
            'type' => 'core',
            'enabled' => self::bool($in['enabled'] ?? true),
            'order' => (int) ($in['order'] ?? $def['order'] ?? 0),
            'title' => self::bilingual($in['title'] ?? $def['title']),
            'nav' => self::bilingual($in['nav'] ?? $def['nav']),
            'eyebrow' => self::bilingual($in['eyebrow'] ?? $def['eyebrow']),
            'intro' => self::bilingual($in['intro'] ?? $def['intro']),
        ];

        if ($key === 'about') {
            $base['body'] = self::bilingual($in['body'] ?? $def['body']);
            $base['facts'] = [];
            foreach ((array) ($in['facts'] ?? []) as $row) {
                if (!is_array($row)) {
                    continue;
                }
                $base['facts'][] = [
                    'label' => self::bilingual($row['label'] ?? ''),
                    'value' => self::bilingual($row['value'] ?? ''),
                ];
            }
        } elseif ($key === 'projects') {
            $base['os_title'] = self::bilingual($in['os_title'] ?? $def['os_title']);
        } elseif ($key === 'skills') {
            $base['groups'] = [];
            foreach ((array) ($in['groups'] ?? []) as $row) {
                if (!is_array($row)) {
                    continue;
                }
                $base['groups'][] = [
                    'name' => self::bilingual($row['name'] ?? ''),
                    'tags' => self::tags($row['tags'] ?? []),
                ];
            }
            $base['learning'] = [];
            foreach ((array) ($in['learning'] ?? []) as $row) {
                if (!is_array($row)) {
                    continue;
                }
                $base['learning'][] = [
                    'title' => self::bilingual($row['title'] ?? ''),
                    'note' => self::bilingual($row['note'] ?? ''),
                ];
            }
        } elseif ($key === 'journey') {
            $base['items'] = [];
            foreach ((array) ($in['items'] ?? []) as $row) {
                if (!is_array($row)) {
                    continue;
                }
                $kind = (string) ($row['kind'] ?? 'milestone');
                $base['items'][] = [
                    'period' => self::bilingual($row['period'] ?? ''),
                    'kind' => in_array($kind, self::JOURNEY_KINDS, true) ? $kind : 'milestone',
                    'title' => self::bilingual($row['title'] ?? ''),
                    'place' => self::bilingual($row['place'] ?? ''),
                    'description' => self::bilingual($row['description'] ?? ''),
                ];
            }
        } elseif ($key === 'contact') {
            $base['email'] = trim((string) ($in['email'] ?? ''));
            $base['form_enabled'] = array_key_exists('form_enabled', $in) ? self::bool($in['form_enabled']) : true;
            $base['note'] = self::bilingual($in['note'] ?? '');
            $base['socials'] = [];
            foreach ((array) ($in['socials'] ?? []) as $row) {
                if (!is_array($row)) {
                    continue;
                }
                $base['socials'][] = [
                    'label' => trim((string) ($row['label'] ?? '')),
                    'url' => trim((string) ($row['url'] ?? '')),
                    'icon' => preg_replace('/[^a-z0-9_-]/', '', strtolower((string) ($row['icon'] ?? 'link'))) ?: 'link',
                ];
            }
        }

        return $base;
    }

    /**
     * @param array<string,mixed> $in
     * @return array<string,mixed>
     */
    private static function normalizeCustomSection(array $in): array
    {
        $type = (string) ($in['type'] ?? 'cards');
        $id = preg_replace('/[^a-z0-9_-]/', '', strtolower((string) ($in['id'] ?? ''))) ?: random_id('custom-');
        $out = [
            'id' => $id,
            'type' => in_array($type, self::CUSTOM_TYPES, true) ? $type : 'cards',
            'enabled' => self::bool($in['enabled'] ?? true),
            'order' => (int) ($in['order'] ?? 0),
            'title' => self::bilingual($in['title'] ?? ''),
            'nav' => self::bilingual($in['nav'] ?? ''),
            'eyebrow' => self::bilingual($in['eyebrow'] ?? ''),
            'intro' => self::bilingual($in['intro'] ?? ''),
            'body' => self::bilingual($in['body'] ?? ''),
            'items' => [],
        ];
        foreach ((array) ($in['items'] ?? []) as $row) {
            if (!is_array($row)) {
                continue;
            }
            $out['items'][] = [
                'title' => self::bilingual($row['title'] ?? ''),
                'subtitle' => self::bilingual($row['subtitle'] ?? ''),
                'body' => self::bilingual($row['body'] ?? ''),
                'url' => trim((string) ($row['url'] ?? '')),
            ];
        }
        return $out;
    }

    /**
     * @param array<string,mixed> $in
     * @return array<string,mixed>
     */
    private static function normalizeProject(array $in): array
    {
        $folder = (string) ($in['folder'] ?? 'web');
        $status = (string) ($in['status'] ?? 'live');
        return [
            'id' => preg_replace('/[^a-z0-9_-]/', '', strtolower((string) ($in['id'] ?? ''))) ?: random_id('prj-'),
            'slug' => trim((string) ($in['slug'] ?? '')),
            'title' => self::bilingual($in['title'] ?? ''),
            'summary' => self::bilingual($in['summary'] ?? ''),
            'description' => self::bilingual($in['description'] ?? ''),
            'folder' => in_array($folder, self::FOLDERS, true) ? $folder : 'web',
            'status' => in_array($status, self::STATUSES, true) ? $status : 'live',
            'year' => trim((string) ($in['year'] ?? '')),
            'tech' => self::tags($in['tech'] ?? []),
            'cover' => trim((string) ($in['cover'] ?? '')),
            'demo_url' => trim((string) ($in['demo_url'] ?? '')),
            'github_url' => trim((string) ($in['github_url'] ?? '')),
            'featured' => self::bool($in['featured'] ?? false),
            'visible' => self::bool($in['visible'] ?? true),
            'sort' => (int) ($in['sort'] ?? 0),
        ];
    }

    public static function hexColor(mixed $value, string $fallback): string
    {
        return is_string($value) && preg_match('/^#[0-9a-fA-F]{6}$/', $value) ? strtolower($value) : $fallback;
    }

    /**
     * Validate a normalised content document.
     *
     * @param array<string,mixed> $data
     * @return array<int,string> Human readable Persian errors for the admin.
     */
    public static function validate(array $data): array
    {
        $errors = [];
        $settings = $data['settings'] ?? [];

        if (trim((string) ($settings['brand'] ?? '')) === '') {
            $errors[] = 'نام برند نمی‌تواند خالی باشد.';
        }
        if (trim((string) ($settings['hero']['title']['en'] ?? '')) === '') {
            $errors[] = 'عنوان اصلی صفحه (انگلیسی) را وارد کن.';
        }
        if (trim((string) ($settings['seo']['title']['en'] ?? '')) === '') {
            $errors[] = 'عنوان سئو (انگلیسی) را وارد کن.';
        }
        if (!in_array($settings['default_locale'] ?? 'en', self::LOCALES, true)) {
            $errors[] = 'زبان پیش‌فرض نامعتبر است.';
        }
        if (!in_array($settings['appearance']['time_mode'] ?? 'auto', ['auto', 'day', 'night'], true)) {
            $errors[] = 'حالت زمان نامعتبر است.';
        }

        foreach (($data['sections'] ?? []) as $key => $section) {
            if (trim((string) ($section['title']['en'] ?? '')) === '') {
                $errors[] = "بخش «{$key}»: عنوان انگلیسی خالی است.";
            }
            if (trim((string) ($section['nav']['en'] ?? '')) === '') {
                $errors[] = "بخش «{$key}»: برچسب منوی انگلیسی خالی است.";
            }
            if ($key === 'contact') {
                $email = (string) ($section['email'] ?? '');
                if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
                    $errors[] = 'ایمیل بخش ارتباط معتبر نیست.';
                }
                foreach (($section['socials'] ?? []) as $i => $social) {
                    if (!valid_http_url((string) ($social['url'] ?? ''))) {
                        $errors[] = 'لینک شبکه اجتماعی شماره ' . ($i + 1) . ' معتبر نیست.';
                    }
                }
            }
        }

        $customIds = [];
        foreach (($data['custom_sections'] ?? []) as $section) {
            $id = (string) ($section['id'] ?? '');
            if (isset($customIds[$id])) {
                $errors[] = 'شناسه بخش سفارشی تکراری است: ' . $id;
            }
            $customIds[$id] = true;
            if (!in_array($section['type'] ?? '', self::CUSTOM_TYPES, true)) {
                $errors[] = 'نوع بخش سفارشی نامعتبر است.';
            }
            if (trim((string) ($section['title']['en'] ?? '')) === '') {
                $errors[] = 'بخش سفارشی «' . $id . '»: عنوان انگلیسی خالی است.';
            }
            foreach (($section['items'] ?? []) as $i => $item) {
                if (!valid_http_url((string) ($item['url'] ?? ''))) {
                    $errors[] = 'بخش سفارشی «' . $id . '» — لینک آیتم ' . ($i + 1) . ' معتبر نیست.';
                }
            }
        }

        $slugs = [];
        $ids = [];
        foreach (($data['projects'] ?? []) as $i => $project) {
            $label = trim((string) ($project['title']['en'] ?? '')) ?: ('پروژه ' . ($i + 1));
            $slug = (string) ($project['slug'] ?? '');
            if ($slug === '' || !preg_match('/^[a-z0-9]+(?:-[a-z0-9]+)*$/', $slug)) {
                $errors[] = "پروژه «{$label}»: نامک (slug) باید فقط حروف کوچک انگلیسی، عدد و خط تیره باشد.";
            }
            if (isset($slugs[$slug])) {
                $errors[] = "نامک پروژه تکراری است: {$slug}";
            }
            $slugs[$slug] = true;
            $id = (string) ($project['id'] ?? '');
            if (isset($ids[$id])) {
                $errors[] = "شناسه پروژه تکراری است: {$id}";
            }
            $ids[$id] = true;
            if (trim((string) ($project['title']['en'] ?? '')) === '') {
                $errors[] = "پروژه شماره " . ($i + 1) . ": عنوان انگلیسی خالی است.";
            }
            if (!in_array($project['folder'] ?? '', self::FOLDERS, true)) {
                $errors[] = "پروژه «{$label}»: پوشه نامعتبر است.";
            }
            if (!in_array($project['status'] ?? '', self::STATUSES, true)) {
                $errors[] = "پروژه «{$label}»: وضعیت نامعتبر است.";
            }
            if (!valid_http_url((string) ($project['demo_url'] ?? ''))) {
                $errors[] = "پروژه «{$label}»: لینک نسخه آنلاین معتبر نیست.";
            }
            if (!valid_http_url((string) ($project['github_url'] ?? ''))) {
                $errors[] = "پروژه «{$label}»: لینک گیت‌هاب معتبر نیست.";
            }
            $cover = (string) ($project['cover'] ?? '');
            if ($cover !== '' && !valid_http_url($cover)) {
                $errors[] = "پروژه «{$label}»: مسیر تصویر کاور معتبر نیست.";
            }
        }

        return $errors;
    }

    /**
     * @param array<string,mixed> $data
     * @return array<int,array<string,mixed>>
     */
    public static function visibleProjects(array $data): array
    {
        $projects = array_values(array_filter(
            $data['projects'] ?? [],
            static fn (array $p): bool => (bool) ($p['visible'] ?? true)
        ));
        usort($projects, static fn (array $a, array $b): int => ($a['sort'] <=> $b['sort']) ?: strcmp((string) $b['year'], (string) $a['year']));
        return $projects;
    }

    /**
     * @param array<string,mixed> $data
     * @return array<string,mixed>|null
     */
    public static function findVisibleProject(array $data, string $slug): ?array
    {
        foreach (self::visibleProjects($data) as $project) {
            if ($project['slug'] === $slug) {
                return $project;
            }
        }
        return null;
    }

    /**
     * @param array<string,mixed> $data
     * @return array<int,array<string,mixed>>
     */
    public static function orderedCoreSections(array $data): array
    {
        $sections = array_values($data['sections'] ?? []);
        usort($sections, static fn (array $a, array $b): int => (int) $a['order'] <=> (int) $b['order']);
        return $sections;
    }

    /**
     * @param array<string,mixed> $data
     * @return array<int,array<string,mixed>>
     */
    public static function orderedCustomSections(array $data, bool $onlyEnabled = true): array
    {
        $sections = array_values(array_filter(
            $data['custom_sections'] ?? [],
            static fn (array $s): bool => !$onlyEnabled || (bool) ($s['enabled'] ?? true)
        ));
        usort($sections, static fn (array $a, array $b): int => (int) $a['order'] <=> (int) $b['order']);
        return $sections;
    }

    public static function sectionEnabled(array $data, string $key): bool
    {
        return (bool) ($data['sections'][$key]['enabled'] ?? false);
    }

    /**
     * Build the payload exposed to JavaScript.
     *
     * @param array<string,mixed> $data
     * @param array<string,mixed> $ui
     * @return array<string,mixed>
     */
    public static function frontendPayload(array $data, string $locale, array $ui, string $contactToken, string $initialProject = '', string $mode = '3d'): array
    {
        $sections = self::orderedCoreSections($data);
        $custom = self::orderedCustomSections($data, true);
        $projects = self::visibleProjects($data);
        $settings = $data['settings'];

        return [
            'locale' => $locale,
            'brand' => $settings['brand'],
            'hero' => $settings['hero'],
            'appearance' => $settings['appearance'],
            'resume' => $settings['resume'] ? media_url($settings['resume']) : '',
            'sections' => $sections,
            'customSections' => $custom,
            'projects' => $projects,
            'ui' => $ui,
            'contactToken' => $contactToken,
            'initialProject' => $initialProject,
            'mode' => $mode,
            'urls' => [
                'home' => public_url($locale),
                'projects' => public_url($locale, 'projects'),
                'contact' => url('/api/contact.php'),
                'resume' => $settings['resume'] ? media_url($settings['resume']) : '',
            ],
        ];
    }
}

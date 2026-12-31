<?php
/**
 * Tiny form helpers shared by the admin views. All output is escaped here.
 */

use App\Content;

if (!function_exists('adm_attrs')) {
    /**
     * @param array<string,string|int|bool> $attrs
     */
    function adm_attrs(array $attrs): string
    {
        $out = '';
        foreach ($attrs as $k => $v) {
            if ($v === true) {
                $out .= ' ' . $k;
            } elseif ($v !== false && $v !== null && $v !== '') {
                $out .= ' ' . $k . '="' . e((string) $v) . '"';
            }
        }
        return $out;
    }

    /**
     * Bilingual EN/FA field (input or textarea).
     *
     * @param array{rows?:int,required?:bool,placeholder?:string,attrs?:array<string,string>,wide?:bool} $opts
     */
    function adm_bi(string $name, mixed $field, string $label, array $opts = []): string
    {
        $v = Content::bilingual($field);
        $required = !empty($opts['required']);
        $placeholder = (string) ($opts['placeholder'] ?? '');
        $extra = (array) ($opts['attrs'] ?? []);
        $rows = isset($opts['rows']) ? (int) $opts['rows'] : 0;
        $html = '<div class="afield afield--bi' . ($rows ? ' afield--tall' : '') . '">';
        $html .= '<div class="afield__label">' . e($label) . ($required ? ' <b class="req" title="الزامی">*</b>' : '') . '</div>';
        $html .= '<div class="bi">';
        foreach (['en' => 'EN', 'fa' => 'FA'] as $loc => $tag) {
            $attrs = array_merge([
                'type' => $rows ? null : 'text',
                'name' => $name . '[' . $loc . ']',
                'class' => 'ainput' . ($loc === 'fa' ? ' ainput--fa' : ''),
                'value' => $rows ? null : $v[$loc],
                'placeholder' => $loc === 'en' ? $placeholder : '',
                'dir' => $loc === 'fa' ? 'rtl' : null,
                'lang' => $loc,
                'required' => $required && $loc === 'en',
                'rows' => $rows ?: null,
                'spellcheck' => 'true',
            ], $extra);
            $attrs = array_filter($attrs, static fn ($x) => $x !== null);
            if ($rows) {
                unset($attrs['type'], $attrs['value']);
            }
            $html .= '<label class="bi__col' . ($loc === 'fa' ? ' bi__col--fa' : '') . '"><span class="bi__tag">' . $tag . '</span>';
            if ($rows) {
                $html .= '<textarea' . adm_attrs($attrs) . '>' . e($v[$loc]) . '</textarea>';
            } else {
                $html .= '<input' . adm_attrs($attrs) . '>';
            }
            $html .= '</label>';
        }
        $html .= '</div>';
        if (!empty($opts['hint'])) {
            $html .= '<p class="afield__hint">' . e((string) $opts['hint']) . '</p>';
        }
        return $html . '</div>';
    }

    /**
     * Single-language field (input, textarea or select when $options is given).
     *
     * @param array<string,mixed> $opts
     * @param array<string,string>|null $options
     */
    function adm_field(string $name, mixed $value, string $label, array $opts = [], ?array $options = null): string
    {
        $rows = isset($opts['rows']) ? (int) $opts['rows'] : 0;
        $type = (string) ($opts['type'] ?? 'text');
        $html = '<div class="afield">';
        $html .= '<label class="afield__label" for="f-' . e($name) . '">' . e($label) . (!empty($opts['required']) ? ' <b class="req">*</b>' : '') . '</label>';
        $common = [
            'id' => 'f-' . $name,
            'name' => $name,
            'class' => 'ainput' . (!empty($opts['class']) ? ' ' . $opts['class'] : ''),
            'required' => !empty($opts['required']),
            'placeholder' => (string) ($opts['placeholder'] ?? ''),
            'dir' => (string) ($opts['dir'] ?? ''),
            'autocomplete' => (string) ($opts['autocomplete'] ?? 'off'),
            'spellcheck' => (string) ($opts['spellcheck'] ?? 'true'),
        ];
        if (isset($opts['attrs']) && is_array($opts['attrs'])) {
            $common = array_merge($common, $opts['attrs']);
        }
        $common = array_filter($common, static fn ($x) => $x !== null && $x !== '');
        if ($options !== null) {
            unset($common['type'], $common['placeholder']);
            $html .= '<select' . adm_attrs($common) . '>';
            foreach ($options as $val => $text) {
                $html .= '<option value="' . e($val) . '"' . ((string) $val === (string) $value ? ' selected' : '') . '>' . e($text) . '</option>';
            }
            $html .= '</select>';
        } elseif ($rows) {
            $common['rows'] = $rows;
            $html .= '<textarea' . adm_attrs($common) . '>' . e((string) $value) . '</textarea>';
        } else {
            $common['type'] = $type;
            $common['value'] = (string) $value;
            $html .= '<input' . adm_attrs($common) . '>';
        }
        if (!empty($opts['hint'])) {
            $html .= '<p class="afield__hint">' . e((string) $opts['hint']) . '</p>';
        }
        return $html . '</div>';
    }

    function adm_check(string $name, bool $checked, string $label, string $hint = ''): string
    {
        $html = '<label class="acheck"><input type="checkbox" name="' . e($name) . '" value="1"' . ($checked ? ' checked' : '') . '><span class="acheck__box" aria-hidden="true"></span><span class="acheck__text"><strong>' . e($label) . '</strong>';
        if ($hint !== '') {
            $html .= '<small>' . e($hint) . '</small>';
        }
        return $html . '</span></label>';
    }

    function adm_rep_tools(string $label = 'آیتم'): string
    {
        return '<div class="rep__tools">'
            . '<button type="button" class="iconbtn" data-rep-up title="انتقال به بالا" aria-label="انتقال ' . e($label) . ' به بالا">' . icon('chevron-up') . '</button>'
            . '<button type="button" class="iconbtn" data-rep-down title="انتقال به پایین" aria-label="انتقال ' . e($label) . ' به پایین">' . icon('chevron-down') . '</button>'
            . '<button type="button" class="iconbtn iconbtn--danger" data-rep-remove title="حذف" aria-label="حذف ' . e($label) . '">' . icon('trash') . '</button>'
            . '</div>';
    }

    function adm_rep_add(string $label): string
    {
        return '<button type="button" class="abtn abtn--ghost abtn--small" data-rep-add>' . icon('plus') . '<span>' . e($label) . '</span></button>';
    }

    /**
     * Render an option list of icon names for socials.
     *
     * @return array<string,string>
     */
    function adm_icon_options(): array
    {
        return [
            'link' => 'لینک (عمومی)',
            'github' => 'GitHub',
            'linkedin' => 'LinkedIn',
            'mail' => 'ایمیل',
            'send' => 'تلگرام / ارسال',
            'globe' => 'وب‌سایت / وبلاگ',
            'sparkles' => 'سایر (درخشش)',
            'book' => 'کتاب / مطالعه',
            'radio' => 'پادکست / رادیو',
            'telescope' => 'تلسکوپ / یادداشت',
        ];
    }
}

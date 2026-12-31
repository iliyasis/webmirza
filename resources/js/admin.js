/* ==========================================================================
   WebMirza Admin — vanilla JS interactions
   No dependencies. Deferred single file. Persian UI copy.
   ========================================================================== */
(function () {
  'use strict';

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* ---------------------------------------------------------------- toasts */

  var toastWrap = null;

  function toast(message, tone) {
    tone = tone || 'ok';
    if (!toastWrap) {
      toastWrap = document.createElement('div');
      toastWrap.className = 'atoasts';
      toastWrap.setAttribute('role', 'status');
      toastWrap.setAttribute('aria-live', 'polite');
      document.body.appendChild(toastWrap);
    }
    var el = document.createElement('div');
    el.className = 'atoast atoast--' + tone;
    el.textContent = message;
    toastWrap.appendChild(el);
    window.setTimeout(function () {
      el.classList.add('is-out');
      window.setTimeout(function () { el.remove(); }, 280);
    }, 2400);
  }

  function formatBytes(bytes) {
    bytes = Number(bytes) || 0;
    if (bytes >= 1048576) return (bytes / 1048576).toFixed(bytes % 1048576 === 0 ? 0 : 1) + ' MB';
    if (bytes >= 1024) return Math.round(bytes / 1024) + ' KB';
    return bytes + ' B';
  }

  /* --------------------------------------------------------------- sidebar */

  function initSidebar() {
    var body = document.body;

    $$('[data-side-toggle]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        body.classList.toggle('side-open');
      });
    });

    var nav = $('.admin-nav');
    if (nav) {
      nav.addEventListener('click', function (e) {
        if (e.target.closest('a')) body.classList.remove('side-open');
      });
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && body.classList.contains('side-open')) {
        body.classList.remove('side-open');
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 880) body.classList.remove('side-open');
    });
  }

  /* -------------------------------------------------------- flashes / misc */

  function initFlashes() {
    document.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-dismiss]');
      if (!btn) return;
      var flash = btn.closest('.aflash');
      if (flash) flash.remove();
      var wrap = $('.admin-flashes');
      if (wrap && wrap.children.length === 0) wrap.remove();
    });
  }

  /* --------------------------------------------------------- copy to board */

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
    ta.remove();
    return ok;
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }).catch(function () { return fallbackCopy(text); });
    }
    return Promise.resolve(fallbackCopy(text));
  }

  function initCopy() {
    document.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-copy]');
      if (!btn) return;
      var text = btn.getAttribute('data-copy') || '';
      if (!text) return;
      copyText(text).then(function (ok) {
        if (ok) {
          toast('در کلیپ‌بورد کپی شد: ' + text, 'ok');
          btn.classList.add('is-copied');
          window.setTimeout(function () { btn.classList.remove('is-copied'); }, 1300);
        } else {
          toast('کپی خودکار ممکن نشد؛ مسیر را دستی انتخاب و کپی کن.', 'error');
        }
      });
    });
  }

  /* ------------------------------------------------- confirm + dirty guard */

  var dirtyGuard = {
    initial: new WeakMap(),
    serialize: function (form) {
      var pairs = [];
      var els = Array.prototype.slice.call(form.elements || []);
      els.forEach(function (el) {
        if (!el.name || el.disabled) return;
        var tag = (el.tagName || '').toUpperCase();
        if (tag === 'BUTTON' || tag === 'FIELDSET' || tag === 'OUTPUT' || tag === 'OBJECT') return;
        var type = (el.type || '').toLowerCase();
        if (type === 'submit' || type === 'button' || type === 'reset' || type === 'image' || type === 'file') return;
        if (type === 'checkbox' || type === 'radio') {
          if (el.checked) pairs.push(el.name + '=' + el.value);
          return;
        }
        if (tag === 'SELECT' && el.multiple) {
          Array.prototype.forEach.call(el.selectedOptions || [], function (opt) {
            pairs.push(el.name + '=' + opt.value);
          });
          return;
        }
        pairs.push(el.name + '=' + el.value);
      });
      return pairs.join('\n');
    },
    isDirty: function (form) {
      if (!this.initial.has(form)) return false;
      return this.serialize(form) !== this.initial.get(form);
    },
    snapshot: function (form) {
      this.initial.set(form, this.serialize(form));
    }
  };

  function initGuardAndConfirm() {
    var guarded = $$('form[data-dirty-guard]');
    guarded.forEach(function (form) {
      dirtyGuard.snapshot(form);
      // Keep snapshots fresh after browser restores a bfcache page.
      form.addEventListener('reset', function () {
        window.setTimeout(function () { dirtyGuard.snapshot(form); delete form.dataset.submitting; }, 0);
      });
    });

    // A single submit listener decides confirmation and clean-state together,
    // so a cancelled confirm never silently drops the unsaved-changes guard.
    document.addEventListener('submit', function (e) {
      var form = e.target;
      if (!form || form.tagName !== 'FORM') return;

      var msg = form.getAttribute('data-confirm');
      if (msg && !window.confirm(msg)) {
        e.preventDefault();
        return;
      }

      if (form.hasAttribute('data-dirty-guard')) {
        form.dataset.submitting = '1';
        form.dataset.dirty = '0';
      }
    });

    // data-confirm on anchors or non-guarded buttons
    document.addEventListener('click', function (e) {
      var el = e.target.closest('a[data-confirm], button[data-confirm]');
      if (!el) return;
      var form = el.closest('form');
      if (form && form.hasAttribute('data-confirm')) return; // handled on submit
      if (el.tagName === 'BUTTON' && el.type === 'submit' && form) {
        if (form.hasAttribute('data-dirty-guard') && !window.confirm(el.getAttribute('data-confirm'))) {
          e.preventDefault();
        }
        return;
      }
      if (!window.confirm(el.getAttribute('data-confirm'))) {
        e.preventDefault();
        e.stopPropagation();
      }
    });

    window.addEventListener('beforeunload', function (e) {
      var dirty = guarded.some(function (form) {
        return form.dataset.submitting !== '1' && dirtyGuard.isDirty(form);
      });
      if (dirty) {
        e.preventDefault();
        e.returnValue = '';
        return '';
      }
      return undefined;
    });

    window.addEventListener('pageshow', function () {
      guarded.forEach(function (form) { delete form.dataset.submitting; });
    });
  }

  /* -------------------------------------------------------------- repeaters */

  function reindexRow(row, newIndex) {
    var named = $$('[name]', row);
    var oldIndex = null;
    named.forEach(function (el) {
      var m = /^([^\[]+)\[(\d+)\]/.exec(el.name);
      if (m && oldIndex === null) oldIndex = m[2];
      el.name = el.name.replace(/^([^\[]+)\[(\d+)\]/, function (_, base) {
        return base + '[' + newIndex + ']';
      });
    });

    if (oldIndex === null || oldIndex === String(newIndex)) return;

    var idRe = new RegExp('(^|[-_])' + oldIndex + '$');
    $$('[id]', row).forEach(function (el) {
      if (idRe.test(el.id)) el.id = el.id.replace(idRe, '$1' + newIndex);
    });
    $$('[for]', row).forEach(function (el) {
      var ref = el.getAttribute('for') || '';
      if (idRe.test(ref)) el.setAttribute('for', ref.replace(idRe, '$1' + newIndex));
    });
  }

  function initRepeaters() {
    $$('[data-repeater]').forEach(function (rep) {
      var list = $('[data-rep-list]', rep);
      if (!list) return;
      var empty = $('[data-rep-empty]', rep);
      var addBtn = $('[data-rep-add]', rep);
      var tpl = $('template[data-rep-template]', rep);

      function rows() { return $$('[data-rep-row]', list); }

      function refresh() {
        var listRows = rows();
        listRows.forEach(function (row, idx) {
          reindexRow(row, idx);
          var up = $('[data-rep-up]', row);
          var down = $('[data-rep-down]', row);
          if (up) up.disabled = idx === 0;
          if (down) down.disabled = idx === listRows.length - 1;
        });
        if (empty) empty.hidden = listRows.length > 0;
      }

      function nextIndex() {
        var max = -1;
        rows().forEach(function (row) {
          var el = $('[name]', row);
          var m = el && /\[(\d+)\]/.exec(el.name);
          if (m) max = Math.max(max, parseInt(m[1], 10));
        });
        return max + 1;
      }

      if (addBtn && tpl) {
        addBtn.addEventListener('click', function () {
          var idx = nextIndex();
          var html = (tpl.innerHTML || '').replace(/__INDEX__/g, String(idx));
          var holder = document.createElement('div');
          holder.innerHTML = html.trim();
          var row = holder.firstElementChild;
          if (!row) return;
          list.appendChild(row);
          refresh();
          var first = row.querySelector('input:not([type="hidden"]):not([type="checkbox"]):not([type="radio"]), textarea, select');
          if (first) {
            first.focus({ preventScroll: true });
          }
          if (typeof row.scrollIntoView === 'function') {
            row.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
        });
      }

      list.addEventListener('click', function (e) {
        var row = e.target.closest('[data-rep-row]');
        if (!row || !list.contains(row)) return;

        if (e.target.closest('[data-rep-up]')) {
          var prev = row.previousElementSibling;
          if (prev && prev.matches('[data-rep-row]')) {
            list.insertBefore(row, prev);
            refresh();
            var up = $('[data-rep-up]', row);
            if (up && !up.disabled) up.focus({ preventScroll: true });
          }
          return;
        }

        if (e.target.closest('[data-rep-down]')) {
          var next = row.nextElementSibling;
          if (next && next.matches('[data-rep-row]')) {
            list.insertBefore(next, row);
            refresh();
            var down = $('[data-rep-down]', row);
            if (down && !down.disabled) down.focus({ preventScroll: true });
          }
          return;
        }

        if (e.target.closest('[data-rep-remove]')) {
          var hasValue = $$('input, textarea, select', row).some(function (el) {
            if (el.type === 'checkbox' || el.type === 'radio') return el.checked;
            return String(el.value || '').trim() !== '';
          });
          if (hasValue && !window.confirm('این مورد و محتوای واردشده‌اش حذف شود؟')) return;
          row.remove();
          refresh();
          if (addBtn) addBtn.focus({ preventScroll: true });
        }
      });

      refresh();
    });
  }

  /* ------------------------------------------------------------------ slugs */

  function slugify(value) {
    var s = String(value || '');
    try { s = s.normalize('NFKD').replace(/[\u0300-\u036f]/g, ''); } catch (err) { /* older engines */ }
    return s
      .toLowerCase()
      .replace(/['’]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/-{2,}/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 80)
      .replace(/-+$/g, '');
  }

  function initSlugs() {
    $$('[data-slug-input]').forEach(function (input) {
      var form = input.closest('form') || document;
      var sel = input.getAttribute('data-slug-source') || '';
      var source = null;
      if (sel) {
        try { source = form.querySelector(sel); } catch (err) { source = null; }
      }
      if (!source) source = form.querySelector('[name="title[en]"]');
      if (!source) return;

      var locked = input.getAttribute('data-slug-locked') === '1' || input.value.trim() !== '';

      function syncFromTitle() {
        if (!locked) input.value = slugify(source.value);
      }

      source.addEventListener('input', syncFromTitle);

      input.addEventListener('input', function () {
        var start = null;
        try { start = input.selectionStart; } catch (err) { start = null; }
        var cleaned = input.value.toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/-{2,}/g, '-').replace(/^-+/, '');
        if (cleaned !== input.value) {
          input.value = cleaned;
          if (start !== null) {
            var pos = Math.min(cleaned.length, Math.max(0, start));
            try { input.setSelectionRange(pos, pos); } catch (err) { /* noop */ }
          }
        }
        locked = input.value.trim() !== '';
        input.setAttribute('data-slug-locked', locked ? '1' : '0');
      });

      // Tidy a trailing dash when the field loses focus (the server sanitizer
      // would strip it anyway; doing it here keeps the field honest).
      input.addEventListener('change', function () {
        var tidy = input.value.replace(/^-+|-+$/g, '');
        if (tidy !== input.value) input.value = tidy;
        locked = tidy !== '';
        input.setAttribute('data-slug-locked', locked ? '1' : '0');
      });

      if (!locked && !input.value && source.value) syncFromTitle();
    });
  }

  /* -------------------------------------------------------- custom type help */

  function initTypeHelp() {
    var select = $('[data-custom-type-select]');
    if (!select) return;
    var helps = $$('[data-type-help]');
    function sync() {
      helps.forEach(function (p) { p.hidden = p.getAttribute('data-type-help') !== select.value; });
    }
    select.addEventListener('change', sync);
    sync();
  }

  /* ------------------------------------------------------------ color field */

  function initColors() {
    var input = $('[data-color-input]');
    if (!input) return;
    var text = $('[data-color-text]');
    var preview = $('[data-color-preview]');

    function syncVisual() {
      var hex = String(input.value || '').toLowerCase();
      if (!/^#[0-9a-f]{6}$/.test(hex)) return;
      if (text) text.value = hex;
      if (preview) preview.style.setProperty('--swatch', hex);
    }

    input.addEventListener('input', syncVisual);

    $$('[data-color-preset]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var hex = btn.getAttribute('data-color-preset') || '';
        if (!/^#[0-9a-f]{6}$/i.test(hex)) return;
        input.value = hex.toLowerCase();
        syncVisual();
        input.dispatchEvent(new Event('input', { bubbles: true }));
      });
    });

    syncVisual();
  }

  /* --------------------------------------------------- media previews & OG */

  function resolveMediaSrc(path) {
    var p = String(path || '').trim();
    if (!p) return '';
    if (/^(https?:)?\/\//i.test(p) || p.charAt(0) === '/') return p;
    return '/' + p.replace(/^\/+/, '');
  }

  var EMPTY_COVER_HTML = '<span class="cover-field__empty">'
    + '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
    + '<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>'
    + '<small>بدون کاور</small></span>';

  function updateMediaPreview(input) {
    if (!input) return;
    var raw = String(input.value || '').trim();
    var src = resolveMediaSrc(raw);

    var cover = input.closest('.cover-field');
    if (cover) {
      var box = $('[data-media-preview]', cover);
      if (box) {
        box.innerHTML = '';
        if (src) {
          var img = document.createElement('img');
          img.src = src;
          img.alt = 'پیش‌نمایش کاور';
          box.appendChild(img);
        } else {
          box.innerHTML = EMPTY_COVER_HTML;
        }
      }
      if (input.id) {
        var clearBtn = document.querySelector('[data-clear-target="#' + input.id + '"]');
        if (clearBtn) clearBtn.hidden = !src;
      }
    }

    if (input.name === 'og_image' || input.id === 'f-og') {
      var og = $('[data-og-image]');
      if (og) {
        var fallback = og.getAttribute('data-og-fallback') || '';
        if (src) {
          og.src = src;
        } else if (fallback) {
          og.src = fallback;
        }
      }
    }
  }

  function initMediaPreviews() {
    $$('[data-media-preview-input]').forEach(function (input) {
      input.addEventListener('input', function () { updateMediaPreview(input); });
      updateMediaPreview(input);
    });
  }

  function initFillAndClear() {
    document.addEventListener('click', function (e) {
      var fill = e.target.closest('[data-fill-target]');
      if (fill) {
        var target = null;
        try { target = document.querySelector(fill.getAttribute('data-fill-target') || ''); } catch (err) { target = null; }
        if (target) {
          target.value = fill.getAttribute('data-fill-value') || '';
          target.dispatchEvent(new Event('input', { bubbles: true }));
          target.dispatchEvent(new Event('change', { bubbles: true }));
          target.focus({ preventScroll: true });
          toast('در فیلد قرار گرفت.', 'ok');
        }
        return;
      }

      var clear = e.target.closest('[data-clear-target]');
      if (clear) {
        var t2 = null;
        try { t2 = document.querySelector(clear.getAttribute('data-clear-target') || ''); } catch (err) { t2 = null; }
        if (!t2) return;
        t2.value = '';
        t2.dispatchEvent(new Event('input', { bubbles: true }));
        t2.dispatchEvent(new Event('change', { bubbles: true }));
        t2.focus({ preventScroll: true });
      }
    });
  }

  /* ----------------------------------------------------------- SEO preview */

  function initSeoPreview() {
    var titleInput = document.querySelector('[name="seo[title][en]"]');
    var descInput = document.querySelector('[name="seo[description][en]"]');
    if (!titleInput && !descInput) return;

    var titleEl = $('[data-og-title]');
    var descEl = $('[data-og-desc]');
    var fallbackTitle = titleEl ? titleEl.textContent : '';
    var fallbackDesc = descEl ? descEl.textContent : '';
    var fallbackTitleText = fallbackTitle || 'WebMirza';

    function truncate(str, max) {
      var s = String(str || '').replace(/\s+/g, ' ').trim();
      if (s.length <= max) return s;
      return s.slice(0, max - 1).replace(/\s+$/, '') + '…';
    }

    function sync() {
      if (titleEl) {
        var tv = titleInput ? titleInput.value.trim() : '';
        titleEl.textContent = tv || fallbackTitleText;
      }
      if (descEl) {
        var dv = descInput ? descInput.value.trim() : '';
        descEl.textContent = dv ? truncate(dv, 120) : fallbackDesc;
      }
    }

    if (titleInput) titleInput.addEventListener('input', sync);
    if (descInput) descInput.addEventListener('input', sync);
    sync();
  }

  /* ---------------------------------------------------------- media dialog */

  function initMediaDialog() {
    var dialog = document.getElementById('media-dialog');
    if (!dialog) return;

    var grid = $('[data-media-grid]', dialog);
    var items = $$('[data-media-item]', dialog);
    var search = $('[data-media-search]', dialog);
    var none = $('[data-media-none]', dialog);
    var hint = $('.media-dialog__hint', dialog);
    var empty = $('.media-dialog__empty', dialog);

    var activeTarget = null;
    var activeKind = 'image';

    function applyFilter() {
      var q = (search && search.value ? search.value : '').trim().toLowerCase();
      var shown = 0;

      items.forEach(function (item) {
        var itemKind = item.getAttribute('data-kind') || 'image';
        var kindMatch = activeKind === 'all' || itemKind === activeKind;
        var hay = ((item.getAttribute('data-name') || '') + ' ' + (item.getAttribute('data-path') || '')).toLowerCase();
        var qMatch = q === '' || hay.indexOf(q) !== -1;
        var show = kindMatch && qMatch;
        item.hidden = !show;
        if (show) shown++;
      });

      if (empty) {
        var hasAny = items.length > 0;
        empty.hidden = hasAny;
      }

      if (none) {
        if (shown === 0 && items.length > 0) {
          none.hidden = false;
          if (q !== '') {
            none.textContent = 'چیزی با این نام پیدا نشد.';
          } else if (activeKind === 'pdf') {
            none.textContent = 'هنوز فایل PDF آپلود نشده. از صفحه «کتابخانه رسانه» یک PDF اضافه کن.';
          } else {
            none.textContent = 'هنوز تصویری آپلود نشده. از صفحه «کتابخانه رسانه» اولین تصویر را اضافه کن.';
          }
        } else {
          none.hidden = true;
        }
      }
    }

    function openDialog(trigger, targetInput) {
      activeTarget = targetInput;
      activeKind = trigger.getAttribute('data-media-kind') === 'pdf' ? 'pdf' : 'image';
      if (search) search.value = '';
      if (hint) {
        hint.textContent = activeKind === 'pdf'
          ? 'روی هر فایل PDF بزن تا در فیلد انتخاب شود.'
          : 'روی هر تصویر بزن تا در فیلد انتخاب شود.';
      }
      applyFilter();

      if (typeof dialog.showModal === 'function') {
        if (!dialog.open) dialog.showModal();
      } else {
        dialog.setAttribute('open', '');
      }
      window.setTimeout(function () {
        if (search) search.focus({ preventScroll: true });
      }, 40);
    }

    function closeDialog() {
      if (typeof dialog.close === 'function' && dialog.open) dialog.close();
      else dialog.removeAttribute('open');
    }

    document.addEventListener('click', function (e) {
      var trigger = e.target.closest('[data-media-open]');
      if (!trigger) return;
      var scope = trigger.closest('.input-action') || trigger.closest('.afield') || trigger.closest('form') || document;
      var input = scope.querySelector('[data-media-target]') || document.querySelector('[data-media-target]');
      if (!input) return;
      e.preventDefault();
      openDialog(trigger, input);
    });

    if (grid) {
      grid.addEventListener('click', function (e) {
        var item = e.target.closest('[data-media-item]');
        if (!item || item.hidden) return;
        var path = item.getAttribute('data-path') || '';
        var target = activeTarget;
        closeDialog();
        if (target) {
          target.value = path;
          target.dispatchEvent(new Event('input', { bubbles: true }));
          target.dispatchEvent(new Event('change', { bubbles: true }));
          try { target.focus({ preventScroll: true }); } catch (err) { target.focus(); }
        }
      });
    }

    if (search) {
      search.addEventListener('input', applyFilter);
      search.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') e.preventDefault();
      });
    }

    $$('[data-media-close]', dialog).forEach(function (btn) {
      btn.addEventListener('click', closeDialog);
    });

    dialog.addEventListener('click', function (e) {
      if (e.target === dialog) closeDialog();
    });

    dialog.addEventListener('close', function () {
      activeTarget = null;
    });
  }

  /* ------------------------------------------------------------- upload UI */

  function initUpload() {
    var form = $('[data-upload-form]');
    if (!form) return;

    var kind = $('[data-upload-kind]', form);
    var input = $('[data-upload-input]', form);
    var dropzone = $('[data-dropzone]', form);
    var text = $('[data-dropzone-text]', form);
    var meta = $('.dropzone__meta', form);
    var defaultText = text ? text.textContent : '';
    var defaultMeta = meta ? meta.textContent : '';
    var imageMax = parseInt(form.getAttribute('data-upload-max') || '6291456', 10) || 6291456;
    var pdfMax = 10 * 1024 * 1024;
    var config = {
      image: { accept: '.jpg,.jpeg,.png,.webp,.gif', meta: defaultMeta },
      pdf: { accept: '.pdf', meta: 'PDF — حداکثر ۱۰ مگابایت' }
    };

    function currentKind() { return kind && kind.value === 'pdf' ? 'pdf' : 'image'; }

    function applyKind() {
      var k = currentKind();
      if (input) {
        input.accept = config[k].accept;
        input.value = '';
      }
      if (text) text.textContent = defaultText;
      if (meta) meta.textContent = config[k].meta;
    }

    if (kind) kind.addEventListener('change', applyKind);

    if (input) {
      input.addEventListener('change', function () {
        var f = input.files && input.files[0];
        if (text) text.textContent = f ? f.name + ' (' + formatBytes(f.size) + ')' : defaultText;
      });
    }

    if (dropzone && input) {
      ['dragenter', 'dragover'].forEach(function (ev) {
        dropzone.addEventListener(ev, function (e) {
          e.preventDefault();
          dropzone.classList.add('is-drag');
        });
      });
      ['dragleave', 'dragend', 'drop'].forEach(function (ev) {
        dropzone.addEventListener(ev, function (e) {
          if (ev === 'dragleave' && e.relatedTarget && dropzone.contains(e.relatedTarget)) return;
          dropzone.classList.remove('is-drag');
        });
      });
      dropzone.addEventListener('drop', function (e) {
        e.preventDefault();
        if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length) {
          try {
            input.files = e.dataTransfer.files;
            input.dispatchEvent(new Event('change', { bubbles: true }));
          } catch (err) {
            toast('مرورگر اجازه انتخاب فایل با کشیدن و رها کردن نداد؛ روی کادر کلیک کن.', 'error');
          }
        }
      });
    }

    form.addEventListener('submit', function (e) {
      var f = input && input.files && input.files[0];
      if (!f) return;
      var k = currentKind();
      var extOk = k === 'pdf' ? /\.pdf$/i.test(f.name) : /\.(jpe?g|png|webp|gif)$/i.test(f.name);
      if (!extOk) {
        e.preventDefault();
        toast(k === 'pdf' ? 'برای نوع PDF فقط فایل .pdf مجاز است.' : 'فرمت تصویر باید JPG، PNG، WebP یا GIF باشد.', 'error');
        return;
      }
      var max = k === 'pdf' ? pdfMax : Math.min(imageMax, 6291456);
      if (f.size > max) {
        e.preventDefault();
        toast('حجم فایل بیشتر از حد مجاز (' + formatBytes(max) + ') است.', 'error');
      }
    });

    applyKind();
  }

  /* ------------------------------------------------------------------- init */

  function init() {
    initSidebar();
    initFlashes();
    initCopy();
    initGuardAndConfirm();
    initRepeaters();
    initSlugs();
    initTypeHelp();
    initColors();
    initMediaPreviews();
    initFillAndClear();
    initSeoPreview();
    initMediaDialog();
    initUpload();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();

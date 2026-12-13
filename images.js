/* ==========================================================================
   images.js: the ONE place that describes every website image.
   Loaded before app.js. Exposes window.SG_IMAGES.

   HOW IT WORKS
   - Every image has local, pre-compressed copies in /img (AVIF + WebP + JPG/PNG
     at several widths). With no setup, the site serves those.
   - To serve images from Cloudinary instead (CDN, automatic format and
     quality, device-sized delivery): upload them with tools/upload-to-cloudinary.js,
     then set CLOUDINARY.cloudName below. If a CDN image ever fails to load,
     the page silently falls back to the local copy, so nothing breaks.
   - NEVER put a Cloudinary API secret in this file. Only the public cloud name.
   ========================================================================== */
(function () {
  'use strict';

  var CLOUDINARY = {
    cloudName: '',            // e.g. 'solexgift'  (public value; empty = use local files)
    folder: 'solexgift'       // folder used by tools/upload-to-cloudinary.js
  };

  /* Image registry. `base` is the local file stem inside /img. */
  var IMAGES = {
    profile: {
      base: 'david', widths: [320, 480, 720], width: 720, height: 720, fallbackExt: 'jpg',
      formats: ['avif', 'webp'], cdnId: 'david',
      sizes: '(max-width: 640px) 80vw, 420px'
    },
    logo: {
      base: 'logo', widths: [70, 140, 324], width: 324, height: 332, fallbackExt: 'png',
      formats: ['webp'], cdnId: 'logo',
      sizes: '70px'
    }
  };

  var MIME = { avif: 'image/avif', webp: 'image/webp' };

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function cdnOn() { return !!CLOUDINARY.cloudName; }
  function cdnUrl(spec, w) {
    return 'https://res.cloudinary.com/' + encodeURIComponent(CLOUDINARY.cloudName) +
      '/image/upload/f_auto,q_auto,c_limit,w_' + w + '/' + CLOUDINARY.folder + '/' + spec.cdnId;
  }
  function localSet(spec, ext) {
    return spec.widths.map(function (w) { return spec.base + '-' + w + '.' + ext + ' ' + w + 'w'; }).join(', ');
  }
  function localSrc(spec, ext, w) { return spec.base + '-' + (w || spec.widths[spec.widths.length - 1]) + '.' + ext; }

  /* Returns an <img> (or <picture>) HTML string with width/height (no layout shift),
     responsive srcset, async decoding and lazy loading (eager for `priority`). */
  function html(key, opts) {
    var spec = IMAGES[key]; if (!spec) return '';
    opts = opts || {};
    var alt = esc(opts.alt == null ? '' : opts.alt);
    var cls = opts.cls ? ' class="' + esc(opts.cls) + '"' : '';
    var load = opts.priority ? ' loading="eager" fetchpriority="high"' : ' loading="lazy"';
    var w = opts.width || spec.width, h = opts.height || Math.round(spec.height * (w / spec.width));
    var dims = ' width="' + w + '" height="' + h + '" decoding="async"';
    var fb = localSrc(spec, spec.fallbackExt, opts.fallbackWidth);
    if (cdnOn()) {
      var ws = spec.widths.concat([spec.width]).filter(function (v, i, a) { return a.indexOf(v) === i; });
      var set = ws.map(function (x) { return cdnUrl(spec, x) + ' ' + x + 'w'; }).join(', ');
      return '<img' + cls + ' src="' + cdnUrl(spec, ws[ws.length - 1]) + '" srcset="' + set + '" sizes="' + esc(opts.sizes || spec.sizes) + '"' +
        ' alt="' + alt + '"' + dims + load + ' data-fallback="' + esc(fb) + '">';
    }
    var sources = spec.formats.map(function (f) {
      return '<source type="' + MIME[f] + '" srcset="' + localSet(spec, f) + '" sizes="' + esc(opts.sizes || spec.sizes) + '">';
    }).join('');
    return '<picture>' + sources + '<img' + cls + ' src="' + fb + '" srcset="' + localSet(spec, spec.fallbackExt) + '" sizes="' + esc(opts.sizes || spec.sizes) + '"' +
      ' alt="' + alt + '"' + dims + load + '></picture>';
  }

  /* If a CDN image fails (offline, blocked, wrong cloud name), use the local copy. */
  document.addEventListener('error', function (e) {
    var t = e.target;
    if (t && t.tagName === 'IMG' && t.getAttribute('data-fallback')) {
      var fb = t.getAttribute('data-fallback'); t.removeAttribute('data-fallback');
      t.removeAttribute('srcset'); t.src = fb;
    }
  }, true);

  window.SG_IMAGES = { html: html, registry: IMAGES, cloudinary: CLOUDINARY, cdnEnabled: cdnOn };
})();

/* ===========================================================================
   MARLOW® — Theme interactions
   Preloader · custom cursor · Three.js background · hero entrance · ticker
   Loaded globally via webpack `app` entry. Three.js provided via CDN in master.twig.
   =========================================================================== */
(function () {
  'use strict';

  var REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var body = document.body;
  var isHome = body.classList.contains('is-page-index') ||
               document.getElementById('mw-hero') !== null;

  /* ---------- custom cursor ---------- */
  (function cursor() {
    var dot = document.getElementById('mwCursor');
    var ring = document.getElementById('mwCursorRing');
    if (!dot || !ring || window.matchMedia('(hover: none)').matches) return;
    var rx = 0, ry = 0, mx = 0, my = 0;
    window.addEventListener('mousemove', function (e) {
      mx = e.clientX; my = e.clientY;
      dot.style.left = mx + 'px'; dot.style.top = my + 'px';
    });
    (function loop() {
      rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18;
      ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
      requestAnimationFrame(loop);
    })();
    document.addEventListener('mouseover', function (e) {
      if (e.target.closest('a, button, .mw-coll-card, .mw-look-tile, .mw-bento-item, input, salla-cart-summary')) {
        dot.classList.add('hover'); ring.classList.add('hover');
      }
    });
    document.addEventListener('mouseout', function (e) {
      if (e.target.closest('a, button, .mw-coll-card, .mw-look-tile, .mw-bento-item, input, salla-cart-summary')) {
        dot.classList.remove('hover'); ring.classList.remove('hover');
      }
    });
  })();

  /* ---------- preloader ---------- */
  (function preloader() {
    var pre = document.getElementById('mwPreloader');
    if (!pre) { startTheme(); return; }
    var fill = document.getElementById('mwPreBarFill');
    var count = document.getElementById('mwPreCount');
    body.classList.add('mw-loading');
    var p = 0;
    var tick = setInterval(function () {
      p += Math.random() * 16 + 6;
      if (p >= 100) { p = 100; clearInterval(tick); finish(); }
      if (fill) fill.style.width = p + '%';
      if (count) count.textContent = String(Math.floor(p)).padStart(3, '0');
    }, 120);
    function finish() {
      setTimeout(function () {
        pre.classList.add('done');
        body.classList.remove('mw-loading');
        startTheme();
      }, 400);
    }
  })();

  /* ---------- theme start: nav + hero entrance ---------- */
  function startTheme() {
    var nav = document.getElementById('mwNav');
    if (nav) setTimeout(function () { nav.classList.add('in'); }, 100);

    if (isHome) {
      var seq = [
        ['mwHeroEyebrow', 150], ['mwHeroStage', 300], ['mwHeroWordmark', 850],
        ['mwHeroSub', 1150], ['mwHeroActions', 1300], ['mwScrollCue', 1500]
      ];
      seq.forEach(function (pair) {
        setTimeout(function () {
          var el = document.getElementById(pair[0]);
          if (el) el.classList.add('in');
        }, pair[1]);
      });
      var v = document.getElementById('mwHeroVideo');
      if (v) { var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); }
    }
  }

  /* ---------- ticker ---------- */
  (function ticker() {
    var track = document.getElementById('mwTickerTrack');
    if (!track) return;
    var items = ['New Arrivals', 'FW24 Collection', 'Free Gift With Every 2 Pieces',
      'MARLOW CLUB®', 'Riyadh', 'First And For Most', 'مارلو', 'Unisex Streetwear'];
    var html = '';
    for (var r = 0; r < 2; r++) {
      items.forEach(function (it) {
        html += '<span class="mw-ticker-item">' + it + '</span>' +
                '<span class="mw-ticker-item mw-ticker-sep">✦</span>';
      });
    }
    track.innerHTML = html;
  })();

  /* ---------- scroll reveal ---------- */
  (function reveal() {
    var els = document.querySelectorAll('.mw-reveal');
    if (!els.length) return;
    if (!('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('show'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('show'); io.unobserve(e.target); }
      });
    }, { threshold: 0.14 });
    els.forEach(function (el) { io.observe(el); });
  })();

  /* ---------- lookbook hover play/pause icon ---------- */
  (function lookbook() {
    document.querySelectorAll('.mw-look-tile').forEach(function (tile) {
      var path = tile.querySelector('.mw-look-play svg path');
      if (!path) return;
      tile.addEventListener('mouseenter', function () {
        path.setAttribute('d', 'M6 4h4v16H6zM14 4h4v16h-4z');
      });
      tile.addEventListener('mouseleave', function () {
        path.setAttribute('d', 'M8 5v14l11-7z');
      });
    });
  })();

  /* ---------- Three.js background scene ---------- */
  (function threeScene() {
    var canvas = document.getElementById('mw-bg-canvas');
    if (!canvas || typeof window.THREE === 'undefined') return;
    var THREE = window.THREE;

    var renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    var scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x000000, 0.055);
    var camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 14;

    var COUNT = REDUCED ? 280 : 900;
    var positions = new Float32Array(COUNT * 3);
    var speeds = new Float32Array(COUNT);
    for (var i = 0; i < COUNT; i++) {
      positions[i * 3]     = (Math.random() - 0.5) * 38;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 30;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 28;
      speeds[i] = Math.random() * 0.5 + 0.2;
    }
    var pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    var points = new THREE.Points(pGeo, new THREE.PointsMaterial({
      color: 0xF4E3CF, size: 0.045, transparent: true, opacity: 0.7, sizeAttenuation: true
    }));
    scene.add(points);

    var COUNT2 = REDUCED ? 120 : 400;
    var pos2 = new Float32Array(COUNT2 * 3);
    for (var j = 0; j < COUNT2; j++) {
      pos2[j * 3]     = (Math.random() - 0.5) * 44;
      pos2[j * 3 + 1] = (Math.random() - 0.5) * 34;
      pos2[j * 3 + 2] = (Math.random() - 0.5) * 30;
    }
    var pGeo2 = new THREE.BufferGeometry();
    pGeo2.setAttribute('position', new THREE.BufferAttribute(pos2, 3));
    var points2 = new THREE.Points(pGeo2, new THREE.PointsMaterial({
      color: 0xffffff, size: 0.022, transparent: true, opacity: 0.35
    }));
    scene.add(points2);

    var wireGroup = new THREE.Group();
    var ico = new THREE.Mesh(
      new THREE.IcosahedronGeometry(2.6, 1),
      new THREE.MeshBasicMaterial({ color: 0xF4E3CF, wireframe: true, transparent: true, opacity: 0.10 })
    );
    ico.position.set(-8, 3, -4); wireGroup.add(ico);
    var torus = new THREE.Mesh(
      new THREE.TorusGeometry(2.2, 0.5, 8, 28),
      new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true, transparent: true, opacity: 0.07 })
    );
    torus.position.set(9, -4, -6); wireGroup.add(torus);
    var octa = new THREE.Mesh(
      new THREE.OctahedronGeometry(1.8, 0),
      new THREE.MeshBasicMaterial({ color: 0xF4E3CF, wireframe: true, transparent: true, opacity: 0.12 })
    );
    octa.position.set(7, 6, -3); wireGroup.add(octa);
    scene.add(wireGroup);

    var mouseX = 0, mouseY = 0, scrollY = 0;
    window.addEventListener('mousemove', function (e) {
      mouseX = (e.clientX / window.innerWidth - 0.5);
      mouseY = (e.clientY / window.innerHeight - 0.5);
    });
    window.addEventListener('scroll', function () { scrollY = window.scrollY; }, { passive: true });
    window.addEventListener('resize', function () {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });

    var clock = new THREE.Clock();
    (function animate() {
      requestAnimationFrame(animate);
      var t = clock.getElapsedTime();
      var sN = scrollY / ((document.body.scrollHeight - window.innerHeight) || 1);

      var pa = pGeo.attributes.position.array;
      for (var k = 0; k < COUNT; k++) {
        pa[k * 3 + 1] += speeds[k] * 0.012;
        if (pa[k * 3 + 1] > 15) pa[k * 3 + 1] = -15;
      }
      pGeo.attributes.position.needsUpdate = true;

      points.rotation.y = t * 0.02 + mouseX * 0.3;
      points.rotation.x = mouseY * 0.18;
      points2.rotation.y = -t * 0.015 - mouseX * 0.2;

      wireGroup.rotation.y = t * 0.06;
      ico.rotation.x = t * 0.2; ico.rotation.y = t * 0.15;
      torus.rotation.x = t * 0.16; torus.rotation.z = t * 0.1;
      octa.rotation.y = t * 0.25; octa.rotation.x = -t * 0.12;

      camera.position.z = 14 - sN * 5;
      camera.position.x += (mouseX * 2.4 - camera.position.x) * 0.04;
      camera.position.y += (-mouseY * 1.8 + sN * 3 - camera.position.y) * 0.04;
      camera.lookAt(0, sN * 1.5, 0);

      renderer.render(scene, camera);
    })();
  })();

})();

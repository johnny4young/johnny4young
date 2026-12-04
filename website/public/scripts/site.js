// Behaviour for the site: header state, the hero dock, the pointer light and the
// project filters. Served from public/ so the strict CSP (script-src 'self')
// admits it. Every page works without it; this only adds the moving parts.
(function () {
  var root = document.documentElement;
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');

  function all(selector, scope) {
    return Array.prototype.slice.call((scope || document).querySelectorAll(selector));
  }

  // The header gains its glass ground once the page moves.
  var scrolled = false;
  function syncHeader() {
    var next = window.scrollY > 8;
    if (next === scrolled) return;
    scrolled = next;
    root.toggleAttribute('data-scrolled', scrolled);
  }
  window.addEventListener('scroll', syncHeader, { passive: true });
  syncHeader();

  // Hero dock: pick a tool, or let it play through them until someone takes over.
  var hero = document.querySelector('[data-hero]');
  var dock = hero ? hero.querySelector('[data-dock]') : null;
  if (hero && dock) {
    var buttons = all('[data-stage]', dock);
    var panels = all('[data-panel]', hero);
    var pause = dock.querySelector('[data-pause]');

    var indexOfCurrent = function () {
      for (var i = 0; i < buttons.length; i++) {
        if (buttons[i].hasAttribute('aria-current')) return i;
      }
      return 0;
    };

    var show = function (index) {
      var button = buttons[index];
      var id = button.getAttribute('data-stage');
      buttons.forEach(function (other) {
        if (other === button) other.setAttribute('aria-current', 'true');
        else other.removeAttribute('aria-current');
      });
      panels.forEach(function (panel) {
        panel.hidden = panel.getAttribute('data-panel') !== id;
      });
      hero.style.setProperty('--c', button.getAttribute('data-color'));
      warm(index + 1);
    };

    // Fetch a panel's screenshot ahead of its turn, so the swap has no blank frame.
    var warm = function (index) {
      var panel = panels[index % panels.length];
      var img = panel ? panel.querySelector('img[loading="lazy"]') : null;
      if (img) img.loading = 'eager';
    };
    window.addEventListener('load', function () {
      warm(indexOfCurrent() + 1);
    });

    var setPaused = function (paused) {
      hero.toggleAttribute('data-paused', paused);
      if (pause) pause.setAttribute('aria-pressed', String(paused));
    };

    dock.addEventListener('animationend', function (event) {
      if (event.animationName !== 'prog' || hero.hasAttribute('data-paused')) return;
      show((indexOfCurrent() + 1) % buttons.length);
    });

    dock.addEventListener('click', function (event) {
      var target = event.target instanceof Element ? event.target : null;
      if (!target) return;
      var button = target.closest('[data-stage]');
      if (button) {
        setPaused(true);
        show(buttons.indexOf(button));
        return;
      }
      if (target.closest('[data-pause]')) {
        var resume = hero.hasAttribute('data-paused');
        setPaused(!resume);
        if (resume) show((indexOfCurrent() + 1) % buttons.length);
      }
    });

    // Icons swell under the pointer, falling off with distance. One pass per
    // frame, measuring every icon before moving any, so layout runs once.
    var swellX = null;
    var swell = function () {
      var x = swellX;
      swellX = null;
      if (x === null) return;
      var centres = buttons.map(function (button) {
        var rect = button.getBoundingClientRect();
        return rect.left + rect.width / 2;
      });
      buttons.forEach(function (button, i) {
        var near = Math.max(0, 1 - Math.abs(x - centres[i]) / 120);
        button.style.setProperty('--s', (1 + 0.55 * near * near).toFixed(3));
      });
    };
    dock.addEventListener('pointermove', function (event) {
      if (event.pointerType !== 'mouse' || calm.matches) return;
      if (swellX === null) window.requestAnimationFrame(swell);
      swellX = event.clientX;
    });
    dock.addEventListener('pointerleave', function () {
      swellX = null;
      buttons.forEach(function (button) {
        button.style.removeProperty('--s');
      });
    });
  }

  // Light that follows the pointer across tiles and cards, placed once a frame.
  var lit = null;
  var placeLight = function () {
    var move = lit;
    lit = null;
    if (!move) return;
    var rect = move.target.getBoundingClientRect();
    move.target.style.setProperty('--mx', move.x - rect.left + 'px');
    move.target.style.setProperty('--my', move.y - rect.top + 'px');
  };
  document.addEventListener(
    'pointermove',
    function (event) {
      if (event.pointerType !== 'mouse' || calm.matches) return;
      var target = event.target instanceof Element ? event.target.closest('.spot') : null;
      if (!target) return;
      if (!lit) window.requestAnimationFrame(placeLight);
      lit = { target: target, x: event.clientX, y: event.clientY };
    },
    { passive: true }
  );

  // Project filters: one group at a time, or all of them.
  var filters = document.querySelector('[data-filters]');
  var groups = all('[data-group]');
  if (filters && groups.length) {
    var chips = all('[data-filter]', filters);
    var apply = function (selected) {
      chips.forEach(function (chip) {
        chip.setAttribute('aria-pressed', String(chip.getAttribute('data-filter') === selected));
      });
      groups.forEach(function (group) {
        group.hidden = selected !== 'all' && group.getAttribute('data-group') !== selected;
      });
    };
    filters.removeAttribute('data-pending');
    filters.addEventListener('click', function (event) {
      var chip = event.target instanceof Element ? event.target.closest('[data-filter]') : null;
      // Pressing the chip that is on turns it off, back to every group.
      if (chip) apply(chip.getAttribute('aria-pressed') === 'true' ? 'all' : chip.getAttribute('data-filter'));
    });
    // A link to one project must land on it even if a filter was hiding its group.
    window.addEventListener('hashchange', function () {
      var card = window.location.hash ? document.getElementById(window.location.hash.slice(1)) : null;
      if (card && card.closest('[hidden]')) {
        apply('all');
        card.scrollIntoView();
      }
    });
  }
})();

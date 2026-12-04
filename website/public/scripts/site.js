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
  function syncHeader() {
    root.toggleAttribute('data-scrolled', window.scrollY > 8);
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
        if (buttons[i].getAttribute('aria-pressed') === 'true') return i;
      }
      return 0;
    };

    var show = function (index) {
      var button = buttons[index];
      var id = button.getAttribute('data-stage');
      buttons.forEach(function (other) {
        other.setAttribute('aria-pressed', String(other === button));
      });
      panels.forEach(function (panel) {
        panel.hidden = panel.getAttribute('data-panel') !== id;
      });
      hero.style.setProperty('--c', button.getAttribute('data-color'));
      // Fetch the next screenshot now, so the swap after it has no blank frame.
      var next = panels[(index + 1) % panels.length];
      var img = next ? next.querySelector('img[loading="lazy"]') : null;
      if (img) img.loading = 'eager';
    };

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

    // Icons swell under the pointer, falling off with distance.
    dock.addEventListener('pointermove', function (event) {
      if (event.pointerType !== 'mouse' || calm.matches) return;
      buttons.forEach(function (button) {
        var rect = button.getBoundingClientRect();
        var near = Math.max(0, 1 - Math.abs(event.clientX - (rect.left + rect.width / 2)) / 120);
        button.style.setProperty('--s', (1 + 0.55 * near * near).toFixed(3));
      });
    });
    dock.addEventListener('pointerleave', function () {
      buttons.forEach(function (button) {
        button.style.removeProperty('--s');
      });
    });
  }

  // Light that follows the pointer across tiles and cards.
  document.addEventListener(
    'pointermove',
    function (event) {
      var target = event.target instanceof Element ? event.target.closest('.spot') : null;
      if (!target) return;
      var rect = target.getBoundingClientRect();
      target.style.setProperty('--mx', event.clientX - rect.left + 'px');
      target.style.setProperty('--my', event.clientY - rect.top + 'px');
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
    filters.hidden = false;
    filters.addEventListener('click', function (event) {
      var chip = event.target instanceof Element ? event.target.closest('[data-filter]') : null;
      if (chip) apply(chip.getAttribute('data-filter'));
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

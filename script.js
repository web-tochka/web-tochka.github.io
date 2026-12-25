(function () {
  var scr = 0, base = 49, per = 49, cap = 499;
  var totalEl = document.getElementById('total');
  var noteEl = document.getElementById('total-note');
  var scEl = document.getElementById('scr-count');
  var buildField = document.getElementById('build-field');
  var tgTitle = document.getElementById('tgPreviewTitle');
  var tgDesc = document.getElementById('tgPreviewDesc');
  var nicheInput = document.querySelector('#order-form input[name="niche"]');

  var modShort = {
    calc: 'калькулятор цены',
    quiz: 'квиз записи',
    reviews: 'отзывы',
    tg: 'заявки в Telegram'
  };

  function updateTgPreview(mods) {
    if (!tgTitle || !tgDesc) return;
    var niche = nicheInput && nicheInput.value.trim();
    tgTitle.textContent = niche
      ? niche + ' — запись и расчёт онлайн'
      : 'Ваш персональный сайт под ключ';
    var parts = [scr > 0 ? (1 + scr) + ' экрана' : 'Базовый одностраничник'];
    mods.forEach(function (m) {
      var key = m.getAttribute('data-mod');
      parts.push(modShort[key] || m.parentElement.textContent.trim());
    });
    parts.push('адаптив и быстрая загрузка');
    tgDesc.textContent = parts.join(' · ');
  }

  function calc() {
    var mods = document.querySelectorAll('[data-mod]:checked');
    var sum = base + scr * per + mods.length * per;
    if (sum > cap) sum = cap;
    totalEl.textContent = sum + ' ₽';
    noteEl.textContent = sum >= cap
      ? 'Достигнут потолок сборки · все опции выгоднее'
      : 'Без домена и хостинга · оплата после проверки';

    var names = ['Базовый сайт (49 ₽)'];
    if (scr > 0) names.push('Доп. экраны: ' + scr + ' × 49 ₽');
    mods.forEach(function (m) {
      var label = m.parentElement.querySelector('span:last-child');
      names.push((label ? label.textContent.trim() : m.value) + ' (49 ₽)');
    });
    buildField.value = names.join('; ') + '. Итого: ' + sum + ' ₽';
    updateTgPreview(mods);
  }

  document.querySelectorAll('[data-act]').forEach(function (b) {
    b.addEventListener('click', function () {
      var a = b.getAttribute('data-act');
      if (a === 'scr+' && scr < 3) scr++;
      if (a === 'scr-' && scr > 0) scr--;
      scEl.textContent = scr;
      calc();
    });
  });

  document.querySelectorAll('[data-mod]').forEach(function (c) {
    c.addEventListener('change', calc);
  });
  if (nicheInput) nicheInput.addEventListener('input', calc);
  calc();

  var orbs = document.querySelectorAll('.parallax-orb');
  var wins = document.querySelectorAll('.float-window[data-depth]');
  var hero = document.querySelector('.hero');
  var mx = 0, my = 0, tx = 0, ty = 0, sy = window.scrollY || 0, cy = sy;

  if (hero && wins.length && window.innerWidth > 960) {
    hero.addEventListener('mousemove', function (e) {
      var r = hero.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
    });
    hero.addEventListener('mouseleave', function () { tx = 0; ty = 0; });
  }

  window.addEventListener('scroll', function () { sy = window.scrollY || 0; }, { passive: true });

  function animateParallax() {
    mx += (tx - mx) * 0.08;
    my += (ty - my) * 0.08;
    cy += (sy - cy) * 0.1;

    orbs.forEach(function (orb) {
      var k = parseFloat(orb.getAttribute('data-parallax') || '0.12');
      orb.style.transform = 'translate3d(0,' + (cy * k).toFixed(2) + 'px,0)';
    });

    wins.forEach(function (win) {
      var d = parseFloat(win.getAttribute('data-depth') || '12');
      win.style.transform = 'translate3d(' + (mx * d).toFixed(2) + 'px,' + (my * d).toFixed(2) + 'px,0)';
    });

    requestAnimationFrame(animateParallax);
  }
  if (orbs.length || wins.length) requestAnimationFrame(animateParallax);

  var form = document.getElementById('order-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      document.getElementById('o-note').textContent =
        'Заявка принята! Пришлём рабочую ссылку в течение 24 часов — предоплата не нужна.';
      form.reset();
      scr = 0;
      scEl.textContent = '0';
      calc();
    });
  }
})();

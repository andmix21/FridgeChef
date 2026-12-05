$(function () {
  var LS = window.localStorage;
  function get(k, d) { try { return JSON.parse(LS.getItem(k)) || d; } catch (e) { return d; } }
  function set(k, v) { try { LS.setItem(k, JSON.stringify(v)); } catch (e) {} }
  var user = get('fc_user', null), favs = get('fc_fav', []);

  $('#navToggle').on('click', function () { $(this).attr('aria-expanded', $('#mainNav').toggleClass('open').hasClass('open')); });
  if (user) { $('#loginLink').text(user).attr('href', $('#loginLink').attr('href').replace('auth.html', 'profile.html')); }
  var guard = $('main').data('guard');
  if (guard && (!user || (guard === 'admin' && user !== 'admin'))) {
    $('main').html('<div class="alert alert-error alert-show" role="alert"><strong>Доступ закрыт.</strong> ' + (user ? 'Раздел только для администратора: войдите с логином admin.' : 'Раздел доступен только авторизованным пользователям.') + '</div><p><a class="btn btn-primary" href="auth.html">Войти</a></p>');
  }

  // ---- Подбор рецептов ----
  var $grid = $('#recipeGrid');
  function filterRecipes() {
    var sel = $('.chip input:checked').map(function () { return this.value; }).get();
    var q = $.trim($('#q').val()).toLowerCase(), n = 0, rows = [];
    $grid.children().each(function () {
      var $c = $(this), ing = String($c.data('ing')).split(','), title = String($c.data('title')).toLowerCase();
      var miss = $.grep(ing, function (i) { return $.inArray(i, sel) < 0; });
      var hit = ing.length - miss.length, pct = Math.round(hit / ing.length * 100);
      var ok = (!q || title.indexOf(q) > -1 || ing.join(' ').indexOf(q) > -1) && (!sel.length || hit > 0) && (!$('#cat').val() || $c.data('cat') === $('#cat').val()) && (!$('#full').is(':checked') || !sel.length || !miss.length);
      $c.toggle(ok); $c.data('pct', sel.length ? pct : 0);
      var $b = $c.find('.match').removeClass('badge-ok badge-warn badge-neutral');
      if (!sel.length) { $b.text('В базе рецептов').addClass('badge-neutral'); $c.find('.miss').hide(); }
      else { $b.text('Совпадение ' + pct + '%').addClass(miss.length ? 'badge-warn' : 'badge-ok');
        $c.find('.miss').text(miss.length ? 'Докупить: ' + miss.join(', ') : '').toggle(miss.length > 0); }
      if (ok) { n++; } rows.push($c);
    });
    var s = $('#sort').val();
    rows.sort(function (a, b) {
      if (s === 'time') { return a.data('min') - b.data('min'); }
      if (s === 'name') { return String(a.data('title')).localeCompare(String(b.data('title')), 'ru'); }
      return b.data('pct') - a.data('pct');
    });
    $grid.append(rows);
    $('#count').text('(' + n + ')'); $('#empty').prop('hidden', n > 0); $('#selCount').text(sel.length);
  }
  if ($grid.length) {
    $.each(get('fc_sel', []), function (i, v) { $('.chip input[value="' + v + '"]').prop('checked', true); });
    filterRecipes();
  }
  $('.chip input, #sort, #cat, #full').on('change', function () {
    set('fc_sel', $('.chip input:checked').map(function () { return this.value; }).get()); filterRecipes();
  });
  $('#q').on('input', filterRecipes);
  $('#reset').on('click', function () { $('.chip input').prop('checked', false); $('#q').val(''); $('#cat').val(''); $('#full').prop('checked', false); set('fc_sel', []); filterRecipes(); });
  $('.card .fav').each(function () { $(this).attr('aria-pressed', $.inArray($(this).closest('.card').data('id'), favs) > -1); })
    .on('click', function () {
      var id = $(this).closest('.card').data('id'), i = $.inArray(id, favs);
      if (i > -1) { favs.splice(i, 1); } else { favs.push(id); }
      set('fc_fav', favs); $(this).attr('aria-pressed', i < 0);
    });
  $('#userQ').on('input', function () {
    var q = $.trim($(this).val()).toLowerCase();
    $('#userGrid .card').each(function () { $(this).toggle(String($(this).data('title')).indexOf(q) > -1); });
  });

  // ---- Калькулятор расходов прототипа ----
  function updateCalculator() {
    var domain = Number($('#calcDomain').val() || 0), hosting = Number($('#calcHosting').val() || 0), support = Number($('#calcSupport').val() || 0) * 12;
    var year = domain + hosting + support;
    if ($('#calcYear').length) {
      $('#calcYear').text(year.toLocaleString('ru-RU') + ' ₽/год');
      $('#calcMonth').text(Math.round(year / 12).toLocaleString('ru-RU') + ' ₽/мес.');
    }
  }
  $('#calcDomain, #calcHosting, #calcSupport').on('input change', updateCalculator);
  updateCalculator();

  // ---- Валидация форм ----
  function bad(el) {
    var $e = $(el), v = $.trim($e.val()), min = +$e.attr('minlength') || 0;
    if ($e.prop('required') && !v) { return 'Заполните поле'; }
    if (v && min && v.length < min) { return 'Минимум символов: ' + min; }
    if (v && $e.attr('type') === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) { return 'Введите корректный e-mail'; }
    return '';
  }
  function show($el, t, type) { $el.removeClass('alert-error alert-success').addClass('alert-show alert-' + type).text(t); }
  $('form[data-form]').on('submit', function (e) {
    e.preventDefault();
    var $f = $(this), ok = true, kind = $f.data('form'), $a = $f.closest('.panel').find('.alert');
    $f.find('.form-control').each(function () {
      var m = bad(this); $(this).closest('.form-group').toggleClass('invalid', !!m).find('.err').text(m); if (m) { ok = false; }
    });
    if (!ok) { show($a, 'Исправьте ошибки в форме.', 'error'); return; }
    if (kind === 'login' || kind === 'register') {
      var name = $.trim($f.find('input').first().val()); set('fc_user', name);
      show($a, 'Готово! Перенаправляем в личный кабинет...', 'success');
      setTimeout(function () { window.location.href = 'profile.html'; }, 800);
    } else if (kind === 'contact') { show($a, 'Сообщение отправлено. Спасибо!', 'success'); this.reset(); }
    else {
      var my = get('fc_my', []); my.push({ t: $.trim($('#recTitle').val()), c: $('#recCategory').val(), q: $('#recQuick').is(':checked') });
      set('fc_my', my); show($a, 'Рецепт «' + $.trim($('#recTitle').val()) + '» сохранён локально и появится в личном кабинете.', 'success'); this.reset();
    }
  });
  $('#recipeForm').on('input change', function () {
    $('#pvTitle').text($.trim($('#recTitle').val()) || 'Название блюда'); $('#pvCat').text($('#recCategory').val());
    $('#pvMeta').text($('#recQuick').is(':checked') ? 'Экспресс (до 20 мин)' : 'Стандартное время');
    $('#pvIng').text($.trim($('#recIng').val()) || 'Ингредиенты появятся здесь');
  });

  // ---- Админка: подтверждение удаления ----
  var $row = null;
  $('.js-del').on('click', function () { $row = $(this).closest('tr'); $('#mText').text('«' + $(this).data('name') + '» будет удалён без возможности восстановления.'); $('#modal').prop('hidden', false); $('#mNo').focus(); });
  $('#mNo').on('click', function () { $('#modal').prop('hidden', true); });
  $('#mOk').on('click', function () { $row.fadeOut(200, function () { $(this).remove(); }); $('#modal').prop('hidden', true); });
  $(document).on('keydown', function (e) { if (e.which === 27) { $('#modal').prop('hidden', true); } });

  // ---- FAQ (без JS ответы остаются открытыми) ----
  $('.faq-a').hide(); $('.faq-q').attr('aria-expanded', 'false').on('click', function () {
    var open = $(this).attr('aria-expanded') === 'true'; $(this).attr('aria-expanded', !open).next().slideToggle(150);
  });

  // ---- Профиль ----
  if ($('#profileUsername').length) {
    if (user) { $('#profileUsername').text(user); }
    $.each(get('fc_my', []), function (i, r) { $('#myList').append($('<li>').text(r.t + ' — ' + r.c + (r.q ? ' (экспресс)' : ''))); $('#myEmpty').hide(); });
    $('#favList li').each(function () { if ($.inArray($(this).data('id'), favs) > -1) { $(this).prop('hidden', false); $('#favEmpty').hide(); } });
  }
  $('#logoutBtn').on('click', function () { try { LS.removeItem('fc_user'); } catch (e) {} });
});

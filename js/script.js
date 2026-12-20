document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.ph').forEach(function (box) {
    var img = box.querySelector('img');
    function mark() { box.classList.add('is-empty'); }
    if (img.complete && img.naturalWidth === 0) mark();
    img.addEventListener('error', mark);
  });

  var links = document.querySelectorAll('.menu__item > a');
  var map = {};
  links.forEach(function (a) { map[a.getAttribute('href')] = a.parentElement; });

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) { a.parentElement.classList.remove('is-active'); });
        var li = map['#' + e.target.id];
        if (li) li.classList.add('is-active');
      });
    }, { rootMargin: '-40% 0px -55% 0px' });

    ['about', 'program', 'doctors', 'reviews', 'contacts'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) io.observe(el);
    });
  }

  document.querySelectorAll('.menu__item--drop > a').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (window.matchMedia('(hover: none)').matches) {
        e.preventDefault();
        a.parentElement.classList.toggle('is-open');
      }
    });
  });

  var toggle = document.querySelector('[data-toggle]');
  if (toggle) toggle.addEventListener('click', function (e) {
    e.preventDefault();
    var box = document.getElementById(toggle.dataset.toggle);
    box.hidden = !box.hidden;
    toggle.textContent = box.hidden ? 'Посмотреть полный перечень' : 'Скрыть перечень';
  });

  var modal = document.getElementById('modal');
  var form = document.getElementById('order-form');
  var msg = form.querySelector('.modal__msg');

  function openModal(e) { e.preventDefault(); modal.hidden = false; form.name.focus(); }
  function closeModal() { modal.hidden = true; }

  document.querySelectorAll('[data-modal-open]').forEach(function (b) { b.addEventListener('click', openModal); });
  modal.querySelector('.modal__close').addEventListener('click', closeModal);
  modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });

  function validate(f, out) {
    var okName = f.name.value.trim().length >= 2;
    var okPhone = /^[+\d][\d\s()\-]{9,}$/.test(f.phone.value.trim());
    f.name.classList.toggle('is-bad', !okName);
    f.phone.classList.toggle('is-bad', !okPhone);
    if (!okName || !okPhone) {
      out.textContent = 'Проверьте имя и номер телефона.';
      return;
    }
    out.textContent = 'Спасибо! Мы перезвоним вам в ближайшее время.';
    f.reset();
  }

  form.addEventListener('submit', function (e) { e.preventDefault(); validate(form, msg); });

  var f2 = document.querySelector('.request__form');
  if (f2) f2.addEventListener('submit', function (e) {
    e.preventDefault();
    validate(f2, f2.querySelector('.form-msg'));
  });

  var track = document.querySelector('.slider__track');
  if (track) {
    var dots = document.querySelectorAll('.dot');
    var total = track.children.length, cur = 0;

    function go(n) {
      cur = (n + total) % total;
      track.style.transform = 'translateX(' + (-100 * cur) + '%)';
      dots.forEach(function (d, i) { d.classList.toggle('is-on', i === cur); });
    }

    document.querySelector('.slider__arrow--prev').addEventListener('click', function () { go(cur - 1); });
    document.querySelector('.slider__arrow--next').addEventListener('click', function () { go(cur + 1); });
    dots.forEach(function (d, i) { d.addEventListener('click', function () { go(i); }); });
  }
});
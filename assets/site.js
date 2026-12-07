document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.querySelector('.site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('is-open', !open);
    });
    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) {
        toggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
      }
    });
  }
  var year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();

  var filters = document.querySelectorAll('[data-food-filter]');
  var foodCards = document.querySelectorAll('[data-food-category]');
  filters.forEach(function (button) {
    button.addEventListener('click', function () {
      var selected = button.getAttribute('data-food-filter');
      filters.forEach(function (item) {
        var active = item === button;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      foodCards.forEach(function (card) {
        card.hidden = selected !== 'all' && card.getAttribute('data-food-category') !== selected;
      });
    });
  });
});

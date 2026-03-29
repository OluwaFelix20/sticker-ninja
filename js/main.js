// STICKER NINJA — Utility functions
// Loaded after data.js in <head>, executes before DOMContentLoaded

function showToast(msg) {
  var toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.innerHTML = msg;
  toast.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(function() { toast.classList.remove('show'); }, 3000);
}

window.showToast = showToast;

document.addEventListener('DOMContentLoaded', function() {
  // Nav scroll effect
  var nav = document.getElementById('nav');
  if (nav) {
    window.addEventListener('scroll', function() {
      nav.classList.toggle('scrolled', window.scrollY > 20);
    }, { passive: true });
  }

  // Mobile menu toggle
  var burger = document.getElementById('navBurger');
  var menu = document.getElementById('mobileMenu');
  if (burger && menu) {
    burger.addEventListener('click', function() { menu.classList.toggle('open'); });
    document.addEventListener('click', function(e) {
      if (!burger.contains(e.target) && !menu.contains(e.target)) {
        menu.classList.remove('open');
      }
    });
  }

  // Highlight active nav link based on current page
  var page = location.pathname.split('/').pop().replace('.html', '');
  var el = document.getElementById('nl-' + page);
  if (el) el.style.color = 'var(--orange)';
});

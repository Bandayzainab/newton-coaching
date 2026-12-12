document.addEventListener('DOMContentLoaded', function () {

  /* ===== Branches popup ===== */
  var modal = document.getElementById('nbModal');
  var openBtn = document.getElementById('nbOpen');
  var closeBtn = document.getElementById('nbClose');

  function openModal() {
    if (!modal) return;
    modal.classList.add('open');
    document.body.classList.add('nb-lock');
    if (closeBtn) closeBtn.focus();
  }
  function closeModal() {
    if (!modal) return;
    modal.classList.remove('open');
    document.body.classList.remove('nb-lock');
    if (openBtn) openBtn.focus();
  }

  if (openBtn) openBtn.addEventListener('click', openModal);
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (modal) {
    // click on the dark background closes it
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeModal();
    });
  }
  // Esc key closes it
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeModal();
  });

  /* ===== Footer year: changes "© 2024" to the current year ===== */
  var year = new Date().getFullYear();
  document.querySelectorAll('footer *').forEach(function (el) {
    if (el.childElementCount === 0 && el.textContent.indexOf('© 2024') !== -1) {
      el.textContent = el.textContent.replace('© 2024', '© ' + year);
    }
  });

  /* ===== Faster loading: gallery images load only when scrolled to ===== */
  document.querySelectorAll('#gallery img').forEach(function (img) {
    img.setAttribute('loading', 'lazy');
  });
});

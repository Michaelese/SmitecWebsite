// Smitec Communication - shared scripts
document.addEventListener('DOMContentLoaded', function () {

  /* ============================================================
     DROPDOWN — click + hover to open (desktop)
     ============================================================ */
  const dropdown = document.querySelector('.nav-dropdown');
  const dropdownBtn = document.querySelector('.nav-dropdown-btn');

  if (dropdown && dropdownBtn) {
    // Click toggle
    dropdownBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      dropdown.classList.toggle('open');
    });

    // Hover to open (desktop only — pointer: fine)
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      let hoverTimer;

      dropdown.addEventListener('mouseenter', function () {
        clearTimeout(hoverTimer);
        dropdown.classList.add('open');
      });

      dropdown.addEventListener('mouseleave', function () {
        hoverTimer = setTimeout(() => dropdown.classList.remove('open'), 150);
      });
    }

    // Outside click closes
    document.addEventListener('click', function (e) {
      if (!dropdown.contains(e.target)) dropdown.classList.remove('open');
    });

    // Esc closes
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') dropdown.classList.remove('open');
    });

    // Close after clicking any link
    dropdown.querySelectorAll('.nav-dropdown-content a').forEach(link => {
      link.addEventListener('click', () => dropdown.classList.remove('open'));
    });
  }

  /* ============================================================
     SLIDE-IN SIDEBAR MENU
     ============================================================ */
  const sidebarToggle = document.querySelector('.sidebar-toggle');
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebar-overlay');
  const sidebarClose = document.getElementById('sidebar-close');

  function openSidebar() {
    if (!sidebar || !overlay) return;
    sidebar.classList.add('open');
    overlay.classList.add('open');
    document.body.classList.add('sidebar-open');
  }

  function closeSidebar() {
    if (!sidebar || !overlay) return;
    sidebar.classList.remove('open');
    overlay.classList.remove('open');
    document.body.classList.remove('sidebar-open');
  }

  if (sidebarToggle) sidebarToggle.addEventListener('click', openSidebar);
  if (sidebarClose) sidebarClose.addEventListener('click', closeSidebar);
  if (overlay) overlay.addEventListener('click', closeSidebar);

  // Esc closes sidebar
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeSidebar();
  });

  // Close sidebar on link click
  if (sidebar) {
    sidebar.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeSidebar);
    });
  }

  /* ============================================================
     GALLERY LIGHTBOX (unchanged)
     ============================================================ */
  const galleryImages = document.querySelectorAll('.gallery-item img');
  if (galleryImages.length) {
    const lightbox = document.createElement('div');
    lightbox.id = 'lightbox';
    lightbox.style.cssText = `
      position: fixed; inset: 0; background: rgba(0,0,0,0.9);
      display: none; align-items: center; justify-content: center;
      z-index: 9999; cursor: zoom-out; padding: 24px;
    `;
    lightbox.innerHTML = '<img style="max-width: 92%; max-height: 92%; border-radius: 12px; box-shadow: 0 20px 60px rgba(0,0,0,0.5);">';
    document.body.appendChild(lightbox);
    const lightboxImg = lightbox.querySelector('img');

    galleryImages.forEach(img => {
      img.style.cursor = 'zoom-in';
      img.addEventListener('click', () => {
        lightboxImg.src = img.src;
        lightbox.style.display = 'flex';
      });
    });

    lightbox.addEventListener('click', () => lightbox.style.display = 'none');
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') lightbox.style.display = 'none';
    });
  }

});

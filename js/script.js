// Smitec Communication - shared scripts
document.addEventListener('DOMContentLoaded', function () {

  // ----- Dropdown navigation -----
  const dropdown = document.querySelector('.nav-dropdown');
  const btn = document.querySelector('.nav-dropdown-btn');

  if (dropdown && btn) {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      dropdown.classList.toggle('open');
    });

    // Close when clicking outside
    document.addEventListener('click', function () {
      dropdown.classList.remove('open');
    });

    // Close on Escape key
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') dropdown.classList.remove('open');
    });

    // Close after clicking a link
    dropdown.querySelectorAll('.nav-dropdown-content a').forEach(link => {
      link.addEventListener('click', () => dropdown.classList.remove('open'));
    });
  }

  // ----- Gallery lightbox (if on gallery page) -----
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

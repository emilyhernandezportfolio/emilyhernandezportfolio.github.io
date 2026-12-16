(() => {
  const menu = document.querySelector('.menu-toggle');
  const nav = document.getElementById('site-nav');
  function menuOpen(open) {
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  }
  menu.addEventListener('click', () => menuOpen(menu.getAttribute('aria-expanded') !== 'true'));
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => menuOpen(false)));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      menuOpen(false); menu.focus();
    }
  });

  // Keep the visitor's audio focused on the sample they chose.
  const creatorVideos = [...document.querySelectorAll('[data-creator-video]')];
  creatorVideos.forEach(video => video.addEventListener('play', () => {
    creatorVideos.forEach(other => { if (other !== video) other.pause(); });
  }));
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) creatorVideos.forEach(video => video.pause());
  });

  if (navigator.clipboard?.writeText) {
    document.querySelectorAll('[data-copy]').forEach(button => {
      button.hidden = false;
      const status = button.parentElement.querySelector('[data-copy-status]');
      button.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(button.dataset.copy);
          button.textContent = 'Copied';
          status.textContent = 'Email address copied.';
        } catch {
          button.textContent = 'Copy unavailable';
          status.textContent = 'Select the email address to copy it manually.';
        }
      });
    });
  }

  // Keep links shared from the previous portfolio versions useful.
  if (location.pathname === '/') {
    const aliases = {
      '#about': '/about/', '#resume': '/resume/', '#experience': '/resume/#experience',
      '#project/beauty': '/work/skinaid/', '#project/fitness': '/#work',
      '#project/lifestyle': '/#work', '#home': '/'
    };
    if (Object.hasOwn(aliases, location.hash)) location.replace(aliases[location.hash]);
  }

  const lightbox = document.getElementById('lightbox');
  const photos = [...document.querySelectorAll('[data-gallery]')];
  if (!lightbox || typeof lightbox.showModal !== 'function') return;
  let current = 0;
  let opener;
  function show(index) {
    current = (index + photos.length) % photos.length;
    const slide = photos[current];
    const photo = lightbox.querySelector('img');
    photo.src = slide.href;
    photo.alt = slide.querySelector('img').alt;
    lightbox.querySelector('#lightbox-caption').textContent = slide.dataset.caption;
    lightbox.querySelector('[data-counter]').textContent = String(current + 1) + ' / ' + photos.length;
  }
  photos.forEach((photo, index) => photo.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    opener = photo;
    show(index);
    lightbox.showModal();
  }));
  lightbox.querySelector('[data-close]').addEventListener('click', () => lightbox.close());
  lightbox.querySelector('[data-prev]').addEventListener('click', () => show(current - 1));
  lightbox.querySelector('[data-next]').addEventListener('click', () => show(current + 1));
  lightbox.addEventListener('close', () => opener?.focus());
  lightbox.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      show(current + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  lightbox.addEventListener('click', event => { if (event.target === lightbox) lightbox.close(); });
})();

(() => {
  const viewer = document.querySelector('#signage-viewer');
  if (!viewer || typeof viewer.showModal !== 'function') return;
  const image = viewer.querySelector('.signage-full-image');
  const title = viewer.querySelector('#signage-viewer-title');
  const close = viewer.querySelector('.signage-close');
  let opener;

  for (const button of document.querySelectorAll('[data-signage-open]')) {
    button.addEventListener('click', () => {
      const preview = button.querySelector('img');
      image.src = preview.currentSrc || preview.src;
      image.alt = preview.alt;
      title.textContent = button.dataset.signageTitle;
      opener = button;
      viewer.showModal();
      document.documentElement.classList.add('signage-viewer-open');
      close.focus({ preventScroll: true });
    });
  }

  close.addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener('keydown', event => event.stopPropagation());
  viewer.addEventListener('close', () => {
    document.documentElement.classList.remove('signage-viewer-open');
    opener?.focus({ preventScroll: true });
  });
  addEventListener('beforeprint', () => {
    if (viewer.open) viewer.close();
  });
})();

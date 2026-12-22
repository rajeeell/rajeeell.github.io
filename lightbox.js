// Opens paper figures in an overlay on the same page.
// Without JavaScript, the links still open the image file.
(() => {
  const links = document.querySelectorAll('.article-figure a, .research-figure a');
  if (!links.length || !window.HTMLDialogElement) return;

  const dialog = document.createElement('dialog');
  dialog.className = 'lightbox';
  dialog.innerHTML = '<button type="button" class="lightbox-close" aria-label="Close image">&times;</button><img alt="">';
  document.body.append(dialog);
  const image = dialog.querySelector('img');

  links.forEach((link) => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', (event) => {
      // Let Ctrl/Cmd/Shift-click open a new tab or window as usual.
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const thumb = link.querySelector('img');
      const width = Number(thumb.getAttribute('width'));
      const height = Number(thumb.getAttribute('height'));
      image.src = link.href;
      image.alt = thumb.alt;
      image.width = width;
      image.height = height;
      image.style.setProperty('--w', width);
      image.style.setProperty('--h', height);
      dialog.setAttribute('aria-label', thumb.alt);
      // Hold the scrollbar's space so the page doesn't shift behind the overlay.
      const root = document.documentElement;
      root.style.setProperty('--scrollbar', `${window.innerWidth - root.clientWidth}px`);
      dialog.showModal();
    });
  });

  // Anything except the image closes it. Escape is handled by <dialog>.
  dialog.addEventListener('click', (event) => {
    if (event.target !== image) dialog.close();
  });
})();

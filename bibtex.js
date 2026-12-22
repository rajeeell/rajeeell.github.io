// "Copy BibTeX" links: copy the .bib file's text to the clipboard.
// Without JavaScript or clipboard access, the link opens the file instead.
(() => {
  if (!navigator.clipboard) return;

  document.querySelectorAll('.copy-bib').forEach((link) => {
    const label = link.textContent;
    let entry;
    let timer;
    link.setAttribute('role', 'button');
    // Load early: Safari only allows copying straight from the click.
    fetch(link.href)
      .then((response) => (response.ok ? response.text() : undefined))
      .then((text) => { entry = text; })
      .catch(() => {});

    link.addEventListener('click', async (event) => {
      if (!entry || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      try {
        await navigator.clipboard.writeText(entry);
      } catch {
        window.location.href = link.href;
        return;
      }
      link.textContent = 'Copied';
      clearTimeout(timer);
      timer = setTimeout(() => { link.textContent = label; }, 2000);
    });
    link.addEventListener('keydown', (event) => {
      if (event.key === ' ') { event.preventDefault(); link.click(); }
    });
    link.setAttribute('aria-live', 'polite');
  });
})();

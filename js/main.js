/**
 * Portfolio · Carlos Rojas Sánchez
 * JavaScript solo para detalles. La página funciona entera sin él:
 * el menú se muestra abierto, la galería enlaza a las imágenes grandes
 * y el email sigue siendo un enlace mailto.
 * (La clase .js se añade en un script inline del <head> para evitar parpadeos.)
 */

document.addEventListener('DOMContentLoaded', () => {
  initMenu();
  initGallery();
  initCopyEmail();
});

/* ---------- Menú en móvil ---------- */
function initMenu() {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('menu');
  if (!toggle || !nav) return;

  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  };

  toggle.addEventListener('click', () => {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  // Cerrar al elegir una sección o al pulsar Escape
  nav.addEventListener('click', (e) => {
    if (e.target.closest('a')) setOpen(false);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });
}

/* ---------- Galería: «ver más» y visor ---------- */
function initGallery() {
  const gallery = document.querySelector('[data-gallery]');
  if (!gallery) return;

  // Los trabajos extra se ocultan solo si hay JS para volver a mostrarlos
  const extras = gallery.querySelectorAll('[data-extra]');
  const moreBtn = document.querySelector('[data-gallery-more]');
  if (extras.length && moreBtn) {
    extras.forEach((item) => { item.hidden = true; });
    moreBtn.hidden = false;
    moreBtn.addEventListener('click', () => {
      extras.forEach((item) => { item.hidden = false; });
      moreBtn.remove();
      extras[0].querySelector('a')?.focus();
    });
  }

  const dialog = document.querySelector('.lightbox');
  if (!dialog || typeof dialog.showModal !== 'function') return;

  const img = dialog.querySelector('.lightbox__img');
  const caption = dialog.querySelector('.lightbox__cap');

  gallery.addEventListener('click', (e) => {
    const link = e.target.closest('.work__link');
    if (!link || link.hasAttribute('data-internal')) return;

    e.preventDefault();
    const thumb = link.querySelector('img');
    img.src = link.href;
    img.alt = thumb?.alt ?? '';
    caption.textContent = link.dataset.caption ?? '';
    dialog.showModal();
  });

  // Clic fuera de la imagen (en el fondo) cierra el visor
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });

  dialog.addEventListener('close', () => {
    img.src = 'data:,';
  });
}

/* ---------- Copiar email ---------- */
function initCopyEmail() {
  const btn = document.querySelector('[data-copy]');
  const status = document.querySelector('.copy-status');
  if (!btn || !navigator.clipboard) return;

  btn.hidden = false;
  let timer;

  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      status.textContent = 'Copiado';
    } catch {
      status.textContent = 'No se ha podido copiar';
    }
    clearTimeout(timer);
    timer = setTimeout(() => { status.textContent = ''; }, 2500);
  });
}

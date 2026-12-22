// Navbar bersama untuk ketiga varian: menu di HP, tanda bagian yang sedang dibaca, bayangan saat digulir.
(() => {
  const btn = document.querySelector('.menu-btn');
  const menu = document.getElementById('menu');
  if (!btn || !menu) return;
  const bar = menu.closest('header, .navbar');
  const label = btn.querySelector('.menu-label');

  const setOpen = open => {
    btn.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('open', open);
    label.textContent = open ? 'Tutup' : 'Menu';
  };
  btn.addEventListener('click', () => setOpen(btn.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', e => { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('click', e => { if (!bar.contains(e.target)) setOpen(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { setOpen(false); btn.focus(); }
  });

  const links = [...menu.querySelectorAll('a[href^="#"]')];
  const mark = id => links.forEach(a => a.hash === '#' + id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));

  const spy = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) mark(e.target.id); }),
    { rootMargin: '-40% 0px -55% 0px' });
  links.forEach(a => { const s = document.querySelector(a.hash); if (s) spy.observe(s); });

  const footerId = document.querySelector('footer[id]')?.id;
  const onScroll = () => {
    bar.classList.toggle('scrolled', scrollY > 8);
    if (scrollY < 40) mark(null);
    // Bagian terakhir (kontak di footer) tidak pernah sampai tengah layar, jadi ditandai saat halaman habis.
    else if (footerId && innerHeight + scrollY >= document.documentElement.scrollHeight - 4) mark(footerId);
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Varian Klasik: kepala laman tinggi, jadi nama sekolah kecil muncul di navbar setelah kepala laman lewat.
  const masthead = document.querySelector('.masthead');
  if (masthead) new IntersectionObserver(([e]) => bar.classList.toggle('stuck', !e.isIntersecting)).observe(masthead);
})();

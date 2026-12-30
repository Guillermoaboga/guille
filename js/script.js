const NUMERO = '573028467577';

// Menú para celulares
const burger = document.querySelector('.burger');
const menu = document.getElementById('menu');
function cambiarMenu(abrir) {
  menu.classList.toggle('open', abrir);
  burger.setAttribute('aria-expanded', abrir);
  burger.setAttribute('aria-label', abrir ? 'Cerrar menú' : 'Abrir menú');
}
burger.addEventListener('click', () => cambiarMenu(!menu.classList.contains('open')));
menu.addEventListener('click', e => { if (e.target.tagName === 'A') cambiarMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') cambiarMenu(false); });

// Sombra del encabezado al bajar
addEventListener('scroll', () => {
  document.getElementById('top').classList.toggle('scrolled', scrollY > 10);
  const scrollMaximo = document.documentElement.scrollHeight - innerHeight;
  const progreso = scrollMaximo > 0 ? (scrollY / scrollMaximo) * 100 : 0;
  document.querySelector('.scroll-progress').style.width = progreso + '%';
}, { passive: true });

// Aparición de secciones y enlace activo del menú
if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  const aparecer = new IntersectionObserver(entradas => {
    entradas.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        aparecer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => aparecer.observe(el));

  const activo = new IntersectionObserver(entradas => {
    entradas.forEach(e => {
      if (!e.isIntersecting) return;
      menu.querySelectorAll('a').forEach(a =>
        a.classList.toggle('active', a.hash === '#' + e.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('main section').forEach(s => activo.observe(s));
}

// Formulario: envío por WhatsApp
document.getElementById('form').addEventListener('submit', e => {
  e.preventDefault();
  const d = new FormData(e.target);
  const texto = `Hola, doctor Guillermo. Soy ${d.get('nombre').trim()}.\nServicio: ${d.get('servicio')}.\n${d.get('mensaje').trim()}`;
  window.open('https://wa.me/' + NUMERO + '?text=' + encodeURIComponent(texto), '_blank', 'noopener');
});

document.getElementById('year').textContent = new Date().getFullYear();

document.querySelectorAll('details').forEach(detalle => {
  detalle.addEventListener('toggle', () => {
    if (!detalle.open) return;
    document.querySelectorAll('details[open]').forEach(otro => {
      if (otro !== detalle) otro.open = false;
    });
  });
});
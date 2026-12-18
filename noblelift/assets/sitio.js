// Comportamiento compartido: menú móvil, enlaces de WhatsApp/correo y año del pie.
(function () {
  var cfg = window.NOBLELIFT_PE || {};
  var boton = document.querySelector('.boton-menu');
  var menu = document.querySelector('.menu');
  if (boton && menu) {
    boton.addEventListener('click', function () {
      var abierto = menu.classList.toggle('abierto');
      boton.setAttribute('aria-expanded', abierto ? 'true' : 'false');
    });
  }
  function enlaceWhatsApp(texto) {
    return 'https://wa.me/' + (cfg.WHATSAPP || '') + '?text=' + encodeURIComponent(texto || 'Hola, quisiera información sobre equipos Noblelift.');
  }
  window.enlaceWhatsApp = enlaceWhatsApp;
  document.querySelectorAll('[data-whatsapp]').forEach(function (a) {
    a.href = enlaceWhatsApp(a.getAttribute('data-whatsapp'));
    a.target = '_blank';
    a.rel = 'noopener';
  });
  document.querySelectorAll('[data-correo]').forEach(function (a) {
    a.href = 'mailto:' + cfg.CORREO;
    if (!a.textContent.trim()) a.textContent = cfg.CORREO;
  });
  document.querySelectorAll('[data-horario]').forEach(function (el) { el.textContent = cfg.HORARIO; });
  document.querySelectorAll('[data-anio]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();

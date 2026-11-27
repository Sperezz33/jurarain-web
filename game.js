/* Galería de la vista de juego: carrusel con scroll-snap, botones, miniaturas y teclado. */
(function () {
  var gallery = document.querySelector('.gallery');
  if (!gallery) { return; }

  var viewport = gallery.querySelector('.gallery__viewport');
  var slides = gallery.querySelectorAll('.gallery__slide');
  var thumbs = gallery.querySelectorAll('.gallery__thumb');
  var current = gallery.querySelector('.gallery__current');
  var status = gallery.querySelector('.gallery__status');
  var prev = gallery.querySelector('.gallery__nav--prev');
  var next = gallery.querySelector('.gallery__nav--next');
  var total = slides.length;
  var index = 0;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function render(i, announce) {
    index = i;
    current.textContent = String(i + 1);
    thumbs.forEach(function (thumb, n) {
      var active = n === i;
      thumb.classList.toggle('is-active', active);
      thumb.setAttribute('aria-current', String(active));
    });
    if (announce && status) {
      status.textContent = 'Imagen ' + (i + 1) + ' de ' + total + ': ' + slides[i].querySelector('figcaption').textContent + '.';
    }
  }

  function goTo(i, announce) {
    var target = (i + total) % total;
    viewport.scrollTo({
      left: target * viewport.clientWidth,
      behavior: reduceMotion.matches ? 'auto' : 'smooth'
    });
    render(target, announce);
  }

  prev.addEventListener('click', function () { goTo(index - 1, true); });
  next.addEventListener('click', function () { goTo(index + 1, true); });

  thumbs.forEach(function (thumb) {
    thumb.addEventListener('click', function () {
      goTo(Number(thumb.dataset.slide), true);
    });
  });

  viewport.addEventListener('keydown', function (event) {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      goTo(index + 1, true);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goTo(index - 1, true);
    } else if (event.key === 'Home') {
      event.preventDefault();
      goTo(0, true);
    } else if (event.key === 'End') {
      event.preventDefault();
      goTo(total - 1, true);
    }
  });

  /* Sincroniza el estado cuando el usuario desliza con el dedo o el trackpad. */
  var timer;
  viewport.addEventListener('scroll', function () {
    window.clearTimeout(timer);
    timer = window.setTimeout(function () {
      var i = Math.round(viewport.scrollLeft / viewport.clientWidth);
      if (i !== index && i >= 0 && i < total) { render(i, true); }
    }, 90);
  }, { passive: true });

  window.addEventListener('resize', function () {
    viewport.scrollTo({ left: index * viewport.clientWidth, behavior: 'auto' });
  });
})();

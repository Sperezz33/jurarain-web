const pageByKeyword = {
  inicio: 'index.html',
  jurarain: 'index.html',
  nosotros: 'about.html',
  equipo: 'about.html',
  proyectos: 'projects.html',
  juegos: 'projects.html',
  void: 'projects.html',
  tecnologías: 'technologies.html',
  tecnologia: 'technologies.html',
  contacto: 'contact.html',
  correo: 'contact.html',
  sesión: 'login.html',
  login: 'login.html',
};

document.querySelector('#search-form')?.addEventListener('submit', (event) => {
  event.preventDefault();
  const search = document.querySelector('#search');
  const query = search.value.trim().toLowerCase();
  const destination = Object.entries(pageByKeyword).find(([keyword]) =>
    query.includes(keyword),
  )?.[1];

  if (destination) {
    window.location.href = destination;
  } else {
    search.setCustomValidity('Prueba con: proyectos, tecnologías, contacto o nosotros.');
    search.reportValidity();
    search.addEventListener('input', () => search.setCustomValidity(''), { once: true });
  }
});

document.querySelector('#contact-form')?.addEventListener('submit', (event) => {
  event.preventDefault();
  document.querySelector('#contact-feedback').textContent =
    '¡Gracias por escribirnos! Responderemos a tu mensaje muy pronto.';
  event.currentTarget.reset();
});

document.querySelector('#login-form')?.addEventListener('submit', (event) => {
  event.preventDefault();
  document.querySelector('#login-feedback').textContent =
    'El acceso estará disponible próximamente. ¡Gracias por tu interés!';
});

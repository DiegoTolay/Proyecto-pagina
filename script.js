const sections = {
  'btn-inicio': {
  title: '¡Bienvenido a Fundación Museo, Cultura & Afines!',
  body: `
    <p>Selecciona una opción en el menú lateral para empezar a explorar.</p>
  `
},
  'btn-catalogo': {
    title: 'Catálogo de Obras',
    body: `
      <p>Aquí podrás explorar obras destacadas de nuestra colección.</p>
      <ul>
        <li>Pinturas</li>
        <li>Esculturas</li>
        <li>Arte contemporáneo</li>
        <li>Patrimonio histórico</li>
      </ul>
    `
  },
  'btn-recorrido': {
    title: 'Recorrido Virtual',
    body: `
      <p>Próximamente podrás recorrer nuestras salas en formato virtual 360°.</p>
      <p>Estamos preparando una experiencia inmersiva para nuestros visitantes.</p>
    `
  },
  'btn-info': {
    title: 'Información',
    body: `
      <p>Somos una fundación dedicada a la preservación, difusión y valoración del arte y la cultura.</p>
      <p>Pronto encontrarás datos sobre horarios, contactos y sedes.</p>
    `
  },
  'btn-eventos': {
    title: 'Eventos',
    body: `
      <p>Próximos eventos culturales:</p>
      <ul>
        <li>Inauguración de exposición de arte moderno</li>
        <li>Conferencia sobre patrimonio histórico</li>
        <li>Charlas con artistas locales</li>
      </ul>
    `
  },
  'btn-capacitaciones': {
    title: 'Capacitaciones',
    body: `
      <p>Programas educativos en desarrollo:</p>
      <ul>
        <li>Talleres de arte para niños</li>
        <li>Cursos de historia del arte</li>
        <li>Seminarios para docentes y guías culturales</li>
      </ul>
    `
  },
  'btn-noticias': {
    title: 'Noticias',
    body: `
      <p>Últimas novedades de la Fundación:</p>
      <article>
        <h4>Nueva exposición en preparación</h4>
        <p>Se está organizando una muestra interdisciplinaria con artistas regionales.</p>
      </article>
      <article>
        <h4>Convenio con instituciones culturales</h4>
        <p>Se estableció una colaboración para promover proyectos educativos.</p>
      </article>
    `
  }
};

const main = document.getElementById('contenido-principal');

function renderSection(key) {
  const data = sections[key];
  if (!data) return;
  main.innerHTML = `
    <h2>${data.title}</h2>
    ${data.body}
  `;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Conectar cada botón con su sección
Object.keys(sections).forEach(id => {
  const el = document.getElementById(id);
  if (el) {
    el.addEventListener('click', () => renderSection(id));
  }
});
// Mostrar/Ocultar menú en móviles
const menuBtn = document.getElementById('menu-toggle-btn');
const menu = document.getElementById('menu-derecho');

if (menuBtn && menu) {
  menuBtn.addEventListener('click', () => {
    menu.classList.toggle('show');
  });
}

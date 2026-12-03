(() => {
  document.body.classList.add('js-on');
  const menu = document.querySelector('.menu-toggle');
  const nav = document.getElementById('main-nav');
  if (menu && nav) {
    menu.addEventListener('click', () => {
      const open = menu.getAttribute('aria-expanded') !== 'true';
      menu.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
    });
  }
  const diagram = document.getElementById('trama-diagram');
  const captions = {
    all: 'Las relaciones importan tanto como los elementos que conectan.',
    practicas: 'Prácticas: recorridos, saberes, trabajo y aprendizaje situado.',
    materiales: 'Materiales: circulación, infraestructura y condiciones ambientales.',
    instituciones: 'Instituciones: coordinación, acuerdos, normas y recursos.'
  };
  if (diagram) {
    document.querySelectorAll('button[data-layer]').forEach(button => {
      button.addEventListener('click', () => {
        const layer = button.dataset.layer;
        diagram.dataset.layer = layer;
        document.querySelectorAll('button[data-layer]').forEach(el => {
          const active = el === button;
          el.classList.toggle('active', active);
          el.setAttribute('aria-pressed', String(active));
        });
        const note = document.getElementById('layer-caption');
        if (note) note.textContent = captions[layer];
      });
    });
  }
  const filterButtons = document.querySelectorAll('[data-country]');
  if (filterButtons.length) {
    filterButtons.forEach(button => button.addEventListener('click', () => {
      const country = button.dataset.country;
      filterButtons.forEach(b => {
        const yes = button === b;
        b.classList.toggle('active', yes);
        b.setAttribute('aria-pressed', String(yes));
      });
      document.querySelectorAll('[data-case-country]').forEach(row => {
        row.hidden = country !== 'Todos' && row.dataset.caseCountry !== country;
      });
    }));
  }
  const sections = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const o = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          o.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -30px 0px', threshold: .08 });
    sections.forEach(section => o.observe(section));
  } else {
    sections.forEach(section => section.classList.add('visible'));
  }
})();

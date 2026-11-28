(() => {
  const root = document.documentElement;
  const menu = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('#navigation');
  const closeMenu = () => { menu.setAttribute('aria-expanded', 'false'); navigation.classList.remove('is-open'); };
  menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open)); navigation.classList.toggle('is-open', open);
  });
  navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('click', event => { if (!event.target.closest('.site-header')) closeMenu(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') { closeMenu(); menu.focus(); } });
  root.classList.add('enhanced');
  const projects = {
    c2m: {
      title: 'C2M SAV', context: 'Stage professionnel · C2M System · 22 juin – 5 août 2026',
      description: 'Une application web pour centraliser le service après-vente et le support technique, depuis le ticket d’assistance jusqu’au rapport d’intervention.',
      role: 'Mon rôle : conception et développement de la solution pendant mon stage de première année de BTS DAI.',
      stack: 'Laravel 12 · PHP 8.3+ · MySQL · Bootstrap 5 · Blade · DomPDF · Git/GitHub',
      features: ['Gestion des tickets d’assistance et affectation des techniciens.', 'Suivi des interventions et tableau de bord analytique.', 'Génération de rapports PDF dynamiques.', 'Soutenance de stage validée au Centre BTS El Kendi.'],
      source: 'https://www.linkedin.com/feed/update/urn:li:activity:7518019425040506880/', sourceLabel: 'Lire la présentation sur LinkedIn',
      images: [
        { src: 'assets/c2m-dashboard.webp', caption: 'Tableau de bord', alt: 'Tableau de bord C2M SAV présentant les tickets, les statistiques et les interventions.' },
        { src: 'assets/c2m-login.webp', caption: 'Connexion', alt: 'Écran de connexion de l’application C2M System SAV.' },
        { src: 'assets/stage-presentation.webp', caption: 'Soutenance', alt: 'Sallaheddine Boudellah lors de la soutenance de son stage.' },
        { src: 'assets/stage-report.webp', caption: 'Rapport de stage', alt: 'Compte rendu de stage C2M SAV, effectué du 22 juin au 5 août 2026.' }
      ]
    },
    servica: {
      title: 'Servica', context: 'Projet personnel · Plateforme freelance pour étudiants',
      description: 'Une plateforme de services qui connecte les talents étudiants à leurs clients, avec des espaces adaptés aux différents rôles et une validation du statut étudiant.',
      role: 'Mon rôle : conception et développement du projet, de la base de données à l’interface, avec une architecture MVC en PHP.',
      stack: 'PHP · Architecture MVC · MySQL · JavaScript · HTML/CSS · Bootstrap',
      features: ['Authentification et gestion des accès par rôle.', 'Validation des profils étudiants.', 'Recherche de services et interface d’administration.'],
      source: 'https://github.com/sallaheddine/Servica', sourceLabel: 'Consulter le dépôt GitHub',
      images: [
        { src: 'assets/servica-home.webp', caption: 'Page d’accueil', alt: 'Accueil de Servica avec la recherche de services et les offres destinées aux étudiants.' },
        { src: 'assets/servica-login.webp', caption: 'Connexion', alt: 'Écran de connexion à l’espace Servica.' }
      ]
    },
    verdant: {
      title: 'Verdant Chain', context: 'Concept étudiant · Travail en binôme',
      description: 'Un concept de logiciel associant intelligence artificielle et développement durable, pensé pour explorer des chaînes d’approvisionnement plus responsables. Les chiffres présentés dans la maquette sont des projections du concept.',
      role: 'Mon rôle : travail en binôme sur le concept étudiant et sa présentation.',
      stack: 'Concept logiciel · Développement durable · Intelligence artificielle · Travail en équipe',
      features: ['Conception d’une proposition de solution autour du développement durable.', 'Présentation du concept et de son interface web.', 'Collaboration et présentation du projet en binôme.'],
      source: 'https://github.com/sallaheddine/verdaint-chain', sourceLabel: 'Consulter le dépôt GitHub',
      images: [
        { src: 'assets/verdant-home.webp', caption: 'Présentation du concept', alt: 'Interface de présentation du concept étudiant Verdant Chain.' },
        { src: 'assets/verdant-team.webp', caption: 'Présentation en binôme', alt: 'Sallaheddine et son coéquipier lors de la présentation de Verdant Chain.' }
      ]
    }
  };
  const dialog = document.querySelector('#project-dialog');
  const galleryImage = document.querySelector('#gallery-image');
  const galleryCaption = document.querySelector('#gallery-caption');
  const thumbnails = document.querySelector('.gallery-thumbnails');
  let activeProject, opener;
  let activeImage = 0;
  const showImage = index => {
    activeImage = (index + activeProject.images.length) % activeProject.images.length;
    const image = activeProject.images[activeImage];
    galleryImage.src = image.src; galleryImage.alt = image.alt;
    galleryCaption.textContent = `${image.caption} · ${activeImage + 1}/${activeProject.images.length}`;
    document.querySelector('#gallery-full').href = image.src;
    thumbnails.querySelectorAll('button').forEach((button, i) => button.setAttribute('aria-current', String(i === activeImage)));
  };
  document.querySelectorAll('.project-open').forEach(link => link.addEventListener('click', event => {
    if (typeof dialog.showModal !== 'function') return;
    const project = projects[link.dataset.project]; if (!project) return;
    event.preventDefault(); opener = link; activeProject = project;
    document.querySelector('#dialog-title').textContent = project.title;
    document.querySelector('#dialog-context').textContent = project.context;
    document.querySelector('#dialog-description').textContent = project.description;
    document.querySelector('#dialog-role').textContent = project.role;
    document.querySelector('#dialog-stack').textContent = project.stack;
    const source = document.querySelector('#dialog-source'); source.href = project.source; source.firstChild.textContent = project.sourceLabel;
    document.querySelector('#dialog-features').replaceChildren(...project.features.map(text => { const li = document.createElement('li'); li.textContent = text; return li; }));
    thumbnails.replaceChildren(...project.images.map((image, index) => {
      const button = document.createElement('button'); button.type = 'button'; button.className = 'gallery-thumb'; button.setAttribute('aria-label', image.caption); button.title = image.caption;
      const preview = document.createElement('img'); preview.src = image.src; preview.alt = '';
      const label = document.createElement('span'); label.textContent = image.caption;
      button.append(preview, label); button.addEventListener('click', () => showImage(index)); return button;
    }));
    showImage(Number(link.dataset.image) || 0); dialog.showModal(); dialog.scrollTop = 0; root.classList.add('modal-open');
  }));
  document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => { root.classList.remove('modal-open'); opener?.focus({ preventScroll: true }); });
  document.querySelector('#gallery-previous').addEventListener('click', () => showImage(activeImage - 1));
  document.querySelector('#gallery-next').addEventListener('click', () => showImage(activeImage + 1));
  dialog.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'ArrowLeft') { event.preventDefault(); showImage(activeImage - 1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); showImage(activeImage + 1); }
  });
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if ('IntersectionObserver' in window) {
    const sections = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) navigation.querySelectorAll('a').forEach(link => link.classList.toggle('active', link.hash === '#' + entry.target.id));
    }), { rootMargin: '-15% 0px -60% 0px' });
    document.querySelectorAll('main > section[id]').forEach(section => sections.observe(section));
    if (!reducedMotion.matches) {
      const reveals = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); reveals.unobserve(entry.target); } }), { threshold: 0.06 });
      document.querySelectorAll('.reveal').forEach(element => reveals.observe(element)); root.classList.add('motion-ready');
      reducedMotion.addEventListener('change', () => { if (reducedMotion.matches) { root.classList.remove('motion-ready'); reveals.disconnect(); } });
    }
  }
})();

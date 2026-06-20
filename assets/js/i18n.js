/* ============================================================
   i18n.js — ES / EN bilingual support
   Diccionario completo del portafolio de Franco Cerda
   ============================================================ */

const I18N = {
  es: {
    /* Navbar */
    'nav.about':      'Sobre Mí',
    'nav.experience': 'Experiencia',
    'nav.research':   'Research',
    'nav.projects':   'Proyectos',
    'nav.skills':     'Habilidades',
    'nav.contact':    'Contacto',
    'nav.cv':         'CV',
    'lang.toggle':    'EN',

    /* Hero */
    'hero.greeting':    'Hola, soy',
    'hero.description': '5.º año de <strong>Ingeniería Civil Informática</strong> y Magíster en la UTFSM, Valparaíso. Especializado en <strong>Deep Learning</strong>, Machine Learning e IA aplicada a la ciencia.',
    'hero.cta.projects': 'Ver Proyectos',
    'hero.cta.contact':  'Contactar',
    'hero.scroll':       'Explorar',

    'hero.role.1': 'Ingeniero Civil Informático',
    'hero.role.2': 'Magíster en curso',
    'hero.role.3': 'Investigador IA',

    /* About */
    'about.label':  '01. Sobre Mí',
    'about.title':  'Quién soy',
    'about.p1': 'Estudiante de <strong>5.º año de Ingeniería Civil Informática</strong> y actualmente cursando el <strong>Magíster en Ciencias de la Ingeniería Informática</strong> en la Universidad Técnica Federico Santa María (UTFSM), Valparaíso. Me especializo en <strong>Deep Learning</strong> y <strong>Machine Learning</strong>, con experiencia en arquitecturas Transformer, LLMs y redes neuronales profundas usando PyTorch.',
    'about.p2': 'Participo como investigador en el proyecto <strong>Observatorio SWGO</strong> (Southern Wide-field Gamma-ray Observatory) en Chile, aplicando técnicas de Deep Learning para la detección de rayos gamma. También me desempeño como Asistente en el <strong>Laboratorio de Computación (LabComp)</strong>, trabajando en la integración de IA para la automatización de tareas internas.',
    'about.p3': 'Soy Ayudante de <strong>Programación Avanzada</strong> (C y estructuras de datos) en la UTFSM, y realicé mi práctica industrial en el verano 2025-2026 desarrollando soluciones web con React, Node.js y MySQL.',
    'about.interests': 'Áreas de interés',
    'about.stats.year':       '5.º Año',
    'about.stats.year.label': 'ICI + Magíster',
    'about.stats.swgo':       'SWGO',
    'about.stats.swgo.label': 'Investigador',
    'about.stats.langs':      '3',
    'about.stats.langs.label':'Idiomas',

    /* Chips */
    'chip.dl':        'Deep Learning',
    'chip.ml':        'Machine Learning',
    'chip.physics':   'Física & Datos',
    'chip.competitive':'Prog. Competitiva',
    'chip.web':       'Desarrollo Web',
    'chip.homelab':   'Homelab & 3D',
    'chip.ai':        'IA Aplicada',

    /* Experience */
    'exp.label':   '02. Experiencia',
    'exp.title':   'Trayectoria',
    'exp.group.research':   'Investigación',
    'exp.group.labs':       'Laboratorios',
    'exp.group.teaching':   'Ayudantías de Cátedra',
    'exp.group.internship': 'Práctica Industrial',

    /* Research */
    'res.label':   '03. Research & Formación',
    'res.title':   'Investigación',
    'res.featured.title': 'Observatorio SWGO — Colaborador de Investigación',
    'res.featured.org':   'Southern Wide-field Gamma-ray Observatory · Chile · Ene. 2026 – Presente',
    'res.featured.body':  'Aplico técnicas de <strong>Deep Learning</strong> para la detección y clasificación de rayos gamma en datos del observatorio SWGO en Chile. Desarrollo y evalúo arquitecturas de redes neuronales para mejorar la sensibilidad y precisión en la detección de partículas de alta energía.',

    'res.card1.title': 'School on ML in Physics',
    'res.card1.date':  'Verano 2024',
    'res.card1.body':  'Escuela de Machine Learning orientada a aplicaciones en física de partículas y astrofísica.',
    'res.card2.title': 'OCEANS ML School',
    'res.card2.date':  'Primavera 2025',
    'res.card2.body':  'Escuela de Machine Learning con enfoque en modelado de sistemas complejos.',
    'res.card3.title': 'IBM: Docker, Kubernetes & OpenShift',
    'res.card3.date':  '2024',
    'res.card3.body':  'Certificación en contenedores e infraestructura cloud-native de IBM.',
    'res.card4.title': 'Campamento Prog. Competitiva',
    'res.card4.date':  'Invierno 2023',
    'res.card4.body':  'Campamento de Invierno en Programación Competitiva — UTFSM, Valparaíso.',

    /* Projects */
    'proj.label':   '04. Proyectos',
    'proj.title':   'Proyectos Destacados',
    'proj.more':    'Ver más en GitHub',
    'proj.1.title': 'Detector de Imágenes IA (XAI)',
    'proj.1.body':  'Modelo de Machine Learning para clasificar imágenes como reales o generadas por IA, usando IA Explicable (XAI) para interpretar las decisiones del modelo. Proyecto académico 2025.',
    'proj.2.title': 'Home Lab / Servidor Doméstico',
    'proj.2.body':  'Diseño e implementación de un servidor doméstico para gestión de archivos, servicios de streaming y automatización, integrado con la red local.',
    'proj.3.title': 'Impresión y Diseño 3D',
    'proj.3.body':  'Uso, mantenimiento y conexión en red de impresoras 3D con servidores del hogar, modelado en software de diseño 3D.',
    'proj.4.title': 'Raspberry Pi & Domótica',
    'proj.4.body':  'Proyectos de domotización y componentes electrónicos basados en Raspberry Pi.',

    /* Skills */
    'skills.label':  '05. Habilidades',
    'skills.title':  'Stack Tecnológico',
    'skills.lang':   'Lenguajes',
    'skills.ml':     'ML / IA',
    'skills.web':    'Web & Herramientas',
    'skills.db':     'Bases de Datos',
    'skills.github': 'GitHub',
    'skills.languages-title': 'Idiomas',
    'skills.certs-title':     'Certificaciones',

    /* Contact */
    'contact.label':       '06. Contacto',
    'contact.title':       '¿Trabajamos Juntos?',
    'contact.desc':        'Siempre abierto a nuevas oportunidades, colaboraciones interesantes y conversaciones sobre tecnología e IA. ¡Escríbeme!',
    'contact.email.label': 'Email',
    'contact.loc.label':   'Ubicación',
    'contact.loc.value':   'Valparaíso, Chile',
    'contact.form.title':  'Envíame un Mensaje',
    'contact.form.name':   'Nombre',
    'contact.form.email':  'Email',
    'contact.form.subject':'Asunto',
    'contact.form.message':'Mensaje',
    'contact.form.send':   'Enviar Mensaje',
    'contact.form.ok':     '¡Mensaje enviado! Te respondo pronto.',
    'contact.form.err':    'Hubo un error al enviar. Inténtalo de nuevo.',

    /* Footer */
    'footer.copy':    '© <span id="year"></span> Franco Cerda Álvarez — Valparaíso, Chile',
    'footer.top':     'Volver arriba',

    /* Command palette */
    'cmd.placeholder': 'Buscar o navegar...',
    'cmd.nav':         'Navegar',
    'cmd.actions':     'Acciones',
    'cmd.about':       'Sobre Mí',
    'cmd.experience':  'Experiencia',
    'cmd.research':    'Research',
    'cmd.projects':    'Proyectos',
    'cmd.skills':      'Habilidades',
    'cmd.contact':     'Contacto',
    'cmd.open.cv':     'Abrir CV',
    'cmd.open.gh':     'Abrir GitHub',
    'cmd.open.li':     'Abrir LinkedIn',
    'cmd.open.x':      'Abrir X (Twitter)',
    'cmd.toggle.theme':'Cambiar tema',
    'cmd.toggle.lang': 'Cambiar idioma',
  },

  en: {
    /* Navbar */
    'nav.about':      'About',
    'nav.experience': 'Experience',
    'nav.research':   'Research',
    'nav.projects':   'Projects',
    'nav.skills':     'Skills',
    'nav.contact':    'Contact',
    'nav.cv':         'CV',
    'lang.toggle':    'ES',

    /* Hero */
    'hero.greeting':    "Hi, I'm",
    'hero.description': "5th-year <strong>Computer Engineer</strong> + Master's student at UTFSM, Valparaíso. Specialized in <strong>Deep Learning</strong>, Machine Learning and AI applied to science.",
    'hero.cta.projects': 'View Projects',
    'hero.cta.contact':  'Contact Me',
    'hero.scroll':       'Explore',

    'hero.role.1': 'Computer Engineer',
    'hero.role.2': "Master's Student",
    'hero.role.3': 'AI Researcher',

    /* About */
    'about.label':  '01. About Me',
    'about.title':  'Who I Am',
    'about.p1': '<strong>5th-year Computer Engineering</strong> student and currently pursuing a <strong>Master\'s in Computer Engineering Science</strong> at Universidad Técnica Federico Santa María (UTFSM), Valparaíso. I specialize in <strong>Deep Learning</strong> and <strong>Machine Learning</strong>, with experience in Transformer architectures, LLMs and deep neural networks using PyTorch.',
    'about.p2': 'I am a researcher in the <strong>SWGO Observatory</strong> (Southern Wide-field Gamma-ray Observatory) project in Chile, applying Deep Learning techniques for gamma-ray detection. I also work as an assistant at the <strong>Computing Lab (LabComp)</strong>, integrating AI for task automation.',
    'about.p3': "I'm a Teaching Assistant in <strong>Advanced Programming</strong> (C & data structures) at UTFSM, and completed my industrial internship (2025-2026) building web solutions with React, Node.js and MySQL.",
    'about.interests': 'Areas of Interest',
    'about.stats.year':       '5th Year',
    'about.stats.year.label': 'CS + Master\'s',
    'about.stats.swgo':       'SWGO',
    'about.stats.swgo.label': 'Researcher',
    'about.stats.langs':      '3',
    'about.stats.langs.label':'Languages',

    /* Chips */
    'chip.dl':        'Deep Learning',
    'chip.ml':        'Machine Learning',
    'chip.physics':   'Physics & Data',
    'chip.competitive':'Competitive Prog.',
    'chip.web':       'Web Development',
    'chip.homelab':   'Homelab & 3D',
    'chip.ai':        'Applied AI',

    /* Experience */
    'exp.label':   '02. Experience',
    'exp.title':   'Background',
    'exp.group.research':   'Research',
    'exp.group.labs':       'Labs',
    'exp.group.teaching':   'Teaching Assistantships',
    'exp.group.internship': 'Industrial Internship',

    /* Research */
    'res.label':   '03. Research & Training',
    'res.title':   'Research',
    'res.featured.title': 'SWGO Observatory — Research Collaborator',
    'res.featured.org':   'Southern Wide-field Gamma-ray Observatory · Chile · Jan. 2026 – Present',
    'res.featured.body':  'Applying <strong>Deep Learning</strong> techniques for the detection and classification of gamma rays in SWGO Observatory data in Chile. Developing and evaluating neural network architectures to improve sensitivity and accuracy in high-energy particle detection.',

    'res.card1.title': 'School on ML in Physics',
    'res.card1.date':  'Summer 2024',
    'res.card1.body':  'Machine Learning school focused on applications in particle physics and astrophysics.',
    'res.card2.title': 'OCEANS ML School',
    'res.card2.date':  'Fall 2025',
    'res.card2.body':  'Machine Learning school with a focus on modeling complex systems.',
    'res.card3.title': 'IBM: Docker, Kubernetes & OpenShift',
    'res.card3.date':  '2024',
    'res.card3.body':  'IBM certification in containers and cloud-native infrastructure.',
    'res.card4.title': 'Competitive Programming Camp',
    'res.card4.date':  'Winter 2023',
    'res.card4.body':  'Winter Competitive Programming Camp — UTFSM, Valparaíso.',

    /* Projects */
    'proj.label':   '04. Projects',
    'proj.title':   'Featured Projects',
    'proj.more':    'More on GitHub',
    'proj.1.title': 'AI Image Detector (XAI)',
    'proj.1.body':  'Machine Learning model to classify images as real or AI-generated, using Explainable AI (XAI) to interpret model decisions. Academic project 2025.',
    'proj.2.title': 'Home Lab / Home Server',
    'proj.2.body':  'Design and implementation of a home server for file management, streaming services and automation, integrated with the local network.',
    'proj.3.title': '3D Printing & Design',
    'proj.3.body':  'Usage, maintenance and networking of 3D printers with home servers, 3D modeling in design software.',
    'proj.4.title': 'Raspberry Pi & Home Automation',
    'proj.4.body':  'Home automation and electronics projects based on Raspberry Pi.',

    /* Skills */
    'skills.label':  '05. Skills',
    'skills.title':  'Tech Stack',
    'skills.lang':   'Languages',
    'skills.ml':     'ML / AI',
    'skills.web':    'Web & Tools',
    'skills.db':     'Databases',
    'skills.github': 'GitHub',
    'skills.languages-title': 'Languages',
    'skills.certs-title':     'Certifications',

    /* Contact */
    'contact.label':       '06. Contact',
    'contact.title':       "Let's Work Together",
    'contact.desc':        'Always open to new opportunities, interesting collaborations and conversations about technology and AI. Reach out!',
    'contact.email.label': 'Email',
    'contact.loc.label':   'Location',
    'contact.loc.value':   'Valparaíso, Chile',
    'contact.form.title':  'Send Me a Message',
    'contact.form.name':   'Name',
    'contact.form.email':  'Email',
    'contact.form.subject':'Subject',
    'contact.form.message':'Message',
    'contact.form.send':   'Send Message',
    'contact.form.ok':     'Message sent! I\'ll get back to you soon.',
    'contact.form.err':    'Something went wrong. Please try again.',

    /* Footer */
    'footer.copy':    '© <span id="year"></span> Franco Cerda Álvarez — Valparaíso, Chile',
    'footer.top':     'Back to top',

    /* Command palette */
    'cmd.placeholder': 'Search or navigate...',
    'cmd.nav':         'Navigate',
    'cmd.actions':     'Actions',
    'cmd.about':       'About Me',
    'cmd.experience':  'Experience',
    'cmd.research':    'Research',
    'cmd.projects':    'Projects',
    'cmd.skills':      'Skills',
    'cmd.contact':     'Contact',
    'cmd.open.cv':     'Open CV',
    'cmd.open.gh':     'Open GitHub',
    'cmd.open.li':     'Open LinkedIn',
    'cmd.open.x':      'Open X (Twitter)',
    'cmd.toggle.theme':'Toggle theme',
    'cmd.toggle.lang': 'Toggle language',
  }
};

/* ===== ENGINE ===== */
let currentLang = localStorage.getItem('lang') || 'es';

function t(key) {
  return I18N[currentLang][key] || I18N['es'][key] || key;
}

function applyTranslations() {
  /* textContent */
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.textContent = t(key);
  });

  /* innerHTML — values come from the static I18N dictionary above (developer-controlled,
     never from user input), so this is equivalent to writing HTML directly in the template.
     Only <strong> tags are used; no untrusted data ever enters this path. */
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    el.innerHTML = t(key); // safe: static developer-authored strings only
  });

  /* placeholder */
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    el.placeholder = t(key);
  });

  /* aria-label */
  document.querySelectorAll('[data-i18n-aria]').forEach(el => {
    const key = el.getAttribute('data-i18n-aria');
    el.setAttribute('aria-label', t(key));
  });

  /* html[lang] */
  document.documentElement.lang = currentLang;
}

function setLang(lang) {
  currentLang = lang;
  localStorage.setItem('lang', lang);
  applyTranslations();

  /* Update typing roles */
  if (window.updateTypingRoles) window.updateTypingRoles();

  /* Update command palette if open */
  if (window.updateCommandPalette) window.updateCommandPalette();

  /* Announce to screen readers */
  const msg = lang === 'es' ? 'Idioma cambiado a Español' : 'Language changed to English';
  announceA11y(msg);
}

function toggleLang() {
  setLang(currentLang === 'es' ? 'en' : 'es');
}

function announceA11y(msg) {
  let live = document.getElementById('a11y-announce');
  if (!live) {
    live = document.createElement('div');
    live.id = 'a11y-announce';
    live.setAttribute('aria-live', 'polite');
    live.setAttribute('aria-atomic', 'true');
    live.style.cssText = 'position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);';
    document.body.appendChild(live);
  }
  live.textContent = '';
  requestAnimationFrame(() => { live.textContent = msg; });
}

/* Expose globals so script.js and command-palette.js (loaded after this file) can use them */
window.t          = t;
window.toggleLang = toggleLang;

/* Run on DOMContentLoaded */
document.addEventListener('DOMContentLoaded', () => {
  applyTranslations();
  const btn = document.getElementById('lang-toggle');
  if (btn) btn.addEventListener('click', toggleLang);
});

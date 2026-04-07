const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    });
  });
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15,
  }
);

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

const translations = {
  es: {
    'nav.home': 'Inicio',
    'nav.about': 'Sobre mí',
    'nav.journey': 'Trayectoria',
    'nav.experience': 'Experiencia',
    'nav.languages': 'Idiomas',
    'nav.contact': 'Contacto',
    'nav.cv': 'CV',
    'nav.cta': 'Hablemos',
    'hero.availability': 'Disponible para oportunidades y proyectos 2026',
    'hero.role': 'Desarrollador Fullstack',
    'hero.bio':
      'Profesional técnico apasionado por la tecnología, con formación en Informática Inteligente en ITCA-FEPADE. Cuento con experiencia práctica en soporte técnico gubernamental, desarrollo web freelance y atención al cliente.',
    'hero.projects': 'Ver proyectos',
    'hero.contact': 'Contactarme',
    'hero.download': 'Descargar CV',
    'stats.education': 'Tec. en Ing. en Informática Inteligente',
    'stats.areas': 'Áreas clave: web, soporte, datos',
    'stats.languages': 'Idiomas: español nativo e inglés intermedio',
    'about.kicker': 'Sobre mí',
    'about.title': 'Perfil técnico con enfoque práctico',
    'about.profileTitle': 'Perfil Personal',
    'about.profileText':
      'Busco aportar soluciones tecnológicas integrales, eficientes y creativas en entornos dinámicos, colaborando en equipos de alto rendimiento a nivel nacional e internacional.',
    'about.educationTitle': 'Formación',
    'about.educationText':
      'ITCA-FEPADE. Tec. en Ingeniería en Informática Inteligente (2024 - 2026). Conocimientos destacados en automatización, robótica, cloud computing, ciberseguridad, IoT, machine learning y análisis de datos.',
    'about.skillsTitle': 'Habilidades Técnicas',
    'skills.1': 'Administración de servidores',
    'skills.2': 'Windows Server / Linux',
    'skills.3': 'Bases de datos',
    'skills.4': 'HTML / CSS',
    'skills.5': 'Programación lógica',
    'skills.6': 'Multimedia y UX/UI',
    'skills.7': 'Looker Studio',
    'skills.8': 'Soporte técnico',
    'journey.kicker': 'Proyectos',
    'journey.title': 'Trayectoria y aportes destacados',
    'journey.p1type': 'Freelance',
    'journey.p1title': 'Startup CodeChero',
    'journey.p1text':
      'Diseño, desarrollo y mantenimiento de sitios web adaptables a las necesidades de los clientes. Implementación de soluciones tecnológicas para optimizar presencia digital.',
    'journey.more': 'Conocer más',
    'journey.p2type': 'Soporte técnico',
    'journey.p2title': 'Dirección General de Migración y Extranjería de El Salvador',
    'journey.p2text':
      'Asistencia técnica de primer y segundo nivel en hardware y software, mantenimiento preventivo y correctivo, garantizando la continuidad operativa de sistemas.',
    'journey.detail': 'Ver detalle',
    'journey.p3type': 'Atención al cliente',
    'journey.p3title': 'EPA',
    'journey.p3text':
      'Asesoramiento técnico personalizado para selección de productos, cumplimiento de metas comerciales y gestión de servicio al cliente con enfoque en calidad.',
    'gallery.kicker': 'Evidencia de proyectos',
    'gallery.title': 'Galerias privadas de desarrollo',
    'gallery.intro':
      'Estos proyectos no se muestran en vivo por acuerdos de propiedad intelectual, pero comparto capturas y documentacion tecnica para evidenciar alcance y resultados.',
    'gallery.desercion.title': 'Desercion Escolar',
    'gallery.desercion.text':
      'Plataforma analitica para identificar riesgo de abandono estudiantil mediante indicadores, alertas tempranas, segmentacion por centro educativo y paneles de seguimiento.',
    'gallery.sigui.text':
      'Sistema web institucional para controlar procesos internos, autorizaciones por rol, trazabilidad de cambios y consolidacion de informacion operativa en tiempo real.',
    'gallery.zanconato.text':
      'Sistema administrativo escolar con dashboard de indicadores, gestion de pagos, talonarios por estudiante, control de usuarios y reportes para seguimiento financiero.',
    'gallery.ip': 'Acceso restringido por propiedad intelectual y manejo de datos sensibles.',
    'gallery.docs': 'Documentacion',
    'gallery.docs.open': 'Ver archivos sugeridos',
    'exp.kicker': 'Experiencia',
    'exp.title': 'Experiencia laboral',
    'exp.e1date': 'Enero 2025 - Actualidad',
    'exp.e1title': 'Desarrollador Web (Freelance) - Startup CodeChero',
    'exp.e1text':
      'Diseño, desarrollo y mantenimiento de sitios web, además de implementaciones para fortalecer la presencia digital de clientes.',
    'exp.e2date': 'Febrero 2025 - Diciembre 2025',
    'exp.e2title': 'Técnico de Soporte - DGME El Salvador',
    'exp.e2text': 'Soporte técnico de primer y segundo nivel en hardware/software, con mantenimiento preventivo y correctivo de equipos.',
    'exp.e3date': 'Junio 2021 - Abril 2022',
    'exp.e3title': 'Asesor de Ventas - EPA',
    'exp.e3text': 'Atención al cliente, asesoramiento técnico en selección de productos y cumplimiento de metas comerciales.',
    'lang.kicker': 'Idiomas',
    'lang.title': 'Comunicación para entornos colaborativos',
    'lang.l1': 'Español',
    'lang.l1level': 'Nativo',
    'lang.l1text': 'Dominio completo oral y escrito.',
    'lang.l2': 'Inglés',
    'lang.l2level': 'Intermedio',
    'lang.l2text': 'Comprensión y comunicación funcional en contexto técnico.',
    'contact.kicker': 'Contacto',
    'contact.title': '¿Creamos algo potente juntos?',
    'contact.text':
      'Estoy listo para colaborar en desarrollo web, soporte técnico e implementación de soluciones que ayuden a crecer tu proyecto.',
    'contact.cv': 'Descargar CV',
    'footer.copy': 'Copyright © 2026 Ismael.dev. Todos los derechos reservados.',
  },
  en: {
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.journey': 'Journey',
    'nav.experience': 'Experience',
    'nav.languages': 'Languages',
    'nav.contact': 'Contact',
    'nav.cv': 'Resume',
    'nav.cta': "Let's Talk",
    'hero.availability': 'Available for opportunities and projects in 2026',
    'hero.role': 'Fullstack Developer',
    'hero.bio':
      'Technical professional passionate about technology, trained in Intelligent Informatics at ITCA-FEPADE. I have hands-on experience in government IT support, freelance web development, and customer service.',
    'hero.projects': 'View projects',
    'hero.contact': 'Contact me',
    'hero.download': 'Download Resume',
    'stats.education': 'Tech. Degree in Intelligent Informatics Engineering',
    'stats.areas': 'Key areas: web, support, data',
    'stats.languages': 'Languages: native Spanish and intermediate English',
    'about.kicker': 'About',
    'about.title': 'Technical profile with a practical mindset',
    'about.profileTitle': 'Personal Profile',
    'about.profileText':
      'I aim to provide comprehensive, efficient, and creative technology solutions in dynamic environments, collaborating with high-performance teams nationally and internationally.',
    'about.educationTitle': 'Education',
    'about.educationText':
      'ITCA-FEPADE. Tech. Degree in Intelligent Informatics Engineering (2024 - 2026). Main knowledge areas include automation, robotics, cloud computing, cybersecurity, IoT, machine learning, and data analytics.',
    'about.skillsTitle': 'Technical Skills',
    'skills.1': 'Server administration',
    'skills.2': 'Windows Server / Linux',
    'skills.3': 'Databases',
    'skills.4': 'HTML / CSS',
    'skills.5': 'Logical programming',
    'skills.6': 'Multimedia and UX/UI',
    'skills.7': 'Looker Studio',
    'skills.8': 'Technical support',
    'journey.kicker': 'Projects',
    'journey.title': 'Career path and key contributions',
    'journey.p1type': 'Freelance',
    'journey.p1title': 'Startup CodeChero',
    'journey.p1text':
      'Design, development, and maintenance of websites tailored to client needs. Implementation of technology solutions to improve digital presence.',
    'journey.more': 'Learn more',
    'journey.p2type': 'Technical support',
    'journey.p2title': 'General Directorate of Migration and Immigration of El Salvador',
    'journey.p2text':
      'Tier 1 and Tier 2 technical support in hardware and software, plus preventive and corrective maintenance to ensure operational continuity.',
    'journey.detail': 'View details',
    'journey.p3type': 'Customer service',
    'journey.p3title': 'EPA',
    'journey.p3text':
      'Personalized technical advising in product selection, commercial target achievement, and high-quality customer service management.',
    'gallery.kicker': 'Project evidence',
    'gallery.title': 'Private development galleries',
    'gallery.intro':
      'These projects are not publicly available due to intellectual property agreements, but I share screenshots and technical documentation to demonstrate scope and outcomes.',
    'gallery.desercion.title': 'School Dropout',
    'gallery.desercion.text':
      'Analytics platform to detect student dropout risk through indicators, early alerts, school-based segmentation, and monitoring dashboards.',
    'gallery.sigui.text':
      'Institutional web system for internal process control, role-based approvals, change traceability, and real-time operational data consolidation.',
    'gallery.zanconato.text':
      'School administration system with KPI dashboard, payment management, per-student receipt books, user control, and reports for financial tracking.',
    'gallery.ip': 'Restricted access due to intellectual property and sensitive data handling.',
    'gallery.docs': 'Documentation',
    'gallery.docs.open': 'View suggested files',
    'exp.kicker': 'Experience',
    'exp.title': 'Work Experience',
    'exp.e1date': 'January 2025 - Present',
    'exp.e1title': 'Web Developer (Freelance) - Startup CodeChero',
    'exp.e1text':
      'Website design, development, and maintenance, plus implementation work to strengthen client digital presence.',
    'exp.e2date': 'February 2025 - December 2025',
    'exp.e2title': 'Support Technician - DGME El Salvador',
    'exp.e2text': 'Tier 1 and Tier 2 support in hardware/software, with preventive and corrective equipment maintenance.',
    'exp.e3date': 'June 2021 - April 2022',
    'exp.e3title': 'Sales Advisor - EPA',
    'exp.e3text': 'Customer service, technical advising in product selection, and commercial goal achievement.',
    'lang.kicker': 'Languages',
    'lang.title': 'Communication for collaborative environments',
    'lang.l1': 'Spanish',
    'lang.l1level': 'Native',
    'lang.l1text': 'Full oral and written proficiency.',
    'lang.l2': 'English',
    'lang.l2level': 'Intermediate',
    'lang.l2text': 'Functional understanding and communication in technical contexts.',
    'contact.kicker': 'Contact',
    'contact.title': 'Shall we build something powerful together?',
    'contact.text':
      'I am ready to collaborate on web development, technical support, and solution implementation that helps your project grow.',
    'contact.cv': 'Download Resume',
    'footer.copy': 'Copyright © 2026 Ismael.dev. All rights reserved.',
  },
};

const applyLanguage = (lang) => {
  const selected = translations[lang] ? lang : 'es';
  document.documentElement.lang = selected;

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const key = element.dataset.i18n;
    const value = translations[selected][key];
    if (value) {
      element.textContent = value;
    }
  });

  document.querySelectorAll('.lang-btn').forEach((button) => {
    button.classList.toggle('active', button.dataset.lang === selected);
  });
  localStorage.setItem('portfolioLang', selected);
};

document.querySelectorAll('.lang-btn').forEach((button) => {
  button.addEventListener('click', () => {
    applyLanguage(button.dataset.lang);
  });
});

applyLanguage(localStorage.getItem('portfolioLang') || 'es');

const profileImage = document.getElementById('profile-image');
if (profileImage) {
  profileImage.addEventListener('error', () => {
    profileImage.src = 'profile-placeholder.svg';
  });
}

document.querySelectorAll('.project-shot').forEach((image) => {
  image.addEventListener('error', () => {
    image.src = 'project-placeholder.svg';
    image.classList.add('is-placeholder');
  });
});

const lightbox = document.getElementById('project-lightbox');
const lightboxImage = document.getElementById('lightbox-image');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxClose = document.getElementById('lightbox-close');
const lightboxPrev = document.getElementById('lightbox-prev');
const lightboxNext = document.getElementById('lightbox-next');
const shotLinks = Array.from(document.querySelectorAll('.shot-link'));
let activeShotIndex = 0;

const setLightboxImage = (index) => {
  if (!shotLinks.length || !lightboxImage || !lightboxCaption) {
    return;
  }

  const normalizedIndex = (index + shotLinks.length) % shotLinks.length;
  const selectedLink = shotLinks[normalizedIndex];
  const linkedImage = selectedLink.querySelector('img');
  const imageSrc = selectedLink.getAttribute('href') || linkedImage?.src || 'profile-placeholder.svg';
  const imageAlt = linkedImage?.alt || '';

  activeShotIndex = normalizedIndex;
  lightboxImage.src = imageSrc;
  lightboxCaption.textContent = imageAlt;
};

const openLightbox = (index) => {
  if (!lightbox) {
    return;
  }
  setLightboxImage(index);
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
};

const closeLightbox = () => {
  if (!lightbox) {
    return;
  }
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
};

shotLinks.forEach((link, index) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    openLightbox(index);
  });
});

if (lightboxPrev) {
  lightboxPrev.addEventListener('click', () => {
    setLightboxImage(activeShotIndex - 1);
  });
}

if (lightboxNext) {
  lightboxNext.addEventListener('click', () => {
    setLightboxImage(activeShotIndex + 1);
  });
}

if (lightboxClose) {
  lightboxClose.addEventListener('click', closeLightbox);
}

if (lightbox) {
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });
}

document.addEventListener('keydown', (event) => {
  if (!lightbox || !lightbox.classList.contains('open')) {
    return;
  }

  if (event.key === 'Escape') {
    closeLightbox();
  }
  if (event.key === 'ArrowLeft') {
    setLightboxImage(activeShotIndex - 1);
  }
  if (event.key === 'ArrowRight') {
    setLightboxImage(activeShotIndex + 1);
  }
});

/* ═══ i18n — Bilingual System ES/EN ═══ */

const translations = {
  es: {
    /* Nav */
    'nav.inicio': 'Inicio',
    'nav.sobre-mi': 'Sobre mí',
    'nav.proyectos': 'Proyectos',
    'nav.certificados': 'Certificados',
    'nav.amplify': 'Amplify',
    'nav.contacto': 'Contacto',

    /* Hero */
    'hero.eyebrow': 'DESARROLLADOR DE SOFTWARE',
    'hero.headline.1': 'Ideas que se convierten en',
    'hero.headline.2': 'productos digitales.',
    'hero.description': 'Desarrollo soluciones web y móviles que combinan diseño, tecnología y estrategia. Acompaño a marcas y personas a construir productos que generan impacto.',
    'hero.cta.primary': 'Ver proyectos',
    'hero.cta.secondary': 'Contactar',
    'hero.stat.1.value': '+3',
    'hero.stat.1.label': 'Años de experiencia',
    'hero.stat.2.value': '10+',
    'hero.stat.2.label': 'Proyectos completados',
    'hero.stat.3.value': '100%',
    'hero.stat.3.label': 'Compromiso con la calidad',

    /* About */
    'about.eyebrow': 'SOBRE MÍ',
    'about.title.1': 'Detrás del código hay una persona',
    'about.title.2': 'que busca transformar ideas en soluciones.',
    'about.p1': 'Soy César Lamper, desarrollador web y de aplicaciones venezolano con más de tres años de experiencia. Joven, ambicioso y apasionado por la tecnología cuando sirve para resolver problemas reales.',
    'about.p2': 'Trabajo tanto en frontend como en backend, y combino programación, herramientas modernas e inteligencia artificial para construir sitios, aplicaciones y sistemas a la medida de cada necesidad.',
    'about.p3': 'Pero lo que más me interesa ocurre antes del código: entender a las personas, conocer sus negocios y detectar qué procesos puede mejorar la tecnología. Un buen sistema no solo funciona: simplifica el trabajo, ahorra tiempo y deja que cada quien se concentre en lo que de verdad importa.',
    'about.p4': 'Mi objetivo es convertir ideas y necesidades reales en herramientas digitales útiles, eficientes y listas para crecer.',
    'about.cta': 'Hablemos de tu proyecto',
    'about.caption': 'César Lamper — Desarrollador web y de aplicaciones',
    'about.photo.alt': 'Retrato de César Lamper: joven de cabello rizado, con chaqueta y camisa negras, sobre un fondo oscuro de estudio.',

    'about.skill.1.title': 'Frontend',
    'about.skill.1.items': 'HTML, CSS, JavaScript, React, Next.js',
    'about.skill.2.title': 'Backend',
    'about.skill.2.items': 'PHP, SQL, Supabase, Python (aprendiendo)',
    'about.skill.3.title': 'Mobile',
    'about.skill.3.items': 'Flutter',
    'about.skill.4.title': 'Herramientas',
    'about.skill.4.items': 'Git',

    /* Projects */
    'projects.eyebrow': 'PROYECTOS DESTACADOS',
    'projects.title.1': 'Soluciones reales para',
    'projects.title.2': 'problemas reales.',
    'projects.viewAll': 'Ver todos los proyectos',
    'projects.viewProject': 'Ver proyecto',
    'projects.viewCode': 'Código',

    'project.1.name': 'Stab',
    'project.1.meta': 'PWA / Facturación e Inventario',
    'project.1.description': 'Sistema web para facturación, control de stock y gestión de clientes. Resumen de ventas, alertas automáticas, clasificación ABC y base de datos en la nube con Supabase.',
    'project.1.alt': 'Collage de Stab mostrando su logotipo y el panel de resumen con ventas del día, gráfico de siete días e inventario.',

    'project.2.name': 'Coach Management',
    'project.2.meta': 'PWA / Gestión Deportiva',
    'project.2.description': 'Plataforma para entrenadores deportivos. Gestión de atletas, pagos por práctica, calendario de entrenamientos y exportación de reportes en PDF.',
    'project.2.alt': 'Collage de Coach Management mostrando su logotipo y la pantalla de inicio de la app con atletas, pagos y acciones rápidas.',

    'project.3.name': 'PeakNote',
    'project.3.meta': 'PWA / Gestión Educativa',
    'project.3.description': 'Aplicación offline-first para docentes de primaria. Control de asistencia, evaluación por literales (A–E), gestión de matrícula y generación de reportes mensuales en PDF.',
    'project.3.alt': 'Collage de PeakNote mostrando su logotipo y la pantalla operativa de asistencia y evaluación por literales.',

    /* Certificados */
    'certs.eyebrow': 'CERTIFICACIONES',
    'certs.title.1': 'Formación continua en IA',
    'certs.title.2': 'y ciberseguridad.',
    'certs.summary': 'Cuatro certificados y 24 horas de formación con BIG school.',
    'certs.list.label': 'Lista de certificados',
    'certs.open': 'Abrir certificado (PDF)',
    'certs.issuer': 'Emitido por BIG school',
    'certs.hours': '6 horas',
    'certs.type.attendance': 'Certificado de asistencia',
    'certs.type.initiation': 'Certificado de iniciación',

    'certs.1.title': 'Ciberseguridad y Hacking Ético',
    'certs.1.desc': 'Técnicas de detección de vulnerabilidades y defensa digital.',
    'certs.1.date': '2 nov 2026',
    'certs.1.alt': 'Certificado de asistencia al curso de Ciberseguridad y Hacking Ético de BIG school, otorgado a César Alejandro Lamper Rodríguez. Duración: 6 horas. Fecha: 2 de noviembre de 2026.',

    'certs.2.title': 'Desarrollo con IA: Programa con Agentes',
    'certs.2.desc': 'Jornadas formativas para programar con agentes de IA.',
    'certs.2.date': '17 jul 2026',
    'certs.2.alt': 'Certificado de iniciación al desarrollo con IA, jornadas «Desarrollo con IA: Programa con Agentes» de BIG school, otorgado a César Alejandro Lamper Rodriguez. Duración: 6 horas. Fecha: 17 de julio de 2026.',

    'certs.3.title': 'Curso de IA: de 0 a Agentes',
    'certs.3.desc': 'Dominar la IA, ganar competitividad y entender cómo trabajan los agentes.',
    'certs.3.date': '3 jun 2026',
    'certs.3.alt': 'Certificado de asistencia al Curso de IA «De 0 a Agentes» de BIG school, otorgado a César Alejandro Lamper Rodriguez. Duración: 6 horas. Fecha: 3 de junio de 2026.',

    'certs.4.title': 'Desarrollo con IA: de 0 a Producción',
    'certs.4.desc': 'Jornadas formativas para llevar el desarrollo con IA de cero a producción.',
    'certs.4.date': '13 mar 2026',
    'certs.4.alt': 'Certificado de iniciación al desarrollo con IA, jornadas «Desarrollo con IA: de 0 a Producción» de BIG school, otorgado a César Alejandro Lamper Rodriguez. Duración: 6 horas. Fecha: 13 de marzo de 2026.',

    /* Amplify */
    'amplify.eyebrow': 'PARTE DE MI TRAYECTORIA',
    'amplify.title.1': 'Las buenas',
    'amplify.title.accent1': 'ideas',
    'amplify.title.2': 'crecen en',
    'amplify.title.accent2': 'equipo.',
    'amplify.description': 'En Amplify convertimos desafíos empresariales en productos de software, combinando estrategia, diseño e ingeniería.',
    'amplify.cta': 'Conocer Amplify',
    'amplify.bottom.left': 'AMPLIFY / BRAND ZONE',
    'amplify.bottom.right': 'GRANDES IDEAS. MEJORES EQUIPOS.',

    'amplify.service.1.title': 'Ingeniería',
    'amplify.service.1.desc': 'Desarrollo de software',
    'amplify.service.2.title': 'Producto',
    'amplify.service.2.desc': 'Diseño y estrategia',
    'amplify.service.3.title': 'Equipo',
    'amplify.service.3.desc': 'Talento y colaboración',

    /* Contact */
    'contact.eyebrow': 'CONTACTO',
    'contact.title.1': '¿Tienes un proyecto en',
    'contact.title.2': 'mente?',
    'contact.description': 'Me encantaría escuchar tu idea. Cuéntame qué necesitas y encontremos la mejor solución juntos.',
    'contact.whatsapp.cta': 'Escríbeme por WhatsApp',
    'contact.whatsapp.note': 'Trato directo y personalizado, de tú a tú.',
    'contact.route.1.label': 'PROYECTO PERSONAL',
    'contact.route.1.title': 'CL Developer',
    'contact.route.1.text': 'Para proyectos individuales, consultorías y colaboraciones directas.',
    'contact.route.1.cta': 'Contactar',
    'contact.route.2.label': 'PROYECTO EMPRESARIAL',
    'contact.route.2.title': 'Amplify',
    'contact.route.2.text': 'Para productos digitales a escala con equipo completo.',
    'contact.route.2.cta': 'Conocer Amplify',

    /* Footer */
    'footer.tagline': 'Transformando ideas en productos digitales',
    'footer.copy': '© 2026 CL Developer. Todos los derechos reservados.',
    'footer.bottom.tagline': 'Ideas. Código. Impacto.',
  },

  en: {
    /* Nav */
    'nav.inicio': 'Home',
    'nav.sobre-mi': 'About',
    'nav.proyectos': 'Projects',
    'nav.certificados': 'Certificates',
    'nav.amplify': 'Amplify',
    'nav.contacto': 'Contact',

    /* Hero */
    'hero.eyebrow': 'SOFTWARE DEVELOPER',
    'hero.headline.1': 'Ideas become',
    'hero.headline.2': 'digital products.',
    'hero.description': 'I build web and mobile solutions that combine design, technology, and strategy. I help brands and people create products with real impact.',
    'hero.cta.primary': 'View projects',
    'hero.cta.secondary': 'Get in touch',
    'hero.stat.1.value': '+3',
    'hero.stat.1.label': 'Years of experience',
    'hero.stat.2.value': '10+',
    'hero.stat.2.label': 'Completed projects',
    'hero.stat.3.value': '100%',
    'hero.stat.3.label': 'Quality commitment',

    /* About */
    'about.eyebrow': 'ABOUT ME',
    'about.title.1': 'Behind the code is a person',
    'about.title.2': 'looking to turn ideas into solutions.',
    'about.p1': "I'm César Lamper, a Venezuelan web and app developer with over three years of experience. Young, ambitious and passionate about technology when it solves real problems.",
    'about.p2': 'I work across frontend and backend, combining programming, modern tools and artificial intelligence to build websites, apps and systems tailored to each need.',
    'about.p3': "But what interests me most happens before the code: understanding people, getting to know their businesses and spotting the processes technology can improve. A good system doesn't just work — it simplifies the job, saves time and lets people focus on what truly matters.",
    'about.p4': 'My goal is to turn real ideas and needs into digital tools that are useful, efficient and ready to grow.',
    'about.cta': "Let's talk about your project",
    'about.caption': 'César Lamper — Web and app developer',
    'about.photo.alt': 'Portrait of César Lamper: a young man with curly hair, wearing a black jacket and shirt, against a dark studio background.',

    'about.skill.1.title': 'Frontend',
    'about.skill.1.items': 'HTML, CSS, JavaScript, React, Next.js',
    'about.skill.2.title': 'Backend',
    'about.skill.2.items': 'PHP, SQL, Supabase, Python (learning)',
    'about.skill.3.title': 'Mobile',
    'about.skill.3.items': 'Flutter',
    'about.skill.4.title': 'Tools',
    'about.skill.4.items': 'Git',

    /* Projects */
    'projects.eyebrow': 'FEATURED PROJECTS',
    'projects.title.1': 'Real solutions for',
    'projects.title.2': 'real problems.',
    'projects.viewAll': 'View all projects',
    'projects.viewProject': 'View project',
    'projects.viewCode': 'Code',

    'project.1.name': 'Stab',
    'project.1.meta': 'PWA / Billing & Inventory',
    'project.1.description': 'Web platform for invoicing, stock control, and customer management. Sales dashboard, automated low-stock alerts, ABC classification, and Supabase cloud database.',
    'project.1.alt': 'Collage of Stab showing its logo and the summary dashboard with daily sales, a seven-day chart and inventory.',

    'project.2.name': 'Coach Management',
    'project.2.meta': 'PWA / Sports Management',
    'project.2.description': 'Platform for sports coaches. Athlete management, session payment tracking, training calendar, and PDF report export.',
    'project.2.alt': 'Collage of Coach Management showing its logo and the app home screen with athletes, payments and quick actions.',

    'project.3.name': 'PeakNote',
    'project.3.meta': 'PWA / EdTech Management',
    'project.3.description': 'Offline-first app for primary school teachers. Daily attendance tracking, literal grading (A–E), student roster management, and offline monthly PDF reports.',
    'project.3.alt': 'PeakNote collage showing its logo and the operational attendance and literal grading dashboard.',

    /* Certificates */
    'certs.eyebrow': 'CERTIFICATIONS',
    'certs.title.1': 'Continuous training in AI',
    'certs.title.2': 'and cybersecurity.',
    'certs.summary': 'Four certificates and 24 hours of training with BIG school.',
    'certs.list.label': 'Certificate list',
    'certs.open': 'Open certificate (PDF)',
    'certs.issuer': 'Issued by BIG school',
    'certs.hours': '6 hours',
    'certs.type.attendance': 'Certificate of attendance',
    'certs.type.initiation': 'Certificate of introduction',

    'certs.1.title': 'Cybersecurity and Ethical Hacking',
    'certs.1.desc': 'Vulnerability detection techniques and digital defense.',
    'certs.1.date': 'Nov 2, 2026',
    'certs.1.alt': 'Certificate of attendance for the Cybersecurity and Ethical Hacking course by BIG school, awarded to César Alejandro Lamper Rodríguez. Duration: 6 hours. Date: November 2, 2026.',

    'certs.2.title': 'AI Development: Programming with Agents',
    'certs.2.desc': 'Training sessions on programming with AI agents.',
    'certs.2.date': 'Jul 17, 2026',
    'certs.2.alt': 'Certificate of introduction to AI development, “AI Development: Programming with Agents” sessions by BIG school, awarded to César Alejandro Lamper Rodriguez. Duration: 6 hours. Date: July 17, 2026.',

    'certs.3.title': 'AI Course: from 0 to Agents',
    'certs.3.desc': 'Mastering AI, gaining a competitive edge and understanding how agents work.',
    'certs.3.date': 'Jun 3, 2026',
    'certs.3.alt': 'Certificate of attendance for the AI Course “From 0 to Agents” by BIG school, awarded to César Alejandro Lamper Rodriguez. Duration: 6 hours. Date: June 3, 2026.',

    'certs.4.title': 'AI Development: from 0 to Production',
    'certs.4.desc': 'Training sessions on taking AI development from zero to production.',
    'certs.4.date': 'Mar 13, 2026',
    'certs.4.alt': 'Certificate of introduction to AI development, “AI Development: from 0 to Production” sessions by BIG school, awarded to César Alejandro Lamper Rodriguez. Duration: 6 hours. Date: March 13, 2026.',

    /* Amplify */
    'amplify.eyebrow': 'PART OF MY JOURNEY',
    'amplify.title.1': 'Great',
    'amplify.title.accent1': 'ideas',
    'amplify.title.2': 'grow in',
    'amplify.title.accent2': 'teams.',
    'amplify.description': 'At Amplify, we turn business challenges into software products, combining strategy, design, and engineering.',
    'amplify.cta': 'Discover Amplify',
    'amplify.bottom.left': 'AMPLIFY / BRAND ZONE',
    'amplify.bottom.right': 'BIG IDEAS. BETTER TEAMS.',

    'amplify.service.1.title': 'Engineering',
    'amplify.service.1.desc': 'Software development',
    'amplify.service.2.title': 'Product',
    'amplify.service.2.desc': 'Design & strategy',
    'amplify.service.3.title': 'Team',
    'amplify.service.3.desc': 'Talent & collaboration',

    /* Contact */
    'contact.eyebrow': 'CONTACT',
    'contact.title.1': 'Have a project in',
    'contact.title.2': 'mind?',
    'contact.description': "I'd love to hear your idea. Tell me what you need and let's find the best solution together.",
    'contact.whatsapp.cta': 'Message me on WhatsApp',
    'contact.whatsapp.note': 'Direct, personal conversation, one to one.',
    'contact.route.1.label': 'PERSONAL PROJECT',
    'contact.route.1.title': 'CL Developer',
    'contact.route.1.text': 'For individual projects, consulting, and direct collaborations.',
    'contact.route.1.cta': 'Get in touch',
    'contact.route.2.label': 'BUSINESS PROJECT',
    'contact.route.2.title': 'Amplify',
    'contact.route.2.text': 'For digital products at scale with a full team.',
    'contact.route.2.cta': 'Discover Amplify',

    /* Footer */
    'footer.tagline': 'Transforming ideas into digital products',
    'footer.copy': '© 2026 CL Developer. All rights reserved.',
    'footer.bottom.tagline': 'Ideas. Code. Impact.',
  }
};

/* ── i18n Engine ── */
const i18n = {
  currentLang: 'es',

  init() {
    const saved = localStorage.getItem('cl-lang');
    if (saved && translations[saved]) {
      this.currentLang = saved;
    }
    this.apply();
    this.updateSwitcher();
    document.documentElement.lang = this.currentLang;
    document.documentElement.setAttribute('data-lang', this.currentLang);
  },

  setLang(lang) {
    if (!translations[lang] || lang === this.currentLang) return;
    this.currentLang = lang;
    localStorage.setItem('cl-lang', lang);
    this.apply();
    this.updateSwitcher();
    document.documentElement.lang = lang;
    document.documentElement.setAttribute('data-lang', lang);
  },

  t(key) {
    return translations[this.currentLang]?.[key] || translations.es[key] || key;
  },

  apply() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const val = this.t(key);
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = val;
      } else {
        el.textContent = val;
      }
    });

    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      const val = this.t(key);
      el.innerHTML = val;
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
      const key = el.getAttribute('data-i18n-aria');
      el.setAttribute('aria-label', this.t(key));
    });

    document.querySelectorAll('[data-i18n-alt]').forEach(el => {
      const key = el.getAttribute('data-i18n-alt');
      el.setAttribute('alt', this.t(key));
    });
  },

  updateSwitcher() {
    document.querySelectorAll('.lang-switcher__btn').forEach(btn => {
      btn.classList.toggle('is-active', btn.dataset.lang === this.currentLang);
    });
  }
};

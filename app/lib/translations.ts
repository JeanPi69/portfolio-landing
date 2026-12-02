export const DISPLAY_NAME = "Jean Pierre Huapaya";
export const BRAND = "JP_HUAPAYA";

export const translations = {
  en: {
    nav: {
      about: "About",
      skills: "Skills",
      experience: "Experience",
      projects: "Projects",
      contact: "Contact",
      toggleTheme: "Toggle theme",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      githubProfile: "GitHub profile",
      linkedinProfile: "LinkedIn profile",
    },
    hero: {
      role: "Frontend Developer",
      headline: "Frontend Developer building web & mobile apps",
      headlineAccent: "with Angular and Ionic.",
      body: "Frontend Developer with experience building fintech platforms, CRM systems, and mobile applications using Angular, Ionic, TypeScript, and RxJS. Focused on scalable architecture, REST API integrations, and creating performant user experiences for web and mobile environments.",
      ctaProjects: "View projects",
      ctaContact: "Contact me",
      ctaCV: "Download CV",
      systemStatus: "System Status",
      coreStack: "Core Stack",
      statusItems: [
        { label: "Location",     value: "Lima, Perú (UTC-5) · Remote" },
        { label: "Availability", value: "Open to Offers" },
        { label: "Response",     value: "< 24h" },
      ],
    },
    skills: {
      eyebrow: "// 02_skills",
      sectionTitle: "Skills",
      categories: [
        { title: "Frontend Systems"       },
        { title: "Backend Infrastructure" },
        { title: "Tooling"                },
        { title: "Practices"              },
      ],
    },
    experience: {
      eyebrow: "// 04_experience",
      sectionTitle: "Experience",
      companies: [
        {
          company: "Billex",
          roles: [
            {
              title:       "Frontend Developer",
              period:      "Sep 2023 — Present",
              description: "Developing and maintaining a fintech CRM system with multiple operational modules for internal users.",
              metric: {
                value: "55 → 35 min",
                label: "Average operational processing time, after optimizing user flows and frontend performance.",
              },
              bullets: [
                "Built and improved modules for operations, executives, providers, and accounting workflows.",
                "Implemented role-based access control and permission systems for different user profiles.",
                "Developed the Billex mobile app with Ionic and Angular for platform clients.",
                "Integrated REST APIs with authentication, session handling, and permission validation.",
              ],
              project: "billex",
            },
            {
              title:       "Frontend Developer Intern",
              period:      "2021 — 2023", // TODO(JP): mes (start and end month)
              description: "Started as a frontend intern, contributing to CRM modules and gaining experience in Angular and API integration.",
              bullets:     [], // TODO(JP): add 1-2 bullets (not in the CV)
            },
          ],
        },
        {
          company: "Skinalliance — Central America & Andean Region",
          roles: [
            {
              title:       "Mobile Application Developer (Freelance)",
              period:      "2025", // TODO(JP): mes (Mmm 2025 — Mmm 2025)
              description: "Developed the mobile app for the Skinalliance Central America & Andean Region 2025 dermatology conference.",
              bullets: [
                "Implemented event scheduling and speaker management.",
                "Integrated Google Maps for event location tracking.",
                "Built features for file and photo sharing between users.",
                "Designed a user-friendly mobile experience using Ionic and Angular.",
              ],
              project: "skinalliance",
            },
          ],
        },
        {
          company: "Independent client — Lima, Peru", // TODO(JP): nombre del cliente/evento
          roles: [
            {
              title:       "Web Developer (Freelance)",
              period:      "2025", // TODO(JP): mes (Mmm 2025 — Mmm 2025)
              description: "Created a web application for a dermatology conference in Lima, Peru.",
              bullets: [
                "Built a real-time interactive quiz application (Kahoot-style) for live audience participation.",
                "Created a web platform displaying dynamic photo galleries using API-based content.",
              ],
            },
          ],
        },
        {
          company: "Distribuidora Xavi S.A.C.",
          roles: [
            {
              title:       "General Manager",
              period:      "2020 — 2022", // TODO(JP): mes (start and end month)
              description: "Managed operations of a snack distribution company during the COVID-19 period.",
              bullets: [
                "Oversaw logistics, suppliers, and daily operations.",
                "Coordinated distribution processes for wholesale markets.",
                "Maintained business continuity during a critical period.",
              ],
            },
          ],
        },
      ],
    },
    projects: {
      eyebrow:         "// 05_projects",
      sectionTitle:    "Projects",
      liveDeploy:               "Live demo",
      source:                   "Source code",
      privateCode:              "Private code",
      noPublicDemo:             "No public demo",
      noPreview:                "Screenshots private — client data",
      previewType:              "Type",
      viewDetails:              "View details",
      close:            "Close",
      overview:         "Overview",
      keySpecs:         "Key features",
      detailLive:       "View live demo",
      detailSource:     "View source code",
      stack:            "Tech stack",
      status:           "Status",
      detailFooter:     "PROJECT_DETAILS_VIEW",
      projectList: [
        {
          title:           "Angular CRM Platform",
          category:        "CRM Platform",
          tags:            ["Angular 20", "TypeScript", "RxJS", "JWT Auth", "TailwindCSS", "CRM"],
          description:     "Modern CRM application built with Angular 20, featuring authentication, role-based access control, Kanban workflows, dashboards, and reactive state management.",
          fullDescription: "Mini Personal CRM is a portfolio project developed to showcase modern Angular architecture and frontend engineering practices. The application centralizes customer management, sales tracking, task organization, and user administration within a responsive business-oriented interface. The project focuses on scalability, maintainability, and modern Angular patterns, including standalone components, signals, lazy loading, role-based authentication, and reactive data flows using RxJS.",
          imageAlt:        "Angular CRM dashboard with contacts, Kanban sales pipeline, analytics, authentication, and role-based access control.",
          specs: [
            { title: "Authentication",      description: "JWT authentication, route guards, HTTP interceptors, and role-based access control." },
            { title: "CRM Workflows",       description: "Contacts, deals, tasks, Kanban pipelines, and business workflow management." },
            { title: "Modern Angular",      description: "Built with Angular 20 using Signals, Standalone Components, OnPush strategy, and lazy loading." },
            { title: "Analytics Dashboard", description: "Interactive charts and business metrics using Chart.js and reactive data flows." },
          ],
          status: "Live Demo",
        },
        {
          title:           "Billex Mobile App",
          category:        "Fintech · Mobile App",
          tags:            ["Angular 19", "Ionic 8", "Capacitor", "TypeScript", "RxJS", "Highcharts", "Pusher", "Fintech"],
          description:     "Mobile app for Bill Financial Services clients to quote US dollar exchange operations and track each one from request to completion.",
          fullDescription: "Billex is the mobile app of Bill Financial Services, where I work as a frontend developer. Clients use it to register, quote US dollar exchange operations, and follow every step of the process until it is completed. I develop and maintain the app with Angular and Ionic, packaged for Android and iOS with Capacitor, focusing on a clear operation flow, real-time status updates, and a reliable experience on mobile devices. Source code and screenshots are not public to protect client data.",
          specs: [
            { title: "Client Onboarding",      description: "Account registration, sign-in, and password recovery flows designed for mobile." },
            { title: "Currency Exchange",      description: "US dollar exchange quotes and step-by-step tracking of each operation." },
            { title: "Real-Time Updates",      description: "Operation status changes pushed to the app without a manual refresh." },
            { title: "Dashboard & Indicators", description: "Accounts, operation history, and indicator charts built with Highcharts." },
          ],
          status: "In production",
        },
        {
          title:           "Skinalliance 2025 Event App",
          category:        "Event App · Mobile",
          tags:            ["Angular 20", "Ionic 8", "Capacitor", "TypeScript", "Google Maps", "ngx-translate", "Mobile App"],
          description:     "Mobile app for the Skinalliance Central America & Andean Region 2025 conference: event information, venue locations, and a shared photo feed for attendees.",
          fullDescription: "Freelance project developed for the Skinalliance Central America & Andean Region 2025 conference. The app gave attendees the event information in one place, showed the location of each event on a map, and let them upload photos to share with other attendees. It was built with Angular and Ionic, packaged for Android and iOS with Capacitor, with content in Spanish and English. Source code and screenshots are not public to protect the client's information.",
          specs: [
            { title: "Event Information", description: "Agenda, speakers, travel, and transport details for attendees in one place." },
            { title: "Venue Maps",        description: "Location of each event with a Google Maps integration." },
            { title: "Shared Photos",     description: "Attendees upload photos from their device and share them with other attendees." },
            { title: "Bilingual Content", description: "Spanish and English content with ngx-translate." },
          ],
          status: "Delivered (2025)",
        },
        {
          title:           "Gestores Empresas",
          category:        "Business Services Platform",
          tags:            ["Next.js", "TypeScript", "React", "Responsive Design", "SEO", "Business Website", "Corporate Platform"],
          description:     "Corporate website developed for a business consulting and financial advisory company, focused on service presentation, lead generation, and digital presence.",
          fullDescription: "Gestores Empresas is a corporate website developed for a company specialized in business consulting, financial advisory, accounting services, and tax management. The platform was designed to strengthen the company's digital presence, clearly communicate its services, and improve customer acquisition through a modern and responsive user experience. The project focused on delivering a professional corporate identity with a responsive design, WhatsApp calls to action for direct contact, and an SEO foundation for search and social visibility.",
          imageAlt:        "Corporate website for business consulting, accounting, and financial advisory services.",
          specs: [
            { title: "Corporate Presence",    description: "Professional digital platform designed to showcase business and financial advisory services." },
            { title: "Lead Generation",       description: "Structured service presentation with WhatsApp calls to action focused on customer acquisition." },
            { title: "Responsive Experience", description: "Optimized user experience across desktop, tablet, and mobile devices." },
            { title: "SEO Foundation",        description: "Page metadata, Open Graph, and Twitter cards for search engine and social media visibility." },
          ],
          status: "Production",
        },
        {
          title:           "Alta Montaña ERP",
          category:        "Enterprise Resource Planning",
          tags:            ["Angular 20", "TypeScript", "RxJS", "Node.js", "Express 5", "MySQL", "Jest", "REST API", "ERP"],
          description:     "Multi-company management platform for businesses of the same owner: installment sales, payments, inventory, workshop operations, and payroll.",
          fullDescription: "Alta Montaña ERP is a multi-company business management platform built for businesses that share the same owner: a bicycle sales and workshop company and a plant nursery. Every business runs on the same system, which covers inventory with stock alerts, workshop service orders, installment sales, payments with cash, card, Yape, Plin, and bank transfer, electronic sales receipts (boletas) and credit notes, PDF receipts with QR codes, Excel exports, payroll with lateness deductions, expenses, and loans. The frontend is built with Angular 20 and the REST API with Node.js, Express 5, and MySQL, covered by Jest tests. The platform replaced disconnected manual processes with a single system that gives the owner visibility across all of the businesses.",
          imageAlt:        "ERP dashboard for bicycle sales, workshop operations, inventory, payroll, and financial management.",
          specs: [
            { title: "Multi-Company Platform", description: "One system for several businesses of the same owner, with user roles and permissions." },
            { title: "Sales & Payments",       description: "Installment sales, payments with cash, card, Yape, Plin, and transfer, plus electronic receipts (boletas) and credit notes." },
            { title: "Receipts & Reports",     description: "PDF receipts with QR codes, Excel exports, and business reports." },
            { title: "Operations",             description: "Inventory with stock alerts, workshop service orders, payroll with lateness deductions, expenses, and loans." },
          ],
          status: "Production",
        },
      ],
    },
    explorations: {
      eyebrow: "// 03_learning",
      sectionTitle: "Currently learning",
      items: [
        {
          title: "Deepening React & Next.js",
          description: "Learning modern React ecosystem to expand opportunities in global frontend roles.",
        },
        {
          title: "Frontend Testing",
          description: "Learning Jest and Cypress to improve application reliability, maintainability, and deployment confidence.",
        },
        {
          title: "AI-Powered Applications",
          description: "Exploring LLM integrations, AI agents, and intelligent workflows for modern business applications.",
        },
        {
          title: "Software Architecture",
          description: "Improving application scalability through modular design, clean architecture, and maintainable frontend patterns.",
        },
      ],
    },
    contact: {
      eyebrow:      "// 06_contact",
      sectionTitle: "Contact",
      subtitle:     "System ready to receive input. Reach out for technical collaborations, architecture consultation, or general inquiries.",
      labelName:    "Name",
      labelEmail:   "Email",
      labelMessage: "Message",
      placeholderName:    "Your name",
      placeholderEmail:   "you@example.com",
      placeholderMessage: "Tell me about your project or idea",
      submitIdle:         "Send message",
      submitSending:      "Sending...",
      successTitle:       "Message Transmitted Successfully",
      successSubtitle:    "Packet received and acknowledged by host.",
      successLines: [
        "Handshake initiated",
        "Encrypting payload",
        "Transmitting data",
        "Verifying checksum",
      ],
      successTerminated: "Connection terminated gracefully.",
      sendAnother:       "Send Another Message",
      errorName:    "Name required",
      errorEmail:   "Email required",
      errorEmailInvalid: "Invalid email address",
      errorMessage: "Message required",
      errorSend: "Transmission failed. Try again.",
      errorRateLimit: "Too many messages. Please wait a few minutes and try again.",
    },
    footer: {
      copyright: "© 2026 Jean Pierre Huapaya",
    },
    intro: {
      boot: "> SYSTEM BOOT SEQUENCE",
      version: "v1.0.1 // PORTFOLIO_MATRIX",
      loading: "LOADING PORTFOLIO...",
      skip: "Skip",
    },
  },

  es: {
    nav: {
      about:      "Inicio",
      skills:     "Habilidades",
      experience: "Experiencia",
      projects:   "Proyectos",
      contact:    "Contacto",
      toggleTheme: "Cambiar tema",
      openMenu:    "Abrir menú",
      closeMenu:   "Cerrar menú",
      githubProfile: "Perfil de GitHub",
      linkedinProfile: "Perfil de LinkedIn",
    },
    hero: {
      role:        "Desarrollador Frontend",
      headline:    "Desarrollador Frontend creando apps web y móviles",
      headlineAccent: "con Angular e Ionic.",
      body: "Desarrollador frontend con experiencia en la creación de aplicaciones utilizando Angular, Ionic y TypeScript. He desarrollado sistemas CRM con control de acceso basado en roles y aplicaciones móviles para plataformas fintech, priorizando el rendimiento, la usabilidad y una arquitectura limpia. Cuento con experiencia en la integración de API REST, la gestión de flujos de autenticación y la programación reactiva con RxJS. Me apasiona crear productos escalables y ofrecer experiencias de usuario de alta calidad en entornos remotos.",
      ctaProjects: "Ver proyectos",
      ctaContact:  "Contáctame",
      ctaCV:       "Descargar CV",
      systemStatus: "Estado del Sistema",
      coreStack:    "Stack Principal",
      statusItems: [
        { label: "Ubicación",      value: "Lima, Perú (UTC-5) · Remoto" },
        { label: "Disponibilidad", value: "Abierto a Ofertas" },
        { label: "Respuesta",      value: "< 24h" },
      ],
    },
    skills: {
      eyebrow: "// 02_habilidades",
      sectionTitle: "Habilidades",
      categories: [
        { title: "Sistemas Frontend"       },
        { title: "Infraestructura Backend" },
        { title: "DevOps & Herramientas"   },
        { title: "Prácticas"               },
      ],
    },
    experience: {
      eyebrow: "// 04_experiencia",
      sectionTitle: "Experiencia",
      companies: [
        {
          company: "Billex",
          roles: [
            {
              title:       "Desarrollador Frontend",
              period:      "Sep 2023 — Actualidad",
              description: "Desarrollo y mantengo un sistema CRM fintech con múltiples módulos operativos para usuarios internos.",
              metric: {
                value: "55 → 35 min",
                label: "Tiempo promedio de procesamiento operativo, tras optimizar los flujos de usuario y el rendimiento del frontend.",
              },
              bullets: [
                "Desarrollé y mejoré módulos para operaciones, ejecutivos, proveedores y flujos de trabajo contables.",
                "Implementé sistemas de control de acceso y permisos basados en roles para diferentes perfiles de usuario.",
                "Desarrollé la app móvil de Billex con Ionic y Angular para los clientes de la plataforma.",
                "Integré API REST con autenticación, gestión de sesiones y validación de permisos.",
              ],
              project: "billex",
            },
            {
              title:       "Practicante de Desarrollo Frontend",
              period:      "2021 — 2023", // TODO(JP): mes (mes de inicio y fin)
              description: "Comencé como practicante de desarrollo frontend, contribuyendo a los módulos de CRM y adquiriendo experiencia en Angular e integración de API.",
              bullets:     [], // TODO(JP): agregar 1-2 bullets (no están en el CV)
            },
          ],
        },
        {
          company: "Skinalliance — Centroamérica y Región Andina",
          roles: [
            {
              title:       "Desarrollador de aplicaciones móviles (Freelance)",
              period:      "2025", // TODO(JP): mes (Mmm 2025 — Mmm 2025)
              description: "Desarrollé la app móvil de la conferencia de dermatología Skinalliance Centroamérica y Región Andina 2025.",
              bullets: [
                "Implementé la programación de eventos y la gestión de ponentes.",
                "Integré Google Maps para el seguimiento de la ubicación de los eventos.",
                "Desarrollé funciones para compartir archivos y fotos entre usuarios.",
                "Diseñé una experiencia móvil intuitiva utilizando Ionic y Angular.",
              ],
              project: "skinalliance",
            },
          ],
        },
        {
          company: "Cliente independiente — Lima, Perú", // TODO(JP): nombre del cliente/evento
          roles: [
            {
              title:       "Desarrollador Web (Freelance)",
              period:      "2025", // TODO(JP): mes (Mmm 2025 — Mmm 2025)
              description: "Creé una aplicación web para un congreso de dermatología en Lima, Perú.",
              bullets: [
                "Desarrollé una aplicación interactiva de cuestionarios en tiempo real (al estilo Kahoot) para la participación del público en directo.",
                "Creé una plataforma web que muestra galerías de fotos dinámicas utilizando contenido basado en API.",
              ],
            },
          ],
        },
        {
          company: "Distribuidora Xavi S.A.C.",
          roles: [
            {
              title:       "Gerente General",
              period:      "2020 — 2022", // TODO(JP): mes (mes de inicio y fin)
              description: "Gestioné las operaciones de una empresa de distribución de snacks durante el período de la COVID-19.",
              bullets: [
                "Supervisé la logística, los proveedores y las operaciones diarias.",
                "Coordiné los procesos de distribución para los mercados mayoristas.",
                "Mantuve la continuidad del negocio durante un período crítico.",
              ],
            },
          ],
        },
      ],
    },
    projects: {
      eyebrow:         "// 05_proyectos",
      sectionTitle:    "Proyectos",
      liveDeploy:               "Demo en vivo",
      source:                   "Código fuente",
      privateCode:              "Código privado",
      noPublicDemo:             "Sin demo pública",
      noPreview:                "Capturas privadas — datos del cliente",
      previewType:              "Tipo",
      viewDetails:              "Ver detalle",
      close:            "Cerrar",
      overview:         "Resumen",
      keySpecs:         "Características clave",
      detailLive:       "Ver demo en vivo",
      detailSource:     "Ver código fuente",
      stack:            "Stack tecnológico",
      status:           "Estado",
      detailFooter:     "PROJECT_DETAILS_VIEW",
      projectList: [
        {
          title:           "Angular CRM Platform",
          category:        "Plataforma CRM",
          tags:            ["Angular 20", "TypeScript", "RxJS", "Autenticación JWT", "TailwindCSS", "CRM"],
          description:     "Aplicación CRM moderna construida con Angular 20, con autenticación, control de acceso basado en roles, flujos Kanban, dashboards y gestión de estado reactiva.",
          fullDescription: "Mini Personal CRM es un proyecto de portafolio desarrollado para mostrar arquitectura Angular moderna y prácticas de ingeniería frontend. La aplicación centraliza la gestión de clientes, seguimiento de ventas, organización de tareas y administración de usuarios en una interfaz responsiva orientada a negocios. El proyecto se enfoca en escalabilidad, mantenibilidad y patrones modernos de Angular, incluyendo componentes standalone, signals, lazy loading, autenticación basada en roles y flujos de datos reactivos con RxJS.",
          imageAlt:        "Panel CRM Angular con contactos, pipeline de ventas Kanban, analíticas, autenticación y control de acceso basado en roles.",
          specs: [
            { title: "Autenticación",       description: "Autenticación JWT, guardas de rutas, interceptores HTTP y control de acceso basado en roles." },
            { title: "Flujos CRM",          description: "Contactos, oportunidades, tareas, pipelines Kanban y gestión de flujos de trabajo empresariales." },
            { title: "Angular Moderno",     description: "Construido con Angular 20 usando Signals, Componentes Standalone, estrategia OnPush y lazy loading." },
            { title: "Panel de Analíticas", description: "Gráficos interactivos y métricas de negocio usando Chart.js y flujos de datos reactivos." },
          ],
          status: "Demo en Vivo",
        },
        {
          title:           "Billex Mobile App",
          category:        "Fintech · App móvil",
          tags:            ["Angular 19", "Ionic 8", "Capacitor", "TypeScript", "RxJS", "Highcharts", "Pusher", "Fintech"],
          description:     "Aplicación móvil para que los clientes de Bill Financial Services coticen operaciones de cambio de dólares y sigan cada una desde la solicitud hasta su cierre.",
          fullDescription: "Billex es la aplicación móvil de Bill Financial Services, donde trabajo como desarrollador frontend. Los clientes la usan para registrarse, cotizar operaciones de cambio de dólares y seguir cada paso del proceso hasta completarlo. Desarrollo y mantengo la aplicación con Angular e Ionic, empaquetada para Android e iOS con Capacitor, con foco en un flujo de operación claro, actualizaciones de estado en tiempo real y una experiencia confiable en dispositivos móviles. El código fuente y las capturas no son públicos para proteger los datos de los clientes.",
          specs: [
            { title: "Registro de clientes",       description: "Flujos de registro, inicio de sesión y recuperación de contraseña pensados para móvil." },
            { title: "Cambio de divisas",          description: "Cotización de cambio de dólares y seguimiento paso a paso de cada operación." },
            { title: "Tiempo real",                description: "Cambios de estado de las operaciones enviados a la app sin recargar manualmente." },
            { title: "Panel e indicadores",        description: "Cuentas, historial de operaciones y gráficos de indicadores con Highcharts." },
          ],
          status: "En producción",
        },
        {
          title:           "Skinalliance 2025 Event App",
          category:        "App de eventos · Móvil",
          tags:            ["Angular 20", "Ionic 8", "Capacitor", "TypeScript", "Google Maps", "ngx-translate", "App móvil"],
          description:     "Aplicación móvil para la conferencia Skinalliance Centroamérica y Región Andina 2025: información del evento, ubicación de las sedes y galería de fotos compartida entre asistentes.",
          fullDescription: "Proyecto freelance desarrollado para la conferencia Skinalliance Centroamérica y Región Andina 2025. La aplicación reunía la información del evento en un solo lugar, mostraba la ubicación de cada evento en un mapa y permitía a los asistentes subir fotos para compartirlas con los demás. Se construyó con Angular e Ionic, empaquetada para Android e iOS con Capacitor, con contenido en español e inglés. El código fuente y las capturas no son públicos para proteger la información del cliente.",
          specs: [
            { title: "Información del evento", description: "Agenda, speakers, viajes y traslados para los asistentes en un solo lugar." },
            { title: "Mapas de sedes",         description: "Ubicación de cada evento con integración de Google Maps." },
            { title: "Fotos compartidas",      description: "Los asistentes suben fotos desde su dispositivo y las comparten con los demás." },
            { title: "Contenido bilingüe",     description: "Contenido en español e inglés con ngx-translate." },
          ],
          status: "Entregado (2025)",
        },
        {
          title:           "Gestores Empresas",
          category:        "Plataforma de Servicios Empresariales",
          tags:            ["Next.js", "TypeScript", "React", "Diseño responsivo", "SEO", "Sitio corporativo", "Plataforma corporativa"],
          description:     "Sitio web corporativo desarrollado para una empresa de consultoría empresarial y asesoría financiera, enfocado en presentación de servicios, generación de leads y presencia digital.",
          fullDescription: "Gestores Empresas es un sitio web corporativo desarrollado para una empresa especializada en consultoría empresarial, asesoría financiera, servicios contables y gestión tributaria. La plataforma fue diseñada para fortalecer la presencia digital de la empresa, comunicar claramente sus servicios y mejorar la captación de clientes mediante una experiencia de usuario moderna y responsiva. El proyecto se centró en entregar una identidad corporativa profesional con diseño responsivo, llamadas a la acción por WhatsApp para el contacto directo y una base SEO para la visibilidad en buscadores y redes sociales.",
          imageAlt:        "Sitio web corporativo para consultoría empresarial, contabilidad y servicios de asesoría financiera.",
          specs: [
            { title: "Presencia Corporativa",  description: "Plataforma digital profesional diseñada para exhibir servicios empresariales y de asesoría financiera." },
            { title: "Generación de Leads",    description: "Presentación estructurada de servicios con llamadas a la acción por WhatsApp enfocadas en la captación de clientes." },
            { title: "Experiencia Responsiva", description: "Experiencia de usuario optimizada para escritorio, tablet y dispositivos móviles." },
            { title: "Base SEO",               description: "Metadatos de página, Open Graph y Twitter cards para la visibilidad en buscadores y redes sociales." },
          ],
          status: "Producción",
        },
        {
          title:           "Alta Montaña ERP",
          category:        "Planificación de Recursos Empresariales",
          tags:            ["Angular 20", "TypeScript", "RxJS", "Node.js", "Express 5", "MySQL", "Jest", "API REST", "ERP"],
          description:     "Plataforma de gestión multiempresa para negocios de un mismo dueño: ventas en cuotas, pagos, inventario, operaciones de taller y planilla.",
          fullDescription: "Alta Montaña ERP es una plataforma de gestión multiempresa construida para negocios de un mismo dueño: una empresa de venta y taller de bicicletas y un vivero. Todos los negocios funcionan sobre el mismo sistema, que cubre inventario con alertas de stock, órdenes de servicio del taller, ventas en cuotas, pagos en efectivo, tarjeta, Yape, Plin y transferencia, boletas electrónicas y notas de crédito, comprobantes en PDF con código QR, exportación a Excel, planilla con descuentos por tardanza, gastos y préstamos. El frontend está construido con Angular 20 y la API REST con Node.js, Express 5 y MySQL, con tests en Jest. La plataforma reemplazó procesos manuales desconectados por un único sistema que le da al dueño visibilidad sobre todos sus negocios.",
          imageAlt:        "Panel de ERP para venta de bicicletas, operaciones de taller, inventario, nómina y gestión financiera.",
          specs: [
            { title: "Plataforma multiempresa", description: "Un solo sistema para varios negocios de un mismo dueño, con roles y permisos de usuario." },
            { title: "Ventas y pagos",          description: "Ventas en cuotas, pagos en efectivo, tarjeta, Yape, Plin y transferencia, además de boletas electrónicas y notas de crédito." },
            { title: "Comprobantes y reportes", description: "Comprobantes en PDF con código QR, exportación a Excel y reportes del negocio." },
            { title: "Operaciones",             description: "Inventario con alertas de stock, órdenes de servicio del taller, planilla con descuentos por tardanza, gastos y préstamos." },
          ],
          status: "Producción",
        },
      ],
    },
    explorations: {
      eyebrow: "// 03_aprendiendo",
      sectionTitle: "Aprendiendo ahora",
      items: [
        {
          title: "Profundizando en React y Next.js",
          description: "Aprendiendo el ecosistema moderno de React para ampliar oportunidades en roles frontend globales.",
        },
        {
          title: "Testing Frontend",
          description: "Aprendiendo Jest y Cypress para mejorar la confiabilidad, mantenibilidad y confianza en el despliegue de aplicaciones.",
        },
        {
          title: "Aplicaciones con IA",
          description: "Explorando integraciones de LLM, agentes de IA y flujos de trabajo inteligentes para aplicaciones de negocio modernas.",
        },
        {
          title: "Arquitectura de Software",
          description: "Mejorando la escalabilidad de aplicaciones mediante diseño modular, arquitectura limpia y patrones de frontend mantenibles.",
        },
      ],
    },
    contact: {
      eyebrow:      "// 06_contacto",
      sectionTitle: "Contacto",
      subtitle:     "Sistema listo para recibir datos. Contáctame para colaboraciones técnicas, consultoría de arquitectura o consultas generales.",
      labelName:    "Nombre",
      labelEmail:   "Correo",
      labelMessage: "Mensaje",
      placeholderName:    "Tu nombre",
      placeholderEmail:   "tu@correo.com",
      placeholderMessage: "Cuéntame sobre tu proyecto o idea",
      submitIdle:         "Enviar mensaje",
      submitSending:      "Enviando...",
      successTitle:       "Mensaje Transmitido Exitosamente",
      successSubtitle:    "Paquete recibido y confirmado por el host.",
      successLines: [
        "Iniciando protocolo",
        "Cifrando datos",
        "Transmitiendo mensaje",
        "Verificando suma de comprobación",
      ],
      successTerminated: "Conexión terminada correctamente.",
      sendAnother:       "Enviar Otro Mensaje",
      errorName:    "Nombre requerido",
      errorEmail:   "Correo requerido",
      errorEmailInvalid: "Correo inválido",
      errorMessage: "Mensaje requerido",
      errorSend: "Error al enviar el mensaje. Inténtalo nuevamente.",
      errorRateLimit: "Demasiados mensajes. Espera unos minutos e inténtalo de nuevo.",
    },
    footer: {
      copyright: "© 2026 Jean Pierre Huapaya",
    },
    intro: {
      boot: "> SECUENCIA DE ARRANQUE",
      version: "v1.0.1 // PORTFOLIO_MATRIX",
      loading: "CARGANDO PORTAFOLIO...",
      skip: "Saltar",
    },
  },
} as const;

export type Lang = keyof typeof translations;
export type Translations = typeof translations.en;

export const portfolioData = {
  es: {
    nav: {
      about: "Sobre mí",
      experience: "Experiencia",
      skills: "Habilidades",
      projects: "Proyectos",
      articles: "Artículos",
      education: "Formación",
      ai: "Preguntale a mi IA",
      contact: "Contacto",
    },
    hero: {
      greeting: "Hola, soy",
      name: "Milagros Alvarez",
      role: "Fullstack Developer",
      description: "Desarrolladora fullstack con experiencia sólida en NestJS, TypeScript y testing automatizado. Me enfoco en llevar features de punta a punta, con arquitectura clara y código de calidad.",
      downloadCV: "Descargar CV",
      stats: [
        { value: 2, prefix: "+", label: "Años de experiencia" },
        { value: 10, prefix: "+", label: "Proyectos" },
        { value: 2000, prefix: "+", label: "Contribuciones en GitHub" }
      ]
    },
    about: {
      title: "Detrás del Código",
      image: "/profile.jpg", 
      text: [
        "Soy Técnica Universitaria en Desarrollo de Aplicaciones y estudiante de Ingeniería en Sistemas en la UNICEN. Hoy trabajo como **Fullstack Developer en Bord LATAM**, donde llevo features de punta a punta dentro de un squad: analizo requerimientos, planifico la solución a nivel arquitectura e implemento backend y frontend.",
        "Mi stack de todos los días es **NestJS, TypeScript, Sequelize y Flyway** en el backend, con **Tailwind CSS** en el frontend y **Jest y Playwright** para asegurar la calidad. También tengo una base sólida en **Java (Spring Boot) y Python**, que consolidé en mi paso por Magno (Software Solutions).",
        "No solo escribo código; diseño soluciones. Me apasiona el **trabajo en equipo, la calidad y las Metodologías Ágiles** para que cada entrega aporte valor real y sea mantenible a largo plazo."
      ]
    },
    experience: {
      title: "Trayectoria Profesional",
      items: [
        {
          role: "Fullstack Developer",
          company: "Bord LATAM",
          date: "Junio 2026 - Presente",
          responsibilities: [
            "Desarrollo de nuevas features y mantenimiento de las plataformas de la compañía, llevándolas de punta a punta dentro de un squad.",
            "Análisis de requerimientos y planificación de la solución a nivel arquitectura.",
            "Backend con NestJS y TypeScript; modelado y migraciones de base de datos con Sequelize y Flyway.",
            "Testing unitario con Jest y end-to-end con Playwright; interfaces con Tailwind CSS.",
            "Despliegue con Docker y monitoreo básico en AWS (CloudWatch: instancias, logs y métricas)."
          ],
          softSkills: "Trabajo en equipo, Planificación de soluciones, Resolución analítica de problemas."
        },
        {
          role: "Desarrolladora de Software Fullstack",
          company: "MAGNO (Software Solutions)",
          date: "Febrero 2025 - Octubre 2026",
          responsibilities: [
            "Liderazgo técnico en el diseño de arquitecturas escalables utilizando Java (Spring Boot) y TypeScript (NestJS).",
            "Integración proactiva de modelos de IA para optimizar procesos internos y de clientes.",
            "Desarrollo de interfaces de usuario altamente interactivas con Next.js, React y Tailwind CSS.",
            "Gestión ágil bajo marcos Scrum, asegurando entregas continuas de alto valor."
          ],
          softSkills: "Liderazgo técnico, Comunicación asertiva, Resolución analítica de problemas complejos."
        }
      ]
    },
  skills: {
      headerTitle: "Ecosistema ",
      headerHighlight: "Técnico",
      currentStackLabel: "Mi stack hoy",
      currentStack: [
        { name: "NestJS", icon: "SiNestjs", color: "text-red-500" },
        { name: "TypeScript", icon: "SiTypescript", color: "text-blue-500" },
        { name: "Playwright", icon: "FaTheaterMasks", color: "text-green-400" },
        { name: "Tailwind CSS", icon: "SiTailwindcss", color: "text-cyan-500" },
        { name: "Jest", icon: "SiJest", color: "text-red-500" },
        { name: "AWS", icon: "FaAws", color: "text-orange-400" },
        { name: "Docker", icon: "FaDocker", color: "text-blue-400" },
        { name: "Sequelize", icon: "SiSequelize", color: "text-sky-400" },
        { name: "Flyway", icon: "SiFlyway", color: "text-red-400" }
      ],
      headerSubtitle: "Arquitecturas robustas, código testeado, interfaces intuitivas y soluciones impulsadas por IA.",
      categories: [
        {
          title: "Backend & Arquitectura",
          items: [
            { name: "TypeScript", icon: "SiTypescript", color: "text-blue-500" },
            { name: "NestJS", icon: "SiNestjs", color: "text-red-500" },
            { name: "Java", icon: "FaJava", color: "text-orange-500" },
            { name: "Spring Boot", icon: "SiSpringboot", color: "text-green-500" },
            { name: "Python", icon: "SiPython", color: "text-yellow-400" },
            { name: "FastAPI", icon: "SiFastapi", color: "text-teal-400" }
          ]
        },
        {
          title: "Frontend & UI",
          items: [
            { name: "React", icon: "SiReact", color: "text-cyan-400" },
            { name: "Next.js", icon: "SiNextdotjs", color: "text-white" },
            { name: "Tailwind CSS", icon: "SiTailwindcss", color: "text-cyan-500" },
            { name: "Angular", icon: "SiAngular", color: "text-red-600" }
          ]
        },
        {
          title: "Bases de Datos & Tools",
          items: [
            { name: "PostgreSQL", icon: "SiPostgresql", color: "text-blue-400" },
            { name: "MySQL", icon: "SiMysql", color: "text-blue-500" },
            { name: "JPA", icon: "FaDatabase", color: "text-slate-400" },
            { name: "Sequelize", icon: "SiSequelize", color: "text-sky-400" },
            { name: "Flyway", icon: "SiFlyway", color: "text-red-400" },
            { name: "Prisma ORM", icon: "SiPrisma", color: "text-white" },
            { name: "Git", icon: "SiGit", color: "text-orange-600" },
            { name: "Docker", icon: "FaDocker", color: "text-blue-400" },
            { name: "AWS (CloudWatch)", icon: "FaAws", color: "text-orange-400" },
            { name: "Scrum / Agile", icon: "FaProjectDiagram", color: "text-violet-400" }
          ]
        },
        {
          title: "Testing & Calidad",
          items: [
            { name: "Jest", icon: "SiJest", color: "text-red-500" },
            { name: "Playwright", icon: "FaTheaterMasks", color: "text-green-400" },
            { name: "Pytest", icon: "SiPytest", color: "text-yellow-400" },
            { name: "JUnit", icon: "SiJunit5", color: "text-green-500" }
          ]
        },
        {
          title: "AI & Automatización",
          items: [
            { name: "Langchain", icon: "SiLangchain", color: "text-green-400" },
            { name: "PyTorch", icon: "SiPytorch", color: "text-orange-500" },
            { name: "Hugging Face", icon: "SiHuggingface", color: "text-yellow-400" },
            { name: "OpenAI", icon: "SiOpenai", color: "text-white" },
            { name: "Gemini", icon: "SiGooglegemini", color: "text-blue-400" },
            { name: "Pandas", icon: "SiPandas", color: "text-indigo-400" },
            { name: "Streamlit", icon: "SiStreamlit", color: "text-red-400" },
            { name: "Selenium", icon: "SiSelenium", color: "text-green-500" }
          ]
        }
      ]
    },
    projects: {
      title: "Portfolio de Proyectos",
      liveDemo: "Demo en Vivo",
      viewCode: "Ver Código",
      items: [
        {
          title: "CIRO - Gestión Integral",
          description: "Liderazgo del backend para una plataforma odontológica crítica. Implementación de lógica financiera y administrativa compleja, gestión de turnos y expedientes médicos utilizando Java y Spring Boot.",
          link: "https://github.com/magnoitsystems/ciro-backend",
          demo: "https://ciro-frontend.vercel.app/",
          image: "/ciro.png" 
        },
        {
          title: "Galpón Vial Municipal",
          description: "Sistema de digitalización para procesos de auditoría y control de stock en el sector público. Proyecto de mis Prácticas Profesionales Supervisadas (PPS) para la Municipalidad de Lobería. Desarrollado con NestJS para un backend robusto y React para una interfaz administrativa eficiente.",
          link: "https://github.com/malvarezgayral/galponvial-intranet-backend",
          demo: "https://galponvial.loberia.gob.ar/login",
          image: "/galpon.png"
        },
        {
          title: "Project Tasks Assistant (AI)",
          description: "Agente inteligente con RAG (Retrieval-Augmented Generation). Permite gestionar proyectos y sprints mediante un chatbot que analiza métricas y genera reportes basados en el contexto real de las tareas.",
          link: "https://github.com/Milialvarez/project-tasks-assistant",
          demo: "#",
          image: "/project.jpeg"
        },
        {
          title: "Prompt Injection Detector",
          description: "Firewall de seguridad para LLMs. Gateway desarrollado con Machine Learning que intercepta y analiza prompts en tiempo real para prevenir ataques de inyección y filtrar contenido malicioso.",
          link: "https://github.com/Milialvarez/prompt-injection-detector",
          demo: "https://prompt-injection-detector.streamlit.app/",
          image: "/prompt.png"
        },
        {
          title: "Agapanthus Departments",
          description: "Plataforma premium de alquileres temporarios con enfoque en UX/UI. Incluye sistema de reseñas, gestión de disponibilidad y almacenamiento persistente en PostgreSQL mediante Prisma ORM.",
          link: "https://github.com/magnoitsystems/Agapanthus-Departments",
          demo: "https://www.agapanthuslasmarias.com/",
          image: "/agapanthus.png"
        },
        {
          title: "Flora Cordeiro Inmobiliaria",
          description: "Solución integral para gestión inmobiliaria. Manejo de sesiones seguras, CRUD avanzado de propiedades y formularios dinámicos integrados con una arquitectura Next.js escalable.",
          link: "https://github.com/magnoitsystems/Flora-inmobiliaria",
          demo: "https://flora-cordeiro-inmobiliaria.vercel.app/",
          image: "/flora.png"
        },
        {
          title: "Jornadas Interhospitalarias",
          description: "Sistema de soporte para congresos médicos. Gestión de registros, generación automática de credenciales y plataforma de subida de manuscritos científicos con panel de administración diferenciado.",
          link: "https://github.com/magnoitsystems/proyecto-jornadas-interhospitalarias",
          demo: "#",
          image: "/jornadas.png"
        }
      ]
    },
    articles: {
      title: "Artículos",
      subtitle: "Lo que aprendo en el día a día, escrito para compartirlo.",
      readHere: "Leer aquí",
      viewOnLinkedIn: "Ver en LinkedIn",
      readingTime: "min de lectura",
      items: [
        {
          slug: "guia-observabilidad-nestjs-docker-cloudwatch",
          cover: "/articles/observabilidad-portada.jpg",
          title: "Guía de Observabilidad y Diagnóstico de Errores con NestJS, Docker y AWS CloudWatch",
          platform: "LinkedIn",
          date: "Octubre 2026",
          summary: "Cómo pasar del console.log local a un logging estructurado en producción: Winston con nest-winston, contexto de request con AsyncLocalStorage, logs en JSON desde Docker hacia CloudWatch y diagnóstico de un error a partir de un requestId con Logs Insights.",
          tags: ["NestJS", "Winston", "Docker", "AWS CloudWatch", "Observabilidad"],
          url: "https://www.linkedin.com/pulse/gu%C3%ADa-de-observabilidad-y-diagn%C3%B3stico-errores-con-nestjs-alvarez-z1sgf/"
        }
      ]
    },
    education: {
      title: "Educación Académica",
      items: [
        {
          degree: "Ingeniería de Sistemas",
          institution: "UNICEN",
          date: "2025 - Presente (cursando entre 2.º y 4.º año por equivalencias)",
          description: "Ciencias de la computación, diseño de algoritmos y arquitecturas de software a gran escala."
        },
        {
          degree: "Tecnicatura Univ. en Desarrollo de Apps",
          institution: "UNICEN",
          date: "2023 - 2026 (Graduada en marzo de 2026)",
          description: "Desarrollo Fullstack, bases de datos y metodologías ágiles. Cursada finalizada en diciembre de 2024; título tras completar las PPS."
        }
      ],
      certifications: {
        title: "Logros y Certificados",
        downloadLabel: "Descargar certificado",
        list: [
          { 
            name: "EF Set English C1 (Advanced)", 
            icon: "🇬🇧",
            description: "Acreditación internacional de nivel avanzado.", 
            file: "/EF SET Certificate Milagros Alvarez.pdf" 
          },
          { 
            name: "QA Testing", 
            icon: "🔍",
            description: "IT School. Creación de casos de prueba, reportes de bugs, etc", 
            file: "/Testing QA - Milagros Alvarez.pdf"
          },
          { 
            name: "Fundamentos de Automatización", 
            icon: "🤖",
            description: "IT School. Fundamentos teóricos de RPA", 
            file: "/Fundamentos de la Automatización - Milagros Alvarez.pdf"
          }
        ]
      }
    },
    ai: {
      title: "Consultora de Perfil (AI)",
      description: "¿Tenés dudas sobre mi experiencia o stack técnico? Mi asistente puede responderte en tiempo real, desde cualquier parte de la página.",
      button: "Abrir asistente",
      suggestionsLabel: "Probá preguntando:",
      suggestions: [
        "¿Qué hace Milagros en Bord?",
        "¿Cuál es su stack principal?",
        "¿Qué experiencia tiene con testing?",
        "¿Qué proyectos destacados tiene?"
      ]
    },
    copilot: {
      title: "Asistente de Milagros",
      subtitle: "Respuestas en tiempo real sobre su perfil",
      openLabel: "Abrir asistente",
      closeLabel: "Cerrar",
      clearLabel: "Nueva conversación",
      sendLabel: "Enviar",
      stopLabel: "Detener",
      placeholder: "Preguntá sobre su perfil…",
      emptyTitle: "¿En qué te puedo ayudar?",
      emptyHint: "Respondo con información real del perfil de Milagros.",
      suggestionsLabel: "Preguntas sugeridas",
      quickLabel: "Accesos rápidos",
      thinking: "Pensando…",
      copied: "¡Email copiado!",
      disclaimer: "Respuestas generadas por IA, pueden contener errores.",
      genericError: "Lo siento, hubo un problema al procesar la respuesta.",
      connectionError: "Error de conexión. Intentalo de nuevo.",
      actions: {
        goto_about: "Sobre mí",
        goto_experience: "Ver experiencia",
        goto_skills: "Ver stack",
        goto_projects: "Ver proyectos",
        goto_articles: "Ver artículos",
        goto_education: "Ver formación",
        goto_contact: "Ir a contacto",
        copy_email: "Copiar email",
        open_linkedin: "Abrir LinkedIn",
        open_github: "Abrir GitHub",
        download_cv: "Descargar CV",
        open_article: "Leer el artículo"
      }
    },
    contact: {
      title: "Construyamos algo escalable",
      subtitle: "¿Tenés un proyecto en mente o solo querés saludar? ¡Hablemos!",
      button: "Enviar Mail",
      email: "milagrosalvarez2604@gmail.com"
    }
  },
  en: {
    nav: {
      about: "About",
      experience: "Experience",
      skills: "Skills",
      projects: "Projects",
      articles: "Articles",
      education: "Education",
      ai: "Ask my AI",
      contact: "Contact",
    },
    hero: {
      greeting: "Hi, I'm",
      name: "Milagros Alvarez",
      role: "Fullstack Developer",
      description: "Fullstack developer with solid experience in NestJS, TypeScript and automated testing. I focus on delivering features end to end, with clear architecture and quality code.",
      downloadCV: "Download CV",
      stats: [
        { value: 2, prefix: "+", label: "Years of experience" },
        { value: 10, prefix: "+", label: "Projects" },
        { value: 2000, prefix: "+", label: "GitHub contributions" }
      ]
    },
    about: {
      title: "Behind the Code",
      image: "/profile.jpg",
      text: [
        "I am a University Technician in Application Development and a Systems Engineering student at UNICEN. Today I work as a **Fullstack Developer at Bord LATAM**, delivering features end to end within a squad: I analyze requirements, plan the architectural solution and implement both backend and frontend.",
        "My everyday stack is **NestJS, TypeScript, Sequelize and Flyway** on the backend, **Tailwind CSS** on the frontend, and **Jest and Playwright** to ensure quality. I also have a solid foundation in **Java (Spring Boot) and Python**, built during my time at Magno (Software Solutions).",
        "I don't just write code; I design solutions. I am passionate about **teamwork, quality and Agile Methodologies** to ensure every delivery provides long-term value."
      ]
    },
    experience: {
      title: "Professional Path",
      items: [
        {
          role: "Fullstack Developer",
          company: "Bord LATAM",
          date: "June 2026 - Present",
          responsibilities: [
            "Building new features and maintaining the company's platforms, delivering them end to end within a squad.",
            "Requirements analysis and architectural solution planning.",
            "Backend with NestJS and TypeScript; database modeling and migrations with Sequelize and Flyway.",
            "Unit testing with Jest and end-to-end testing with Playwright; UIs with Tailwind CSS.",
            "Docker-based delivery and basic AWS monitoring (CloudWatch: instances, logs and metrics)."
          ],
          softSkills: "Teamwork, Solution planning, Analytical problem solving."
        },
        {
          role: "Fullstack Software Developer",
          company: "MAGNO (Software Solutions)",
          date: "February 2025 - October 2026",
          responsibilities: [
            "Technical leadership in scalable architectures using Spring Boot and NestJS.",
            "Proactive AI integration to optimize internal workflows and client products.",
            "Developing interactive UIs with Next.js and Tailwind CSS.",
            "Agile management under Scrum frameworks for high-value delivery."
          ],
          softSkills: "Technical leadership, Clear architecture communication, Analytical problem solving."
        }
      ]
    },
    skills: {
      headerTitle: "Tech ",
      headerHighlight: "Ecosystem",
      currentStackLabel: "My stack today",
      currentStack: [
        { name: "NestJS", icon: "SiNestjs", color: "text-red-500" },
        { name: "TypeScript", icon: "SiTypescript", color: "text-blue-500" },
        { name: "Playwright", icon: "FaTheaterMasks", color: "text-green-400" },
        { name: "Tailwind CSS", icon: "SiTailwindcss", color: "text-cyan-500" },
        { name: "Jest", icon: "SiJest", color: "text-red-500" },
        { name: "AWS", icon: "FaAws", color: "text-orange-400" },
        { name: "Docker", icon: "FaDocker", color: "text-blue-400" },
        { name: "Sequelize", icon: "SiSequelize", color: "text-sky-400" },
        { name: "Flyway", icon: "SiFlyway", color: "text-red-400" }
      ],
      headerSubtitle: "Robust architectures, intuitive interfaces, and smart AI-driven solutions.",
      categories: [
        {
          title: "Backend & Architecture",
          items: [
            { name: "TypeScript", icon: "SiTypescript", color: "text-blue-500" },
            { name: "NestJS", icon: "SiNestjs", color: "text-red-500" },
            { name: "Java", icon: "FaJava", color: "text-orange-500" },
            { name: "Spring Boot", icon: "SiSpringboot", color: "text-green-500" },
            { name: "Python", icon: "SiPython", color: "text-yellow-400" },
            { name: "FastAPI", icon: "SiFastapi", color: "text-teal-400" }
          ]
        },
        {
          title: "Frontend & UI",
          items: [
            { name: "React", icon: "SiReact", color: "text-cyan-400" },
            { name: "Next.js", icon: "SiNextdotjs", color: "text-white" },
            { name: "Tailwind CSS", icon: "SiTailwindcss", color: "text-cyan-500" },
            { name: "Angular", icon: "SiAngular", color: "text-red-600" }
          ]
        },
        {
          title: "Databases & Tools",
          items: [
            { name: "PostgreSQL", icon: "SiPostgresql", color: "text-blue-400" },
            { name: "MySQL", icon: "SiMysql", color: "text-blue-500" },
            { name: "JPA", icon: "FaDatabase", color: "text-slate-400" },
            { name: "Sequelize", icon: "SiSequelize", color: "text-sky-400" },
            { name: "Flyway", icon: "SiFlyway", color: "text-red-400" },
            { name: "Prisma ORM", icon: "SiPrisma", color: "text-white" },
            { name: "Git", icon: "SiGit", color: "text-orange-600" },
            { name: "Docker", icon: "FaDocker", color: "text-blue-400" },
            { name: "AWS (CloudWatch)", icon: "FaAws", color: "text-orange-400" },
            { name: "Scrum / Agile", icon: "FaProjectDiagram", color: "text-violet-400" }
          ]
        },
        {
          title: "Testing & Quality",
          items: [
            { name: "Jest", icon: "SiJest", color: "text-red-500" },
            { name: "Playwright", icon: "FaTheaterMasks", color: "text-green-400" },
            { name: "Pytest", icon: "SiPytest", color: "text-yellow-400" },
            { name: "JUnit", icon: "SiJunit5", color: "text-green-500" }
          ]
        },
        {
          title: "AI & Automation",
          items: [
            { name: "Langchain", icon: "SiLangchain", color: "text-green-400" },
            { name: "PyTorch", icon: "SiPytorch", color: "text-orange-500" },
            { name: "Hugging Face", icon: "SiHuggingface", color: "text-yellow-400" },
            { name: "OpenAI", icon: "SiOpenai", color: "text-white" },
            { name: "Gemini", icon: "SiGooglegemini", color: "text-blue-400" },
            { name: "Pandas", icon: "SiPandas", color: "text-indigo-400" },
            { name: "Streamlit", icon: "SiStreamlit", color: "text-red-400" },
            { name: "Selenium", icon: "SiSelenium", color: "text-green-500" }
          ]
        }
      ]
    },
    projects: {
      title: "Project Showcase",
      liveDemo: "Live Demo",
      viewCode: "View Code",
      items: [
        {
          title: "CIRO - Management System",
          description: "Backend leadership for a critical dental platform. Implementing complex financial logic, appointment scheduling, and medical records using Java and Spring Boot.",
          link: "https://github.com/magnoitsystems/ciro-backend",
          demo: "https://ciro-frontend.vercel.app/",
          image: "/ciro.png"
        },
        {
          title: "Municipal Road Warehouse",
          description: "Digitalization system for audit processes and stock control in the public sector. Built as my Supervised Professional Internship (PPS) for the Municipality of Lobería, with NestJS for a robust backend and React for an efficient admin interface.",
          link: "https://github.com/malvarezgayral/galponvial-intranet-backend",
          demo: "https://galponvial.loberia.gob.ar/login",
          image: "/galpon.png"
        },
        {
          title: "Project Tasks Assistant (AI)",
          description: "Intelligent agent featuring RAG (Retrieval-Augmented Generation). Manages projects and sprints via a chatbot that analyzes metrics based on real task context.",
          link: "https://github.com/Milialvarez/project-tasks-assistant",
          demo: "#",
          image: "/project.jpeg"
        },
        {
          title: "Prompt Injection Detector",
          description: "AI Security Firewall. A Machine Learning-based gateway that intercepts and analyzes prompts in real-time to prevent injection attacks and filter malicious content.",
          link: "https://github.com/Milialvarez/prompt-injection-detector",
          demo: "https://prompt-injection-detector.streamlit.app/",
          image: "/prompt.png"
        },
        {
          title: "Agapanthus Departments",
          description: "Premium short-term rental platform with a UX/UI focus. Features a review system, availability management, and PostgreSQL storage via Prisma ORM.",
          link: "https://github.com/magnoitsystems/Agapanthus-Departments",
          demo: "https://www.agapanthuslasmarias.com/",
          image: "/agapanthus.png"
        },
        {
          title: "Flora Cordeiro Real Estate",
          description: "Comprehensive real estate management solution. Features secure session handling, advanced property CRUD, and dynamic forms built on a scalable Next.js architecture.",
          link: "https://github.com/magnoitsystems/Flora-inmobiliaria",
          demo: "https://flora-cordeiro-inmobiliaria.vercel.app/",
          image: "/flora.png"
        },
        {
          title: "Pediatric Congress Platform",
          description: "Support system for medical conferences. Handles registration, automated credential generation, and scientific manuscript uploads with a dedicated admin panel.",
          link: "https://github.com/magnoitsystems/proyecto-jornadas-interhospitalarias",
          demo: "#",
          image: "/jornadas.png"
        }
      ]
    },
    articles: {
      title: "Articles",
      subtitle: "What I learn day to day, written to be shared.",
      readHere: "Read here",
      viewOnLinkedIn: "View on LinkedIn",
      readingTime: "min read",
      items: [
        {
          slug: "guia-observabilidad-nestjs-docker-cloudwatch",
          cover: "/articles/observabilidad-portada.jpg",
          title: "Observability and Error Diagnosis Guide with NestJS, Docker and AWS CloudWatch",
          platform: "LinkedIn",
          date: "October 2026",
          summary: "How to move from local console.log to structured production logging: Winston with nest-winston, request context with AsyncLocalStorage, JSON logs from Docker to CloudWatch, and tracking down an error from a requestId with Logs Insights.",
          tags: ["NestJS", "Winston", "Docker", "AWS CloudWatch", "Observability"],
          url: "https://www.linkedin.com/pulse/gu%C3%ADa-de-observabilidad-y-diagn%C3%B3stico-errores-con-nestjs-alvarez-z1sgf/"
        }
      ]
    },
    education: {
      title: "Academic Education",
      items: [
        {
          degree: "Systems Engineering",
          institution: "UNICEN",
          date: "2025 - Present (taking 2nd to 4th year courses via equivalencies)",
          description: "Computer science, algorithm design, and large-scale software architecture."
        },
        {
          degree: "Software Dev University Degree",
          institution: "UNICEN",
          date: "2023 - 2026 (Graduated March 2026)",
          description: "Fullstack development, databases, and agile methodologies. Coursework finished in December 2024; degree awarded after completing the PPS internship."
        }
      ],
      certifications: {
        title: "Achievements",
        downloadLabel: "Download certificate",
        list: [
          { 
            name: "EF Set English C1 (Advanced)", 
            icon: "🇬🇧",
            description: "International accreditation. Proficiency in technical vocabulary.", 
            file: "/EF SET Certificate Milagros Alvarez.pdf" 
          },
          { 
            name: "QA Testing", 
            icon: "🔍",
            description: "IT School. Test cases creation, bugs reports.", 
            file: "/Testing QA - Milagros Alvarez.pdf"
          },
          { 
            name: "Fundamentos de Automatización", 
            icon: "🤖",
            description: "IT School. RPA foundations.", 
            file: "/Fundamentos de la Automatización - Milagros Alvarez.pdf"
          }
        ]
      }
    },
    ai: {
      title: "Profile Consultant (AI)",
      description: "Have questions about my experience or tech stack? My assistant can answer you in real time, from anywhere on the page.",
      button: "Open assistant",
      suggestionsLabel: "Try asking:",
      suggestions: [
        "What does Milagros do at Bord?",
        "What is her main tech stack?",
        "What is her testing experience?",
        "What are her featured projects?"
      ]
    },
    copilot: {
      title: "Milagros' assistant",
      subtitle: "Real-time answers about her profile",
      openLabel: "Open assistant",
      closeLabel: "Close",
      clearLabel: "New conversation",
      sendLabel: "Send",
      stopLabel: "Stop",
      placeholder: "Ask about her profile…",
      emptyTitle: "How can I help you?",
      emptyHint: "I answer using real information from Milagros' profile.",
      suggestionsLabel: "Suggested questions",
      quickLabel: "Quick links",
      thinking: "Thinking…",
      copied: "Email copied!",
      disclaimer: "AI-generated answers, they may contain errors.",
      genericError: "Sorry, there was a problem processing the response.",
      connectionError: "Connection error. Please try again.",
      actions: {
        goto_about: "About me",
        goto_experience: "View experience",
        goto_skills: "View stack",
        goto_projects: "View projects",
        goto_articles: "View articles",
        goto_education: "View education",
        goto_contact: "Go to contact",
        copy_email: "Copy email",
        open_linkedin: "Open LinkedIn",
        open_github: "Open GitHub",
        download_cv: "Download CV",
        open_article: "Read the article"
      }
    },
    contact: {
      title: "Let's Build Something Scalable",
      subtitle: "Got a project in mind or just want to say hi? Let's talk!",
      button: "Say Hello",
      email: "milagrosalvarez2604@gmail.com"
    }
  }
};

export type Language = keyof typeof portfolioData;
export type PortfolioContent = (typeof portfolioData)[Language];

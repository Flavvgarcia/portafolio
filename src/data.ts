export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  category: 'Full-Stack' | 'Microservicios' | 'IA' | 'Plataforma' | 'Sistemas';
  year: string;
  metric?: string;
  note?: string;
  featured?: boolean;
  published: boolean;
  repo?: string;
  status: string;
  team?: string;
  summary: string;
  problem: string;
  solution: string;
  architecture: string[];
  highlights: string[];
  stack: {
    frontend?: string[];
    backend?: string[];
    dataAndAI?: string[];
    infra?: string[];
  };
  screenshots?: string[];
}

export const personalInfo = {
  name: "Flavio García Herrera",
  shortName: "FLAVIO",
  title: "Ingeniero en Sistemas Computacionales · ITM",
  location: "Morelia, Michoacán, México",
  coords: "19.70° N, 101.19° W",
  timezone: "CST (UTC-6)",
  email: "flavv.garciaherrera@gmail.com",
  github: "https://github.com/Flavvgarcia",
  linkedin: "https://www.linkedin.com/in/flavio-garcia-herrera-96904b3b1",
  avatar: "/avatar-flavio.png",
  photo: "/foto-flavio.jpeg",
  bio: "Desarrollador full-stack enfocado en arquitectura modular, inteligencia artificial y desarrollo asistido por agentes de programación. Construyo sistemas mantenibles guiados por patrones de diseño.",
  status: "Disponible para proyectos",
  education: "Instituto Tecnológico de Morelia (TecNM) · Ingeniería en Sistemas Computacionales · Especialidad en Ingeniería de Software",
  languages: ["Español (Nativo)", "Inglés (Técnico y conversación)"]
};

export const projects: Project[] = [
  {
    slug: "hydroclean-os",
    title: "HydroClean OS",
    subtitle: "Gestión de lavandería industrial con recomendador híbrido (Random Forest + reglas) y asistente NLP contextual.",
    category: "Full-Stack",
    year: "2026",
    metric: "97.33% precisión",
    note: "proyecto favorito",
    featured: true,
    published: true,
    repo: "https://github.com/Flavvgarcia/topicos-web-movil",
    status: "Completado (v1.0 y v2.0)",
    summary: "Sistema modular full-stack dentro del repositorio topicos-web-movil (carpeta lavanderia-industrial) para operar procesos de lavandería industrial con recomendación inteligente y asistente conversacional.",
    problem: "La asignación manual de ciclos de lavado y reglas sanitarias (por ejemplo, ropa hospitalaria o lino fino) genera inconsistencias operativas y retrabajo.",
    solution: "Se construyó un monolito modular en Django con cliente Flutter multiplataforma (escritorio y web) que combina un modelo Random Forest con reglas de negocio desacopladas y un chat NLP que consulta al recomendador sin saltarse sus validaciones.",
    architecture: [
      "Cliente modular Flutter (Desktop & Web release)",
      "API Django estructurada por dominio",
      "Patrón Strategy: ReglaSanitariaHospitalaria y ReglaProteccionLinoFino",
      "Patrón Adapter: integración del asistente NLP contextual",
      "Patrón Repository: capa de acceso a datos desacoplada",
      "Pipeline CI en GitHub Actions (.github/workflows/ci.yml)"
    ],
    highlights: [
      "Modelo recomendador_lavado.joblib (Random Forest) con 97.33% de precisión en prueba.",
      "Asistente NLP (TF-IDF + regresión logística) enlazado al motor de recomendación.",
      "Entregas versionadas con tags v1.0-proyecto1 y v2.0-proyecto2.",
      "Workflow de CI con jobs backend-docker y flutter-client."
    ],
    stack: {
      frontend: ["Flutter", "Dart", "Flutter Web"],
      backend: ["Django", "Python"],
      dataAndAI: ["SQLite", "PostgreSQL", "Scikit-learn", "Random Forest", "NLP (TF-IDF)"],
      infra: ["Docker", "GitHub Actions"]
    },
    screenshots: []
  },
  {
    slug: "paqueteria-twam",
    title: "Paquetería TWAM",
    subtitle: "Plataforma logística en microservicios para pedidos, flotilla y motor de recomendaciones con IA.",
    category: "Microservicios",
    year: "2026",
    metric: "API Gateway :8080",
    note: "en equipo · ITM",
    featured: true,
    published: true,
    status: "Proyecto colaborativo",
    team: "Colaboración con Carlos, Nai-Wacky y Seth (ITM)",
    summary: "Plataforma logística dividida en microservicios independientes para gestión de pedidos, flotilla y recomendaciones inteligentes, consumida desde una app modular en Flutter.",
    problem: "Separar el crecimiento de pedidos, rutas/flota y lógica de recomendación en un sistema único dificultaba el trabajo paralelo del equipo.",
    solution: "Se diseñó una arquitectura de microservicios orquestada con Docker Compose y un API Gateway unificado en el puerto 8080, permitiendo repositorios de backend y frontend independientes.",
    architecture: [
      "API Gateway (puerto 8080) unificando rutas",
      "Servicio de Pedidos (ciclo de vida cliente y entrega)",
      "Servicio de Flota (gestión de vehículos y desviación máxima de 3.0 km)",
      "Servicio Recomendar (motor inteligente con IA)",
      "Cliente móvil/web modular en Flutter (cliente y repartidor)"
    ],
    highlights: [
      "Verificación de salud de servicios pedidos y flota (19 vehículos en pruebas).",
      "Flujo colaborativo multi-repositorio con configuración por variables .env.",
      "Orquestación local y reproducible mediante Docker Compose."
    ],
    stack: {
      frontend: ["Flutter", "Dart"],
      backend: ["NestJS", "Node.js", "TypeScript"],
      dataAndAI: ["PostgreSQL", "PostGIS", "Motor de IA"],
      infra: ["Docker", "Docker Compose", "API Gateway"]
    },
    screenshots: []
  },
  {
    slug: "ia-vision-artificial",
    title: "IA & Visión Artificial",
    subtitle: "Clasificador CNN de 5 especies animales y videojuego en Python con agente autónomo de esquiva.",
    category: "IA",
    year: "2026",
    metric: "5 clases · 100×100",
    note: "open source",
    featured: true,
    published: true,
    repo: "https://github.com/Flavvgarcia/IA-GarciaHerreraFlavio-main",
    status: "Publicado en GitHub",
    summary: "Colección de prácticas de Inteligencia Artificial centradas en visión por computadora con redes neuronales convolucionales y lógica de agentes en juegos.",
    problem: "Aplicar fundamentos de aprendizaje profundo y toma de decisiones automatizada en problemas visuales e interactivos.",
    solution: "Se entrenó una CNN para clasificar 5 especies animales (monos, arañas, ranas, aves y ballenas) a 100×100 píxeles, acompañada de un juego en Python con IA para esquivar proyectiles.",
    architecture: [
      "Pipeline de preprocesamiento de imágenes (100×100 px)",
      "Red Neuronal Convolucional (CNN) en Python / Jupyter",
      "Bucle de juego y agente autónomo de esquiva en Python"
    ],
    highlights: [
      "Clasificación multiclase de 5 especies animales.",
      "Cuadernos reproducibles documentados en Jupyter Notebook.",
      "Publicado en GitHub en IA-GarciaHerreraFlavio-main."
    ],
    stack: {
      backend: ["Python"],
      dataAndAI: ["CNN", "Scikit-learn", "Jupyter Notebook", "Google Colab"],
      infra: ["Git", "GitHub"]
    },
    screenshots: []
  },
  {
    slug: "sistemas-embebidos",
    title: "Sistemas Embebidos & Ensamblador",
    subtitle: "Programas en ensamblador 8086 (emu8086), ATmega328P AVR y simulaciones digitales en Proteus y Tinkercad.",
    category: "Sistemas",
    year: "2026",
    metric: "8086 · ATmega328P",
    note: "bajo nivel",
    featured: false,
    published: true,
    status: "Completado (ITM)",
    summary: "Proyectos de Lenguajes de Interfaz y lógica digital que abarcan programación en bajo nivel, manejo de interrupciones por hardware y diseño de circuitos simulados.",
    problem: "Comprender y controlar directamente registros, memoria, interrupciones, temporizadores y compuertas lógicas sin capas de abstracción altas.",
    solution: "Se implementaron programas en ensamblador x86 (8086) y AVR (ATmega328P), además de circuitos digitales completos en Proteus y Tinkercad.",
    architecture: [
      "Ensamblador 8086: sumador decimal-a-binario con INT 21h",
      "Ensamblador 8086: calculadora de 5 productos con subrutinas y pila",
      "ATmega328P AVR: secuenciador de 3 LEDs por interrupciones y timers",
      "Circuitos digitales: ALU 4 bits (16+ ops), TMP36 dual 7-seg, riego automático"
    ],
    highlights: [
      "Control directo de timers e interrupciones de hardware en ATmega328P.",
      "Uso de pila y subrutinas estructuradas en emu8086.",
      "Diseño y prueba de lógica digital en Proteus y Tinkercad."
    ],
    stack: {
      backend: ["Ensamblador 8086", "AVR (ATmega328P)", "Arduino Uno"],
      infra: ["emu8086", "Proteus", "Tinkercad"]
    },
    screenshots: []
  },
  {
    slug: "plataforma-estudiantes",
    title: "Plataforma de Estudiantes",
    subtitle: "Sistema modular de gestión académica y colaboración estudiantil.",
    category: "Plataforma",
    year: "2026",
    featured: false,
    published: false,
    status: "Borrador",
    summary: "Cambia published a true cuando completes nombre oficial, descripción, arquitectura, repositorio y stack.",
    problem: "Por documentar.",
    solution: "Por documentar.",
    architecture: [],
    highlights: [],
    stack: {
      backend: ["Django", "PostgreSQL"],
      infra: ["Git", "GitHub"]
    },
    screenshots: []
  }
];

export const publishedProjects = projects.filter((p) => p.published);
export const featuredProjects = publishedProjects.filter((p) => p.featured);

export const techStack = {
  frontend: ["Astro", "React", "Next.js", "TypeScript", "Flutter", "Dart", "Tailwind CSS", "Framer Motion"],
  backend: ["Django", "NestJS", "Node.js", "Laravel", "Python", "PostgreSQL", "SQLite", "Docker"],
  aiAndMethods: [
    "Scikit-learn",
    "CNN",
    "NLP (TF-IDF)",
    "Random Forest",
    "Agentes de IA para código",
    "Strategy / Adapter / Repository",
    "GitHub Actions CI/CD"
  ]
};

export const aiWorkflow = [
  {
    step: "01",
    title: "Contexto estructurado",
    desc: "Documento arquitectura, reglas de diseño y convenciones por proyecto para guiar con precisión a los agentes de programación."
  },
  {
    step: "02",
    title: "Diseño modular primero",
    desc: "Defino contratos, rutas y patrones (Strategy, Adapter, Repository) antes de delegar módulos repetitivos o refactorizaciones."
  },
  {
    step: "03",
    title: "Revisión y pruebas",
    desc: "Valido cada bloque con compilaciones locales, TypeScript estricto, contenedores Docker y workflows de CI en GitHub Actions."
  },
  {
    step: "04",
    title: "Integración limpia",
    desc: "Combino entregas en ramas y tags versionados manteniendo legibilidad, separación de capas y cero código innecesario."
  }
];

export const stackDetails = [
  {
    title: "Frontend & Móvil",
    items: techStack.frontend,
    note: "Interfaces responsivas en Astro/React/Next.js y clientes multiplataforma en Flutter/Dart con componentes reutilizables."
  },
  {
    title: "Backend & Datos",
    items: techStack.backend,
    note: "APIs modulares y microservicios con Django, NestJS y Node.js sobre PostgreSQL/SQLite, empaquetados con Docker."
  },
  {
    title: "IA & Ingeniería",
    items: techStack.aiAndMethods,
    note: "Modelos CNN, Random Forest y NLP integrados vía patrones desacoplados, junto con CI/CD en GitHub Actions y agentes de código."
  }
];
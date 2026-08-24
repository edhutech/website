import type { ServiceDetailRouteId } from '@shared/i18n/routes';

export type ServiceKind = 'product' | 'advisory' | 'web' | 'training';

type Capability = {
  title: string;
  description: string;
};

type Experience = {
  name: string;
  metadata?: string;
  description: string;
};

type Modality = {
  title: string;
  price?: string;
  quarterlyPrice?: string;
  description: string;
  dedication?: string;
};

type PricingItem = {
  title: string;
  price: string;
  description: string;
};

type ApproachStep = {
  title: string;
  description: string;
};

export type ServiceDefinition = {
  kind: ServiceKind;
  routeId: ServiceDetailRouteId;
  eyebrow: string;
  title: string;
  description: string;
  heroAction: { label: string; routeId: 'contact' | 'projects' };
  capabilitiesTitle: string;
  capabilities?: Capability[];
  capabilityItems?: string[];
  capabilityNote?: string;
  approach?: {
    title: string;
    paragraphs: string[];
    steps?: ApproachStep[];
  };
  modalities?: Modality[];
  pricing?: {
    title: string;
    description: string;
    items: PricingItem[];
    note: string;
  };
  consultation?: {
    title: string;
    description: string;
    items: string[];
  };
  experience?: {
    title: string;
    introduction?: string;
    organizations?: string;
    items?: Experience[];
    cta?: { label: string; routeId: 'projects' | 'trajectory' };
  };
  finalCta?: {
    title: string;
    description: string;
  };
};

export const serviceDefinitions: Record<ServiceKind, ServiceDefinition> = {
  product: {
    kind: 'product',
    routeId: 'serviceProductBuilding',
    eyebrow: 'CONSTRUCCIÓN DE PRODUCTOS',
    title: 'Convierto ideas y necesidades en productos digitales funcionales.',
    description:
      'Construyo productos digitales utilizando IA durante su definición, diseño, prototipado y desarrollo. Puedo partir de una idea, evolucionar un producto existente o trabajar sobre una funcionalidad o frente específico.',
    heroAction: { label: 'Cuéntame tu idea', routeId: 'contact' },
    capabilitiesTitle: 'De una necesidad a un producto',
    capabilities: [
      {
        title: 'Definir el producto',
        description:
          'Convertir una idea o problema en una propuesta clara, con usuarios, objetivos y alcance definidos.',
      },
      {
        title: 'Diseñar la experiencia',
        description:
          'Organizar los flujos principales y crear una interfaz que permita entender cómo funcionará el producto.',
      },
      {
        title: 'Construir el producto',
        description:
          'Desarrollar un prototipo funcional, una primera versión, una funcionalidad o un frente específico según el alcance acordado.',
      },
      {
        title: 'Evolucionar un producto existente',
        description:
          'Recoger aprendizajes, identificar mejoras y construir los siguientes avances del producto.',
      },
    ],
    approach: {
      title: 'IA integrada al proceso de construcción',
      paragraphs: [
        'La IA me permite ampliar mi capacidad para explorar alternativas, organizar información, diseñar experiencias, prototipar y desarrollar. Cada decisión sigue partiendo del problema, los usuarios y los objetivos del producto.',
        'El proceso se adapta al punto en el que se encuentre el producto. Puedo asumir la construcción completa de un alcance definido o colaborar con el equipo existente.',
        'La IA describe mi forma de construir. El producto resultante puede incorporar funcionalidades de IA o no, según la necesidad real.',
      ],
    },
    experience: {
      title: 'Productos llevados a la práctica',
      items: [
        {
          name: 'Nerv',
          metadata: 'Producto propio · IA · Open source',
          description:
            'Un entorno local-first que conecta el contexto del producto, las tareas, las decisiones y el repositorio para ayudar a los agentes de IA a construir software con mayor claridad.',
        },
        {
          name: 'LetyMind',
          metadata: 'Startup · Producto · Estrategia · Desarrollo',
          description:
            'Una startup de talento bajo demanda que cofundé y en la que estuve a cargo de producto y tecnología. Lideré y ejecuté la primera versión de la plataforma, además de sus landings, automatizaciones e integraciones.',
        },
      ],
      cta: { label: 'Ver portafolio', routeId: 'projects' },
    },
    finalCta: {
      title: '¿Tienes una idea o necesidad que podría convertirse en producto?',
      description:
        'Conversemos sobre el problema, el punto en el que se encuentra el producto y el alcance que tendría sentido construir.',
    },
  },
  advisory: {
    kind: 'advisory',
    routeId: 'serviceProductAdvisory',
    eyebrow: 'ACOMPAÑAMIENTO DE PRODUCTO',
    title:
      'Acompañamiento continuo para avanzar en las decisiones y la construcción de tu producto.',
    description:
      'Trabajo junto a startups, negocios y equipos que necesitan apoyo para definir, priorizar y ejecutar decisiones de producto. Podemos trabajar mediante acompañamiento mensual o una Consultoría para una necesidad delimitada.',
    heroAction: { label: 'Conversemos', routeId: 'contact' },
    capabilitiesTitle: 'Decisiones de producto que podemos trabajar',
    capabilities: [
      {
        title: 'Definición de producto',
        description:
          'Aterrizar una idea, precisar el problema y conectar las necesidades de los usuarios con los objetivos del negocio.',
      },
      {
        title: 'Priorización y alcance',
        description:
          'Identificar qué funciones son realmente necesarias y organizar una primera versión viable.',
      },
      {
        title: 'Evaluación de experiencia',
        description:
          'Revisar flujos, detectar fricciones y encontrar oportunidades para mejorar la experiencia del producto.',
      },
      {
        title: 'Prototipado y validación',
        description:
          'Convertir decisiones en una propuesta visible que el equipo pueda revisar, probar y utilizar para aprender.',
      },
    ],
    modalities: [
      {
        title: 'Validación',
        price: 'USD 500 al mes',
        quarterlyPrice:
          'USD 450 al mes en modalidad trimestral — USD 1,350 total',
        description:
          'Para concentrar el acompañamiento en una prioridad principal y avanzar sobre un frente acotado.',
        dedication: 'Dedicación referencial: hasta 40 horas al mes.',
      },
      {
        title: 'Mejora',
        price: 'USD 1,000 al mes',
        quarterlyPrice:
          'USD 900 al mes en modalidad trimestral — USD 2,700 total',
        description:
          'Para una participación más constante que permita profundizar, iterar y construir durante el mes.',
        dedication: 'Dedicación referencial: hasta 80 horas al mes.',
      },
    ],
    consultation: {
      title: 'Consultoría',
      description:
        'Para resolver una necesidad específica con un alcance y resultado definidos, sin requerir continuidad mensual:',
      items: [
        'Definición de producto.',
        'Auditoría de producto o experiencia.',
        'Priorización de funcionalidades.',
        'Prototipado y validación.',
        'Hoja de ruta de producto.',
        'Resolución de una decisión específica.',
      ],
    },
    approach: {
      title: 'Un acompañamiento enfocado en avanzar',
      paragraphs: [
        'Partimos de la información disponible, identificamos las preguntas que bloquean al equipo y definimos el trabajo necesario para responderlas.',
        'En el acompañamiento mensual no me limito a entregar recomendaciones: analizo, priorizo y ejecuto junto al equipo según la capacidad disponible. En Consultoría, el trabajo se concentra en resolver la necesidad específica acordada.',
      ],
    },
    experience: {
      title: 'Experiencia aplicada a distintos contextos',
      items: [
        {
          name: 'Grupo Romero',
          metadata: 'Producto · UX · Prototipado con IA',
          description:
            'Evalué una experiencia digital, identifiqué fricciones y convertí las oportunidades de mejora en un prototipo alineado con producto, negocio y viabilidad técnica.',
        },
        {
          name: 'LetyMind',
          metadata: 'Startup · Producto · Estrategia',
          description:
            'Cofundé LetyMind y lideré producto y tecnología, desde la primera versión de la plataforma hasta sus automatizaciones e integraciones.',
        },
      ],
      cta: { label: 'Ver proyectos', routeId: 'projects' },
    },
    finalCta: {
      title: '¿Tu equipo necesita apoyo para avanzar el producto?',
      description:
        'Cuéntame el contexto y revisemos si necesitas acompañamiento mensual o una Consultoría.',
    },
  },
  web: {
    kind: 'web',
    routeId: 'serviceWebSolutions',
    eyebrow: 'SOLUCIONES WEB',
    title: 'Diseño y desarrollo soluciones web para empresas y organizaciones.',
    description:
      'Diseño y desarrollo sitios y plataformas que ayudan a empresas y organizaciones a comunicar, vender, gestionar o brindar una mejor experiencia a sus usuarios.',
    heroAction: { label: 'Conversemos', routeId: 'contact' },
    capabilitiesTitle: '¿Qué solución necesitas construir?',
    capabilities: [
      {
        title: 'Landings y sitios institucionales',
        description:
          'Sitios para presentar una marca, servicio, campaña o propuesta con claridad y convertir visitas en oportunidades.',
      },
      {
        title: 'Plataformas educativas',
        description:
          'Espacios digitales para organizar contenidos, acompañar el aprendizaje y facilitar la gestión de estudiantes, docentes y equipos.',
      },
      {
        title: 'Ecommerce',
        description:
          'Tiendas online preparadas para presentar productos, gestionar pedidos y conectar la venta con la operación del negocio.',
      },
      {
        title: 'Directorios y plataformas internas',
        description:
          'Soluciones para organizar información, conectar usuarios o digitalizar procesos específicos de una organización.',
      },
    ],
    capabilityNote:
      'Cuando el proyecto lo requiere, también puedo integrar formularios, pagos, automatizaciones, herramientas externas y funcionalidades a medida.',
    approach: {
      title: 'Del objetivo a una solución funcional',
      paragraphs: [],
      steps: [
        {
          title: 'Comprender',
          description:
            'Reviso la necesidad, los usuarios, los objetivos y la forma en que funciona actualmente el proyecto.',
        },
        {
          title: 'Definir',
          description:
            'Organizo el alcance, la estructura y las funcionalidades necesarias para construir una primera versión viable.',
        },
        {
          title: 'Diseñar y desarrollar',
          description:
            'Convierto las decisiones en una experiencia clara y una solución web funcional.',
        },
        {
          title: 'Lanzar y mejorar',
          description:
            'Realizo las pruebas necesarias, acompaño la publicación y dejo una base preparada para seguir evolucionando.',
        },
      ],
    },
    pricing: {
      title: 'Soluciones según el alcance de tu proyecto',
      description:
        'Cada proyecto se cotiza según sus necesidades, funcionalidades y complejidad. Estos precios sirven como referencia inicial.',
      items: [
        {
          title: 'Landing pages',
          price: 'Desde USD 300',
          description:
            'Ideal para sitios de una sola página, enfocados en captar leads, validar una oferta o presentar servicios con una estructura clara y orientada a conversión.',
        },
        {
          title: 'Sitio web corporativo',
          price: 'Desde USD 530',
          description:
            'Ideal para empresas, marcas o profesionales que necesitan presentar mejor su propuesta, servicios y presencia digital de forma clara y profesional.',
        },
        {
          title: 'Ecommerce',
          price: 'Desde USD 1,025',
          description:
            'Ideal para tiendas online que necesitan una experiencia de compra clara, funcional y conectada con la operación del negocio.',
        },
        {
          title: 'Academia virtual',
          price: 'Desde USD 1,025',
          description:
            'Ideal para programas, cursos o comunidades de aprendizaje que necesitan una plataforma clara, funcional y lista para crecer.',
        },
        {
          title: 'Directorio web',
          price: 'Desde USD 735',
          description:
            'Ideal para plataformas que necesitan organizar perfiles, categorías o servicios en una experiencia de consulta clara y fácil de navegar.',
        },
        {
          title: 'Diseño de interfaces para productos web',
          price: 'Desde USD 740',
          description:
            'Ideal para productos o plataformas web que necesitan definir mejor sus interfaces, flujos y experiencia antes del desarrollo.',
        },
      ],
      note: 'Los precios son referenciales y pueden variar según el alcance, las integraciones, la cantidad de contenidos y las funcionalidades requeridas.',
    },
    experience: {
      title: 'Soluciones llevadas a la práctica',
      items: [
        {
          name: 'FIM+',
          metadata: 'Plataforma educativa · Estrategia · Implementación',
          description:
            'Una solución digital para articular la experiencia de aprendizaje, la operación académica, la comunicación y las automatizaciones.',
        },
        {
          name: 'Nutri H',
          metadata: 'Ecommerce · Desarrollo web · Operación',
          description:
            'Una tienda online conectada con las necesidades comerciales y operativas del negocio.',
        },
        {
          name: 'NeoDoctor',
          metadata: 'Directorio · Experiencia · Desarrollo web',
          description:
            'Una plataforma para organizar servicios y especialistas y facilitar que los usuarios encuentren la atención que necesitan.',
        },
      ],
      cta: { label: 'Ver portafolio', routeId: 'projects' },
    },
    finalCta: {
      title: '¿Necesitas construir o mejorar una solución web?',
      description:
        'Cuéntame qué necesita tu proyecto y revisemos el alcance adecuado para llevarlo a la práctica.',
    },
  },
  training: {
    kind: 'training',
    routeId: 'serviceTraining',
    eyebrow: 'FORMACIÓN',
    title:
      'Talleres y programas de producto, emprendimiento e IA para organizaciones.',
    description:
      'Diseño y facilito clases, talleres, mentorías, charlas y programas para instituciones y organizaciones.',
    heroAction: { label: 'Conversemos', routeId: 'contact' },
    capabilitiesTitle: 'Formatos para diferentes objetivos y audiencias',
    capabilities: [
      {
        title: 'Clases y talleres',
        description:
          'Sesiones prácticas para desarrollar conceptos, aplicar herramientas y avanzar sobre un reto concreto.',
      },
      {
        title: 'Mentorías',
        description:
          'Acompañamiento a emprendedores y equipos para revisar sus decisiones, resolver bloqueos y fortalecer sus proyectos.',
      },
      {
        title: 'Presentaciones y charlas',
        description:
          'Contenido diseñado para introducir ideas, compartir aprendizajes o abrir una conversación con una audiencia.',
      },
      {
        title: 'Programas de formación',
        description:
          'Diseño y facilitación de experiencias compuestas por varias sesiones, actividades y momentos de acompañamiento.',
      },
    ],
    capabilityNote:
      'Los contenidos pueden abordar producto, emprendimiento, tecnología, prototipado e IA aplicada a la creación de productos.',
    approach: {
      title: 'Contenido conectado con la experiencia de los participantes',
      paragraphs: [
        'Parto del objetivo del programa, el perfil de la audiencia y el tiempo disponible. A partir de ello, organizo los contenidos, ejemplos y actividades para que cada sesión permita comprender, aplicar y avanzar.',
        'La experiencia puede adaptarse a una sesión puntual o formar parte de un programa más amplio.',
      ],
    },
    experience: {
      title: 'Experiencia en formación y ecosistema',
      introduction:
        'He participado como profesor, mentor, tallerista, ponente y jurado en programas de emprendimiento, producto y tecnología.',
      organizations: 'SENATI · NEXUM PUCP · COFIDE · Wichay',
      cta: { label: 'Ver trayectoria', routeId: 'trajectory' },
    },
    finalCta: {
      title: '¿Estás diseñando un programa, taller o presentación?',
      description:
        'Cuéntame el objetivo, la audiencia y el formato que tienes en mente para diseñar una experiencia adecuada.',
    },
  },
};

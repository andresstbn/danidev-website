import type { Content } from './en'

const content: Content = {
  meta: {
    title: 'Daniel A. Esteban · Ingeniero y arquitecto de software',
    description:
      'Ingeniero y arquitecto de software. Construyo sistemas distribuidos y de seguridad crítica, y diseño el proceso de entrega con agentes que los construye, respondiendo por lo que llega a producción.',
    cvTitle: 'Daniel A. Esteban · Hoja de vida',
    jobTitle: 'Ingeniero y arquitecto de software'
  },

  nav: {
    practice: 'Práctica',
    principles: 'Principios',
    trajectory: 'Trayectoria',
    teaching: 'Docencia',
    menu: 'Menú',
    close: 'Cerrar',
    contact: 'Contacto',
    skip: 'Saltar al contenido',
    theme: 'Cambiar entre modo oscuro y claro',
    language: 'Idioma'
  },

  hero: {
    lines: [
      { text: 'Construyo sistemas.', fit: 10.41 },
      { text: 'Diseño la ingeniería que los construye.', fit: 17.44 }
    ],
    lede:
      'Soy Daniel A. Esteban, ingeniero y arquitecto de software en Colombia. Ingeniero electrónico de formación y magíster en Ingeniería de Software. Llevo años liderando sistemas donde una falla se paga con dinero real. Hoy dirijo agentes que hacen buena parte de la construcción, y respondo por todo lo que llega a producción.',
    facts: [
      { k: 'Hoy', v: 'Forward Deployed Engineer, Kira Financial' },
      { k: 'También', v: 'Profesor de cátedra, UFPS' },
      { k: 'Base', v: 'Colombia, UTC−5' }
    ]
  },

  loop: {
    title: 'Cómo se construyen',
    label: 'Diagrama de un ciclo de entrega con agentes, en siete etapas',
    caption:
      'Fig. 1. La entrega de software dibujada como un sistema de control de lazo cerrado. La ejecución se delega. La señal de referencia y la firma siguen siendo humanas.',
    railHuman: 'Responsabilidad: humana, de punta a punta',
    railDelegated: 'Ejecución: delegada',
    legendHuman: 'humano',
    legendDelegated: 'delegado',
    stages: [
      { name: 'Intención', human: true, desc: 'Una persona define el resultado, las restricciones y qué significa terminado.' },
      { name: 'Orquestación', human: false, desc: 'El trabajo se divide en tareas, cada una con solo el contexto que necesita.' },
      { name: 'Agentes', human: false, desc: 'Agentes especializados toman las tareas en paralelo, cada uno dentro de su propio límite.' },
      { name: 'Ejecución', human: false, desc: 'Los cambios se producen en espacios de trabajo aislados: código, pruebas, migraciones.' },
      { name: 'Validación', human: false, desc: 'Pruebas, revisión y políticas filtran cada cambio. Nada pasa por confianza.' },
      { name: 'Producción', human: true, desc: 'Una persona firma y el cambio sale. El nombre que lo respalda es humano.' },
      { name: 'Retroalimentación', human: false, desc: 'Lo que hace producción se convierte en la siguiente intención.' }
    ]
  },

  practice: {
    title: 'Práctica',
    lede:
      'Trabajo sobre el sistema completo, desde la pantalla que toca una persona hasta la infraestructura que la sostiene, y desde el problema de negocio hasta la decisión de ingeniería. Estas son las cuatro áreas donde tengo profundidad.',
    keys: { practiced: 'Ejercido en', exploring: 'Explorando' },
    areas: [
      {
        name: 'Arquitectura',
        body:
          'Sistemas distribuidos y orientados a eventos, modelado de dominio y el trabajo paciente de modernizar una plataforma legada sin detenerla. Buena parte del oficio es quitar complejidad que nunca hizo falta.',
        practiced:
          'Infraestructura de pagos orientada a eventos en Wompi. Reescritura incremental de una plataforma legada en Iotel. Integración de SOA a microservicios en Davivienda. ERP cloud-native en Datak.',
        exploring: ''
      },
      {
        name: 'Ingeniería agéntica',
        body:
          'Diseño el sistema que rodea a los agentes: orquestación, harnesses, gestión de contexto, ejecución en paralelo y la retroalimentación que dice si un resultado es correcto. Después, el ciclo de entrega completo, de la especificación a las pruebas, la revisión y el despliegue, para que la velocidad nunca supere a la verificación.',
        practiced:
          'Trabajo diario en Kira Financial: especificaciones ejecutables, harnesses de desarrollo y trazabilidad del ticket al pull request.',
        exploring: 'Cómo evaluar las decisiones de un agente y cómo un equipo conserva la responsabilidad a medida que crece la autonomía.'
      },
      {
        name: 'Seguridad y confianza',
        body:
          'Criptografía simétrica y asimétrica, gestión de llaves, firmas digitales y seguridad transaccional, aprendidas en pagos con tarjeta: kernels EMV, terminales POS, alcance PCI DSS. En un sistema regulado, la confianza se construye y después se le demuestra a un auditor.',
        practiced:
          'Certificación EMV L3 y entornos en alcance PCI en Wompi. Infraestructura de compliance para pagos transfronterizos en Kira Financial.',
        exploring: ''
      },
      {
        name: 'Operación y liderazgo',
        body:
          'Diagnosticar incidentes, estabilizar una plataforma bajo presión y construir la observabilidad que acorta el siguiente incidente. Lidero equipos de la misma forma: responsabilidades claras, decisiones por escrito e ingenieros que crecen en lugar de depender de mí.',
        practiced:
          'Tech lead en Wompi y Davivienda. Arquitectura y dirección técnica en Datak. Docencia en la UFPS.',
        exploring: ''
      }
    ]
  },

  principles: {
    title: 'Principios',
    lede: 'Siete posiciones desde las que trabajo. Sostener cada una me ha costado algo.',
    items: [
      {
        t: 'La autonomía exige responsabilidad.',
        d: 'La libertad de decidir viene con la obligación de responder por el resultado. Un equipo, o un agente, recibe tanta autonomía como alguien esté dispuesto a respaldar.'
      },
      {
        t: 'La arquitectura es criterio, no ceremonia.',
        d: 'Los diagramas, los patrones y los comités son herramientas. La arquitectura es el conjunto de decisiones que todavía puedes defender cuando cambian las restricciones.'
      },
      {
        t: 'La IA amplifica el criterio de ingeniería. No lo reemplaza.',
        d: 'Un agente multiplica la dirección que recibe. Sin fundamentos obtienes respuestas equivocadas más rápido, y no te das cuenta.'
      },
      {
        t: 'Producción es la última fuente de verdad.',
        d: 'Los diseños, las pruebas y staging son hipótesis. Lo que hace el sistema con carga real y usuarios reales cierra la discusión.'
      },
      {
        t: 'La complejidad debe ganarse su lugar.',
        d: 'Cada abstracción, servicio y cola es un costo que alguien paga a las tres de la mañana. Se queda solo si compra algo concreto.'
      },
      {
        t: 'Formar ingenieros, no dependencias.',
        d: 'Un líder que es el único capaz de arreglar las cosas construyó un cuello de botella. Mido mi trabajo por lo que el equipo puede hacer sin mí.'
      },
      {
        t: 'Delegar la ejecución. Conservar la responsabilidad.',
        d: 'Entrego el trabajo a personas y a agentes. El resultado sigue llevando mi nombre.'
      }
    ]
  },

  trajectory: {
    title: 'Trayectoria',
    lede:
      'De los PLC en una planta, a los terminales de pago, a los harnesses de agentes. La constante son sistemas que tocan el mundo físico o el financiero, donde equivocarse tiene un precio.',
    present: 'Hoy',
    roles: [
      {
        from: '2026', to: '',
        org: 'Kira Financial',
        role: 'Forward Deployed Engineer',
        place: 'Remoto',
        body:
          'Construyo infraestructura de compliance para pagos transfronterizos, fiat y cripto: verificación de empresas, análisis de transacciones y monitoreo transaccional. El trabajo corre sobre un flujo de ingeniería agéntica con especificaciones ejecutables y harnesses de desarrollo, trazable del ticket al pull request, con un ingeniero dueño de cada decisión.'
      },
      {
        from: '2025', to: '',
        org: 'Universidad Francisco de Paula Santander',
        role: 'Profesor de cátedra',
        place: 'Cúcuta, Colombia',
        body:
          'Enseño arquitectura de software, programación web, computación en la nube y empleabilidad a la siguiente generación de ingenieros.'
      },
      {
        from: '2024', to: '2026',
        org: 'Wompi, grupo Bancolombia',
        role: 'Tech Lead, pagos presenciales',
        place: 'Colombia',
        body:
          'Lideré la arquitectura de la plataforma de pagos presenciales: servicios orientados a eventos en AWS que orquestan transacciones en tiempo real entre terminales POS, procesadores de pago y servicios backend. Respondí por la idempotencia, la tolerancia a fallos y la consistencia transaccional de flujos que mueven dinero real, y llevé la integración de kernels EMV, gestión de llaves y hardware de pago hasta la certificación EMV L3 dentro del alcance PCI DSS. También definí los estándares de API y de modelo de dominio para integraciones financieras externas y acompañé a los squads que construyeron sobre ellos.'
      },
      {
        from: '2023', to: '2025',
        org: 'Datak',
        role: 'Arquitecto y Tech Lead',
        place: 'Consultor externo',
        body:
          'Diseñé la arquitectura cloud-native de un ERP en Google Cloud, equilibrando rendimiento, seguridad y costo, y lideré el equipo de backend y frontend que lo entregó.'
      },
      {
        from: '2023', to: '2024',
        org: 'Iotel (Erictel)',
        role: 'Arquitecto de software frontend',
        place: 'Bogotá, Colombia',
        body:
          'Lideré la reescritura incremental de una plataforma de gestión de trabajadores de campo para el mercado brasileño de telecomunicaciones. Las vistas legadas en Symfony y jQuery se reemplazaron una por una, con la nueva aplicación Vue incrustada en la anterior, de modo que el servicio nunca se detuvo.'
      },
      {
        from: '2022', to: '2023',
        org: 'Banco Davivienda',
        role: 'Tech Lead, integraciones empresariales',
        place: 'Colombia',
        body:
          'Lideré el squad que supervisaba fábricas de software externas e integraba sus entregas a la plataforma cloud del banco: lealtad, seguros y recompensas. Conectamos servicios SOAP y sistemas bancarios legados con microservicios en Kubernetes, bajo los estándares de seguridad y operación del banco.'
      },
      {
        from: '2021', to: '2022',
        org: 'Iotel (Erictel)',
        role: 'Desarrollador frontend, telemetría IoT',
        place: 'Bogotá, Colombia',
        body:
          'Construí desde cero una aplicación de rastreo vehicular en tiempo real. WebSockets y Web Workers evitaron que las actualizaciones de ubicación de alta frecuencia degradaran la interfaz.'
      },
      {
        from: '2019', to: '2021',
        org: 'Inmetar',
        role: 'Ingeniero full-stack, automatización industrial',
        place: 'Cúcuta, Colombia',
        body:
          'Programé PLC y maquinaria con servomotores sobre Modbus para líneas metalmecánicas, construí interfaces de borde en Raspberry Pi y escribí el ERP que recibía los datos de la planta. Mis primeras lecciones de latencia y tolerancia a fallos vinieron de máquinas físicas.'
      }
    ],
    foundationsTitle: 'Fundamentos',
    foundations: [
      {
        degree: 'Ingeniero Electrónico',
        school: 'Universidad Francisco de Paula Santander',
        year: '2020',
        note: 'Señales, sistemas de control y hardware. Por eso leo un sistema distribuido como leo un circuito: fuentes, cargas, realimentación y modos de falla.'
      },
      {
        degree: 'Máster en Ingeniería de Software y Sistemas Informáticos',
        school: 'Universidad Internacional de La Rioja',
        year: '2022',
        note: 'El lado formal del oficio: arquitectura, proceso y calidad, estudiados mientras trabajaba de tiempo completo en la industria.'
      },
      {
        degree: 'AWS Certified Cloud Practitioner',
        school: 'Amazon Web Services',
        year: '2025',
        note: ''
      }
    ]
  },

  teaching: {
    title: 'Docencia',
    body:
      'Desde 2025 enseño en la Universidad Francisco de Paula Santander, la misma donde estudié electrónica. Explicarle arquitectura a alguien que nunca ha operado un sistema en producción me devuelve a los primeros principios, y es donde “formar ingenieros, no dependencias” se pone a prueba cada semana.',
    coursesLabel: 'Asignaturas',
    courses: ['Arquitectura de software', 'Programación web', 'Computación en la nube', 'Empleabilidad']
  },

  notes: {
    title: 'Notas de ingeniería',
    empty: 'Todavía no hay nada publicado aquí.',
    body:
      'Aquí voy a escribir sobre decisiones de arquitectura, entrega con agentes y lo que enseña producción. Mientras tanto, publico en',
    linkedin: 'LinkedIn'
  },

  beyond: {
    title: 'Más allá de la terminal',
    body:
      'Fotografía, caminatas largas y una rutina de espresso cuidada. También mantengo algunos experimentos por el gusto de hacerlos. Este sitio es uno de ellos, y corre sobre infraestructura que yo mismo opero.',
    photoAlt: 'Daniel A. Esteban de pie frente al puente Golden Gate',
    photoCaption: 'San Francisco, 2025'
  },

  contact: {
    title: 'Contacto',
    lede: 'Para trabajo, docencia o una conversación sobre sistemas, escríbeme.',
    copy: 'Copiar dirección',
    copied: 'Copiada',
    cv: 'Hoja de vida',
    localTime: 'Hora local'
  },

  footer: {
    colophon: 'Compuesto en Archivo e IBM Plex Mono. Hecho con Nuxt, en infraestructura propia.'
  },

  cv: {
    back: 'danidev.co',
    download: 'Descargar PDF',
    print: 'Imprimir',
    summaryTitle: 'Perfil',
    summary:
      'Ingeniero y arquitecto de software con experiencia desde 2019 construyendo y liderando sistemas en producción en pagos, banca y automatización industrial. Ingeniero electrónico y magíster en Ingeniería de Software. Diseño sistemas distribuidos y de seguridad crítica, y el proceso de entrega con agentes que los construye, respondiendo por lo que llega a producción.',
    experienceTitle: 'Experiencia',
    educationTitle: 'Educación y certificación',
    skillsTitle: 'Alcance técnico',
    languagesTitle: 'Idiomas',
    languages: 'Español, nativo. Inglés, nivel profesional.',
    present: 'Actualidad',
    periods: [
      'Jul 2026', 'Feb 2025', 'Jul 2024 a jun 2026', '2023 a 2025',
      'Feb 2023 a jul 2024', 'Ene 2022 a feb 2023', 'Abr 2021 a ene 2022', 'Feb 2019 a abr 2021'
    ],
    highlights: [
      [
        'Infraestructura de compliance para pagos transfronterizos fiat y cripto: KYB, KYT y monitoreo transaccional.',
        'Automatización que reduce el trabajo manual de compliance conservando la trazabilidad regulatoria.',
        'Ingeniería agéntica de punta a punta: especificaciones ejecutables y harnesses de desarrollo, con trazabilidad del ticket al pull request.'
      ],
      [
        'Asignaturas de arquitectura de software, programación web, computación en la nube y empleabilidad.'
      ],
      [
        'Arquitectura de infraestructura de pagos orientada a eventos y de baja latencia en AWS (TypeScript, NestJS, SQS) entre terminales POS, procesadores de pago y servicios backend.',
        'Garantías de idempotencia, tolerancia a fallos y consistencia transaccional para flujos de dinero real; estrategias de reintento, concurrencia y finalización.',
        'Integración de punta a punta de procesadores de pago, kernels EMV, sistemas de gestión de llaves y hardware de pago, incluida la certificación EMV L3 y entornos en alcance PCI.',
        'Estándares organizacionales de API y de modelo de dominio para integraciones financieras externas.',
        'Liderazgo y acompañamiento de squads multidisciplinarios; revisiones de arquitectura y estándares de servicios, CI/CD y entrega segura.'
      ],
      [
        'Arquitectura cloud-native de un ERP en Google Cloud (Django, FastAPI, Nuxt, Cloud SQL), equilibrando rendimiento, seguridad y costo.',
        'Liderazgo del equipo de backend y frontend; optimización de los flujos de entrega.'
      ],
      [
        'Reescritura incremental de una plataforma de gestión de trabajadores de campo para el mercado brasileño de telecomunicaciones, sin interrupción del servicio.',
        'Nuevas vistas en Vue integradas a la aplicación legada en Symfony y jQuery desde el proceso de build.'
      ],
      [
        'Liderazgo de un squad que supervisaba fábricas de software externas e integraba sus entregas al ecosistema GCP del banco.',
        'Integración de servicios SOAP y sistemas bancarios legados con microservicios en Kubernetes en los dominios de lealtad, seguros y recompensas.',
        'Alineación de las entregas de proveedores con los estándares de arquitectura, seguridad y operación del banco.'
      ],
      [
        'Aplicación de rastreo vehicular IoT en tiempo real construida desde cero, con ingesta continua de telemetría.',
        'WebSockets y Web Workers para renderizar ubicaciones de alta frecuencia; interfaces geoespaciales con Leaflet y Google Maps.'
      ],
      [
        'Edge computing en Raspberry Pi para control industrial; servomotores sobre Modbus; programación de PLC (Delta, Allen-Bradley).',
        'ERP full-stack que recibía datos de planta para trazabilidad y planeación.'
      ]
    ],
    skills: [
      { k: 'Lenguajes y frameworks', v: 'TypeScript, Node.js, NestJS, Python, Django, FastAPI, Vue, Nuxt, React Native' },
      { k: 'Arquitectura', v: 'Sistemas distribuidos y orientados a eventos, microservicios, arquitecturas modulares, domain-driven design, REST y OpenAPI' },
      { k: 'Ingeniería agéntica', v: 'Orquestación de agentes, harnesses de desarrollo, gestión de contexto, especificaciones ejecutables, validación automatizada' },
      { k: 'Seguridad y pagos', v: 'Criptografía aplicada, gestión de llaves, EMV, POS, PCI DSS, tokenización, SDLC seguro' },
      { k: 'Nube y operación', v: 'AWS, Google Cloud, Kubernetes, Docker, CI/CD, observabilidad, Linux' },
      { k: 'Datos', v: 'PostgreSQL, MongoDB, Redis' }
    ]
  }
}

export default content

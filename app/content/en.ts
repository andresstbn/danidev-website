// All site copy lives here. `es.ts` must satisfy the same shape, so a missing
// translation is a type error instead of a blank on the page.

const content = {
  meta: {
    title: 'Daniel A. Esteban · Software engineer and architect',
    description:
      'Software engineer and architect. I build distributed, security-critical systems and engineer the agentic delivery process that builds them, while staying accountable for what ships.',
    cvTitle: 'Daniel A. Esteban · Curriculum vitae',
    jobTitle: 'Software engineer and architect'
  },

  nav: {
    practice: 'Practice',
    principles: 'Principles',
    trajectory: 'Trajectory',
    teaching: 'Teaching',
    menu: 'Menu',
    close: 'Close',
    contact: 'Contact',
    skip: 'Skip to content',
    theme: 'Switch between dark and light',
    language: 'Language'
  },

  hero: {
    // `fit` is how many ems wide the line is; the headline scales each line to the full measure.
    lines: [
      { text: 'I build systems.', fit: 7.73 },
      { text: 'I engineer how they get built.', fit: 12.86 }
    ],
    lede:
      'I’m Daniel A. Esteban, a software engineer and architect based in Colombia. Electronic engineer by training, with a master’s in software engineering. I have spent years leading systems where a failure is paid in real money. Today I direct agents to do much of the building, and I stay accountable for everything that ships.',
    facts: [
      { k: 'Now', v: 'Forward Deployed Engineer, Kira Financial' },
      { k: 'Also', v: 'Adjunct professor, UFPS' },
      { k: 'Based', v: 'Colombia, UTC−5' }
    ]
  },

  loop: {
    title: 'How it gets built',
    label: 'Diagram of an agentic delivery loop, in seven stages',
    caption:
      'Fig. 1. Software delivery drawn as a closed-loop control system. Execution is delegated. The reference signal and the sign-off stay human.',
    railHuman: 'Responsibility: human, end to end',
    railDelegated: 'Execution: delegated',
    legendHuman: 'human',
    legendDelegated: 'delegated',
    stages: [
      { name: 'Intent', human: true, desc: 'A person states the outcome, the constraints and what done means.' },
      { name: 'Orchestration', human: false, desc: 'The work is split into tasks, each one given only the context it needs.' },
      { name: 'Agents', human: false, desc: 'Specialized agents take the tasks in parallel, each inside its own boundary.' },
      { name: 'Execution', human: false, desc: 'Changes are produced in isolated workspaces: code, tests, migrations.' },
      { name: 'Validation', human: false, desc: 'Tests, review and policy checks gate every change. Nothing passes on trust.' },
      { name: 'Production', human: true, desc: 'A person signs off and the change ships. The name on it is human.' },
      { name: 'Feedback', human: false, desc: 'What production does becomes the next intent.' }
    ]
  },

  practice: {
    title: 'Practice',
    lede:
      'I work across the whole system, from the screen a person touches to the infrastructure under it, and from the business problem to the engineering decision. These are the four areas where I have depth.',
    keys: { practiced: 'Practiced at', exploring: 'Exploring' },
    areas: [
      {
        name: 'Architecture',
        body:
          'Distributed and event-driven systems, domain modeling, and the slow work of modernizing a legacy platform without stopping it. Most of the job is removing complexity that never needed to exist.',
        practiced:
          'Event-driven payment infrastructure at Wompi. Incremental rewrite of a legacy platform at Iotel. SOA-to-microservices integration at Davivienda. Cloud-native ERP at Datak.',
        exploring: ''
      },
      {
        name: 'Agentic engineering',
        body:
          'I design the system around the agents: orchestration, harnesses, context management, parallel execution, and the feedback that tells you whether a result is right. Then the delivery pipeline around it, from specification to tests, review and release, so that speed never outruns verification.',
        practiced:
          'Daily work at Kira Financial: executable specifications, development harnesses, traceability from ticket to pull request.',
        exploring: 'How to evaluate agent decisions, and how a team keeps accountability as autonomy grows.'
      },
      {
        name: 'Security and trust',
        body:
          'Symmetric and asymmetric cryptography, key management, digital signatures and transaction security, learned on card payments: EMV kernels, POS terminals, PCI DSS scope. In a regulated system, trust is something you construct and then prove to an auditor.',
        practiced:
          'EMV L3 certification and PCI-scoped environments at Wompi. Compliance infrastructure for cross-border payments at Kira Financial.',
        exploring: ''
      },
      {
        name: 'Operations and leadership',
        body:
          'Diagnosing incidents, stabilizing a platform under pressure, and building the observability that makes the next incident shorter. I lead teams the same way: clear ownership, decisions written down, and engineers who grow instead of depending on me.',
        practiced:
          'Tech lead at Wompi and Davivienda. Architecture and technical direction at Datak. Teaching at UFPS.',
        exploring: ''
      }
    ]
  },

  principles: {
    title: 'Principles',
    lede: 'Seven positions I work from. Each one has cost me something to hold.',
    items: [
      {
        t: 'Autonomy requires accountability.',
        d: 'Freedom to decide comes with the obligation to answer for the outcome. A team, or an agent, gets exactly as much autonomy as someone is willing to answer for.'
      },
      {
        t: 'Architecture is judgment, not ceremony.',
        d: 'Diagrams, patterns and review boards are tools. The architecture is the set of decisions you can still defend when the constraints change.'
      },
      {
        t: 'AI amplifies engineering judgment. It does not replace it.',
        d: 'An agent multiplies whatever direction it is given. Without fundamentals you get wrong answers faster, and you cannot tell.'
      },
      {
        t: 'Production is the ultimate source of truth.',
        d: 'Designs, tests and staging are hypotheses. What the system does under real load, with real users, settles the argument.'
      },
      {
        t: 'Complexity must earn its place.',
        d: 'Every abstraction, service and queue is a cost somebody pays at three in the morning. It stays only if it buys something specific.'
      },
      {
        t: 'Build engineers, not dependencies.',
        d: 'A lead who is the only one able to fix things has built a bottleneck. I measure my work by what the team can do without me.'
      },
      {
        t: 'Delegate execution. Retain responsibility.',
        d: 'I hand the work to people and to agents. The result still carries my name.'
      }
    ]
  },

  trajectory: {
    title: 'Trajectory',
    lede:
      'From PLCs on a factory floor, to payment terminals, to agent harnesses. The constant is systems that touch the physical or the financial world, where being wrong has a price.',
    present: 'Now',
    roles: [
      {
        from: '2026', to: '',
        org: 'Kira Financial',
        role: 'Forward Deployed Engineer',
        place: 'Remote',
        body:
          'I build compliance infrastructure for cross-border payments, fiat and crypto: business verification, transaction screening and transaction monitoring. The work runs on an agentic engineering workflow of executable specifications and development harnesses, traceable from ticket to pull request, with an engineer owning every decision.'
      },
      {
        from: '2025', to: '',
        org: 'Universidad Francisco de Paula Santander',
        role: 'Adjunct Professor',
        place: 'Cúcuta, Colombia',
        body:
          'I teach software architecture, web programming, cloud computing and employability to the next generation of engineers.'
      },
      {
        from: '2024', to: '2026',
        org: 'Wompi, Bancolombia group',
        role: 'Tech Lead, in-person payments',
        place: 'Colombia',
        body:
          'Led the architecture of the in-person payments platform: event-driven services on AWS that orchestrate real-time transactions between POS terminals, payment processors and backend services. I owned idempotency, fault tolerance and transaction consistency for flows that move real money, and took the integration of EMV kernels, key management and payment hardware through EMV L3 certification inside PCI DSS scope. I also set the API and domain-model standards for external financial integrations and mentored the squads that built on them.'
      },
      {
        from: '2023', to: '2025',
        org: 'Datak',
        role: 'Architect and Tech Lead',
        place: 'External consultant',
        body:
          'Designed the cloud-native architecture of an ERP on Google Cloud, balancing performance, security and cost, and led the backend and frontend team that delivered it.'
      },
      {
        from: '2023', to: '2024',
        org: 'Iotel (Erictel)',
        role: 'Frontend Software Architect',
        place: 'Bogotá, Colombia',
        body:
          'Led the incremental rewrite of a field-workforce platform for the Brazilian telecom market. The legacy Symfony and jQuery views were replaced one at a time, with the new Vue application embedded inside the old one, so the service never stopped.'
      },
      {
        from: '2022', to: '2023',
        org: 'Banco Davivienda',
        role: 'Tech Lead, enterprise integrations',
        place: 'Colombia',
        body:
          'Led the squad that supervised external software factories and integrated their deliveries into the bank’s cloud platform: loyalty, insurance and rewards. We connected SOAP services and legacy banking systems to microservices on Kubernetes, under the bank’s security and operating standards.'
      },
      {
        from: '2021', to: '2022',
        org: 'Iotel (Erictel)',
        role: 'Frontend Developer, IoT telemetry',
        place: 'Bogotá, Colombia',
        body:
          'Built a real-time vehicle-tracking application from scratch. WebSockets and Web Workers kept high-frequency location updates from degrading the interface.'
      },
      {
        from: '2019', to: '2021',
        org: 'Inmetar',
        role: 'Full-stack Engineer, industrial automation',
        place: 'Cúcuta, Colombia',
        body:
          'Programmed PLCs and Modbus-driven servo machinery for metalworking lines, built edge interfaces on Raspberry Pi, and wrote the ERP that ingested data from the production floor. My first lessons in latency and fault tolerance came from physical machines.'
      }
    ],
    foundationsTitle: 'Foundations',
    foundations: [
      {
        degree: 'B.Sc. Electronic Engineering',
        school: 'Universidad Francisco de Paula Santander',
        year: '2020',
        note: 'Signals, control systems and hardware. It is why I read a distributed system the way I read a circuit: sources, loads, feedback and failure modes.'
      },
      {
        degree: 'M.Sc. Software Engineering and Information Systems',
        school: 'Universidad Internacional de La Rioja',
        year: '2022',
        note: 'The formal side of the craft: architecture, process and quality, studied while working full time in industry.'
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
    title: 'Teaching',
    body:
      'Since 2025 I teach at Universidad Francisco de Paula Santander, the university where I studied electronics. Explaining architecture to someone who has never run a system in production forces me back to first principles, and it is where “build engineers, not dependencies” gets tested every week.',
    coursesLabel: 'Courses',
    courses: ['Software architecture', 'Web programming', 'Cloud computing', 'Employability']
  },

  notes: {
    title: 'Engineering notes',
    empty: 'Nothing published here yet.',
    body:
      'This is where I will write about architecture decisions, agentic delivery and what production teaches. Until then, I post on',
    linkedin: 'LinkedIn'
  },

  beyond: {
    title: 'Beyond the terminal',
    body:
      'Photography, long walks and a careful espresso routine. I also keep a few experiments running for their own sake. This site is one of them, and it runs on infrastructure I operate myself.',
    photoAlt: 'Daniel A. Esteban standing in front of the Golden Gate Bridge',
    photoCaption: 'San Francisco, 2025'
  },

  contact: {
    title: 'Contact',
    lede: 'For work, teaching or a conversation about systems, write to me.',
    copy: 'Copy address',
    copied: 'Copied',
    cv: 'Curriculum vitae',
    localTime: 'Local time'
  },

  footer: {
    colophon: 'Set in Archivo and IBM Plex Mono. Built with Nuxt, self-hosted.'
  },

  cv: {
    back: 'danidev.co',
    download: 'Download PDF',
    print: 'Print',
    summaryTitle: 'Profile',
    summary:
      'Software engineer and architect with experience since 2019 building and leading production systems in payments, banking and industrial automation. Electronic engineer with a master’s in software engineering. I design distributed, security-critical systems and the agentic delivery process that builds them, and I stay accountable for what ships.',
    experienceTitle: 'Experience',
    educationTitle: 'Education and certification',
    skillsTitle: 'Technical range',
    languagesTitle: 'Languages',
    languages: 'Spanish, native. English, professional working proficiency.',
    present: 'Present',
    periods: [
      'Jul 2026', 'Feb 2025', 'Jul 2024 to Jun 2026', '2023 to 2025',
      'Feb 2023 to Jul 2024', 'Jan 2022 to Feb 2023', 'Apr 2021 to Jan 2022', 'Feb 2019 to Apr 2021'
    ],
    // One list per role, same order as trajectory.roles.
    highlights: [
      [
        'Compliance infrastructure for cross-border fiat and crypto payments: KYB, KYT and transaction monitoring.',
        'Automation that reduces manual compliance work while preserving regulatory traceability.',
        'Agentic engineering end to end: executable specifications and development harnesses, with ticket-to-pull-request traceability.'
      ],
      [
        'Courses in software architecture, web programming, cloud computing and employability.'
      ],
      [
        'Architecture of low-latency, event-driven payment infrastructure on AWS (TypeScript, NestJS, SQS) across POS terminals, payment processors and backend services.',
        'Guarantees of idempotency, fault tolerance and transaction consistency for real-money flows; retry, concurrency and finalization strategies.',
        'End-to-end integration of payment processors, EMV kernels, key management systems and payment hardware, including EMV L3 certification and PCI-scoped environments.',
        'Organization-wide API and domain-model standards for external financial integrations.',
        'Led and mentored cross-functional squads; ran architecture reviews and set standards for services, CI/CD and secure delivery.'
      ],
      [
        'Cloud-native ERP architecture on Google Cloud (Django, FastAPI, Nuxt, Cloud SQL), balancing performance, security and cost.',
        'Led the backend and frontend team; streamlined delivery workflows.'
      ],
      [
        'Incremental rewrite of a field-workforce management platform for the Brazilian telecom market, with no interruption of service.',
        'New Vue views embedded into the legacy Symfony and jQuery application through the build pipeline.'
      ],
      [
        'Led a squad supervising external software factories and integrating their deliveries into the bank’s GCP ecosystem.',
        'Integrated SOAP services and legacy banking systems with microservices on Kubernetes across loyalty, insurance and rewards domains.',
        'Aligned vendor deliveries with the bank’s architecture, security and operating standards.'
      ],
      [
        'Real-time IoT vehicle-tracking application built from scratch, ingesting continuous device telemetry.',
        'WebSockets and Web Workers for high-frequency location rendering; geospatial interfaces with Leaflet and Google Maps.'
      ],
      [
        'Edge computing on Raspberry Pi for industrial control; servo machinery over Modbus; PLC programming (Delta, Allen-Bradley).',
        'Full-stack ERP ingesting production-floor data for traceability and planning.'
      ]
    ],
    skills: [
      { k: 'Languages and frameworks', v: 'TypeScript, Node.js, NestJS, Python, Django, FastAPI, Vue, Nuxt, React Native' },
      { k: 'Architecture', v: 'Distributed and event-driven systems, microservices, modular architectures, domain-driven design, REST and OpenAPI' },
      { k: 'Agentic engineering', v: 'Agent orchestration, development harnesses, context management, executable specifications, automated validation' },
      { k: 'Security and payments', v: 'Applied cryptography, key management, EMV, POS, PCI DSS, tokenization, secure SDLC' },
      { k: 'Cloud and operations', v: 'AWS, Google Cloud, Kubernetes, Docker, CI/CD, observability, Linux' },
      { k: 'Data', v: 'PostgreSQL, MongoDB, Redis' }
    ]
  }
}

export type Content = typeof content
export default content

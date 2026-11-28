import type { SupportedLocale } from './config';

export interface LandingTranslations {
  hero: {
    badge: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    trustItems: string[];
    preview: {
      tag: string;
      title: string;
      alignment: string;
      questionLabel: string;
      questionTopic: string;
      questionText: string;
      breakdownTitle: string;
      dimensions: { name: string; pct: number }[];
      freeResult: string;
      explorePatterns: string;
    };
  };
  trustStrip: {
    title1: string; desc1: string;
    title2: string; desc2: string;
    title3: string; desc3: string;
    title4: string; desc4: string;
  };
  approach: {
    badge: string;
    title: string;
    subtitle: string;
    steps: { num: string; title: string; desc: string }[];
  };
  categories: {
    badge: string;
    title: string;
    subtitle: string;
    personality: { tag: string; title: string; desc: string; tests: string[]; cta: string };
    relationships: { tag: string; title: string; desc: string; tests: string[]; cta: string };
    eq: { tag: string; title: string; desc: string; tests: string[]; cta: string };
    career: { tag: string; title: string; desc: string; tests: string[]; cta: string };
    growth: { tag: string; title: string; desc: string; tests: string[]; cta: string };
  };
  popular: {
    badge: string;
    title: string;
    subtitle: string;
    viewAll: string;
    takeTest: string;
    questionsCount: string;
    minEstimated: string;
  };
  howItWorks: {
    badge: string;
    title: string;
    subtitle: string;
    steps: { num: string; title: string; desc: string }[];
  };
  freeFirst: {
    badge: string;
    title: string;
    desc: string;
    cta: string;
    boxTitle: string;
    items: string[];
  };
  reports: {
    badge: string;
    title: string;
    subtitle: string;
    starter: { name: string; price: string; credits: string; desc: string };
    growth: { popularBadge: string; name: string; price: string; credits: string; desc: string };
    pro: { name: string; price: string; credits: string; desc: string };
    viewPricing: string;
  };
  dimensionalDepth: {
    badge: string;
    title: string;
    desc: string;
    points: { bold: string; text: string }[];
    exampleTag: string;
    exampleType: string;
    alignmentLabel: string;
    alignmentValue: string;
    topBadge: string;
    dim1: string; dim2: string; dim3: string; dim4: string;
    suggestTitle: string;
    suggestText: string;
  };
  privacy: {
    badge: string;
    title: string;
    subtitle: string;
    items: { title: string; desc: string }[];
  };
  whoFor: {
    badge: string;
    title: string;
    subtitle: string;
    groups: { icon: string; title: string; desc: string }[];
  };
  faqs: {
    badge: string;
    title: string;
    subtitle: string;
    items: { q: string; a: string }[];
  };
  disclaimer: {
    prefix: string;
    text: string;
  };
  finalCta: {
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
}

export const landingTranslations: Record<SupportedLocale, LandingTranslations> = {
  en: {
    hero: {
      badge: 'Psychometrics, minus the jargon',
      title: 'Personality tests that tell you',
      titleHighlight: 'something useful about you',
      subtitle: 'Most online quizzes hand you a label and leave you wondering what to do with it. These don\'t. Answer a short set of honest questions and you\'ll see your tendencies broken down properly — where you\'re strong, where you\'re stretched, and how the different parts fit together.',
      ctaPrimary: 'Take a Free Test',
      ctaSecondary: 'Explore Assessments',
      trustItems: ['Free to start', 'No account needed for your basic result', 'About 5–7 minutes'],
      preview: {
        tag: 'See what a result looks like',
        title: 'Your curiosity profile',
        alignment: '78% overall',
        questionLabel: 'Question 7 of 25',
        questionTopic: 'Intellectual curiosity',
        questionText: '"I enjoy exploring ideas and perspectives that challenge conventional thinking."',
        breakdownTitle: 'Dimensional Breakdown',
        dimensions: [
          { name: 'Intellectual curiosity', pct: 82 },
          { name: 'Self-awareness', pct: 74 },
          { name: 'Openness to new things', pct: 69 }
        ],
        freeResult: 'See your instant free result →',
        explorePatterns: 'Explore Dimension Patterns →'
      }
    },
    trustStrip: {
      title1: 'Free to start.', desc1: 'Take any test and see your basic result without creating an account. No card, no sign-up wall.',
      title2: 'Results you can actually read.', desc2: 'Not a single number and a vague paragraph — a clear breakdown of what each score means for you.',
      title3: 'Private by design.', desc3: 'Your answers and results are yours. They\'re never published, never shared, never shown on a public page.',
      title4: 'Go deeper only if you want to.', desc4: 'A longer AI-written report with a downloadable PDF is there when you want it — and only then.'
    },
    approach: {
      badge: 'A Thoughtful Approach',
      title: 'Most quizzes give you a label. We\'d rather give you the picture.',
      subtitle: 'A four-letter type or a single score can be fun for five minutes, but it doesn\'t explain why you react the way you do at work, in a relationship, or under pressure. So instead of boxing you in, these tests look at the separate traits underneath — and how they work together.',
      steps: [
        { num: '1', title: 'Take the test', desc: 'Answer focused questions at your own pace. There are no trick questions and no wrong answers.' },
        { num: '2', title: 'See your scores in context', desc: 'Your raw scores and percentiles, side by side, so you can tell what\'s genuinely high and what\'s just average for you.' },
        { num: '3', title: 'Look at the separate traits', desc: 'Curiosity, focus, empathy, assertiveness — each one on its own, instead of mashed into one label.' },
        { num: '4', title: 'Spot your patterns', desc: 'Notice how those traits show up in your decisions, your relationships, and the way you handle stress.' },
        { num: '5', title: 'Get the deep report if you want it', desc: 'An AI-written synthesis of the whole picture, whenever you feel like going further.' }
      ]
    },
    categories: {
      badge: 'Browse By Topic',
      title: 'Find the test that matches what\'s on your mind',
      subtitle: 'Start with whatever you\'re curious about — or stuck on — right now.',
      personality: {
        tag: 'Core Traits',
        title: 'Personality tests',
        desc: 'The big stuff: how open, organised, outgoing and steady you tend to be, and how you make decisions when it counts.',
        tests: ['Big Five Personality Test', 'Openness to Experience Test', 'Conscientiousness & Focus Test'],
        cta: 'Explore personality tests'
      },
      relationships: {
        tag: 'Connection',
        title: 'Relationship tests',
        desc: 'How you bond, how you talk things through, and where your boundaries actually sit.',
        tests: ['Adult Attachment Style Test', 'Communication Style Assessment', 'Relational Boundaries Test'],
        cta: 'Explore relationship tests'
      },
      eq: {
        tag: 'Awareness',
        title: 'Emotional intelligence tests',
        desc: 'How well you notice what you\'re feeling, read other people, and keep your cool when things get tense.',
        tests: ['Emotional Intelligence (EQ) Test', 'Empathy & Perspective Test', 'Self-Awareness Assessment'],
        cta: 'Explore emotional intelligence'
      },
      career: {
        tag: 'Professional',
        title: 'Career & work style',
        desc: 'What drives you at work, how you lead, and how you like to work with other people.',
        tests: ['Career Personality Assessment', 'Leadership Style Exploration', 'Collaboration & Work Preferences'],
        cta: 'Explore career tests'
      },
      growth: {
        tag: 'Growth & Resilience',
        title: 'Self-development & resilience',
        desc: 'Bouncing back, speaking up, staying motivated, and thinking flexibly when plans fall apart.',
        tests: ['Resilience & Adaptability Test', 'Constructive Mindset Exploration', 'Stress Response & Recovery', 'Assertiveness & Communication'],
        cta: 'Explore self-development tests'
      }
    },
    popular: {
      badge: 'Featured Tests',
      title: 'The tests people come back to',
      subtitle: 'Proper structured assessments — not five-question quizzes — built for honest self-reflection.',
      viewAll: 'View all assessments',
      takeTest: 'Take Test',
      questionsCount: 'questions',
      minEstimated: 'min'
    },
    howItWorks: {
      badge: 'Simple Process',
      title: 'From first question to real insight, in four steps',
      subtitle: 'From first question to dimensional insight in four simple steps.',
      steps: [
        { num: '01', title: 'Pick a test', desc: 'Choose the topic you\'re curious about: personality, relationships, career, emotional intelligence.' },
        { num: '02', title: 'Answer honestly', desc: 'Rate clear, straightforward statements on a simple 5-point scale. Go with your gut — your first instinct is usually the honest one.' },
        { num: '03', title: 'See your results straight away', desc: 'Your overall score and trait-by-trait breakdown appear instantly, free, with no account.' },
        { num: '04', title: 'Go deeper if you like', desc: 'If you want the full story, unlock a detailed AI report and a PDF you can keep.' }
      ]
    },
    freeFirst: {
      badge: 'Free-First Experience',
      title: 'Start free. Decide later.',
      desc: 'You don\'t pay to take a test, and you don\'t need an account to start one. Finish it, look at your basic result, and then decide for yourself whether the deeper report is worth it.',
      cta: 'Take Your First Test Free',
      boxTitle: 'What\'s free:',
      items: [
        'Taking any assessment, start to finish — free',
        'Instant scores and percentiles',
        'A visual breakdown of your traits',
        'A short written summary of your result',
        'Optional: the in-depth AI dossier (5 credits)'
      ]
    },
    reports: {
      badge: 'Optional In-Depth Layer',
      title: 'Want more than just the score?',
      subtitle: 'Your free result gives you the essentials. The detailed report goes further — it looks at how your traits combine, where your blind spots might be, and how you tend to communicate. Then it puts it all together in one readable story.',
      starter: { name: 'Starter', price: '$4', credits: '20 credits · Up to 4 reports', desc: 'One-time payment. Credits never expire.' },
      growth: { popularBadge: 'Most popular', name: 'Growth', price: '$9', credits: '50 credits · Up to 10 reports', desc: 'One-time payment. Credits never expire.' },
      pro: { name: 'Pro', price: '$19', credits: '120 credits · Up to 24 reports', desc: 'One-time payment. Credits never expire.' },
      viewPricing: 'See How Detailed Reports Work & View All Packages'
    },
    dimensionalDepth: {
      badge: 'Dimensional Depth',
      title: 'One number never tells the whole story',
      desc: 'Personality doesn\'t fit in a single score. That\'s why every result is split into its separate dimensions — so you can see clearly where you\'re strong, where you\'re balanced, and where you\'re still growing.',
      points: [
        { bold: 'Nuance over labels.', text: 'Understand the specific traits behind the score, instead of squeezing yourself into a neat little box.' },
        { bold: 'Patterns across traits.', text: 'High curiosity plus steady focus, for example, often shows up as creative problem-solving. The report shows you connections like that.' },
        { bold: 'Language that helps, not judges.', text: 'Every observation is written to encourage reflection — never to diagnose or label you.' }
      ],
      exampleTag: 'Example result',
      exampleType: 'Profile summary',
      alignmentLabel: 'Overall:',
      alignmentValue: '78%',
      topBadge: 'High intellectual curiosity',
      dim1: 'Curiosity', dim2: 'Creativity & ideas', dim3: 'Novelty-seeking', dim4: 'Flexible thinking',
      suggestTitle: 'What this might mean:',
      suggestText: 'Your answers point to a real appetite for unfamiliar ideas — you like turning concepts over in your head and looking at everyday problems from a fresh angle.'
    },
    privacy: {
      badge: 'Privacy & Security',
      title: 'Your results are personal. We treat them that way.',
      subtitle: 'A personality test asks honest questions. The answers deserve the same respect you\'d give a private conversation.',
      items: [
        { title: 'You own your data.', desc: 'Your results belong to you. Nobody else can view your personal report without your say-so.' },
        { title: 'Nothing public, ever.', desc: 'Public pages never show anyone\'s answers or private results.' },
        { title: 'Never indexed.', desc: 'Personal result and report pages carry strict noindex tags, so search engines don\'t pick them up.' },
        { title: 'Payments are encrypted.', desc: 'Checkout is handled securely through Lemon Squeezy, our merchant of record.' }
      ]
    },
    whoFor: {
      badge: 'Community',
      title: 'Made for anyone who wants to understand themselves a bit better',
      subtitle: 'Designed for anyone seeking structured, grounded self-reflection.',
      groups: [
        { icon: '🧭', title: 'The curious', desc: 'You just want to know how you tick: your traits, your habits, what motivates you.' },
        { icon: '💬', title: 'Couples', desc: 'You\'re figuring out attachment styles, communication habits and boundaries together.' },
        { icon: '📚', title: 'Students & learners', desc: 'You\'re studying how personality works, or just want a sharper picture of your own mind.' },
        { icon: '💼', title: 'Professionals & leaders', desc: 'You\'re reflecting on how you lead, communicate and work with a team.' },
        { icon: '🌱', title: 'People working on themselves', desc: 'Emotional intelligence, resilience, self-awareness: the slow, useful work.' },
        { icon: '💡', title: 'Deep thinkers', desc: 'You like questions that actually make you stop and think.' }
      ]
    },
    faqs: {
      badge: 'Questions & Answers',
      title: 'Questions people usually ask',
      subtitle: 'Everything you need to know about taking tests, viewing results, and detailed reports.',
      items: [
        { q: 'What is a psychology test, exactly?', a: 'A structured questionnaire with standardised statements. It helps you reflect on specific traits, emotional tendencies or relationship patterns — trait by trait, not as one vague label.' },
        { q: 'Are the personality tests really free?', a: 'Yes. Every test is free to take, and you get your score and trait breakdown straight away, without paying anything.' },
        { q: 'Do I need an account?', a: 'No. You can start and finish any test as a guest — no sign-up, no card details. Your basic result appears immediately.' },
        { q: 'How long does a test take?', a: 'Most have 20–25 questions and take about 5–7 minutes at a comfortable pace.' },
        { q: 'What will I actually learn?', a: 'Where you sit on specific traits — curiosity, emotional regulation, conscientiousness, communication style — and how those patterns play out in everyday life.' },
        { q: 'Is this a clinical diagnosis?', a: 'No. These are educational tools for self-reflection. They are not a diagnosis and they don\'t replace a qualified mental health professional.' },
        { q: 'How do the detailed AI reports work?', a: 'If you want more than the free score, you can unlock a full narrative report: it pulls your traits together, looks at strengths and blind spots, and comes as a downloadable PDF.' },
        { q: 'Is there a monthly subscription?', a: 'No. It\'s pay-as-you-go credits — a one-time purchase, no recurring billing.' },
        { q: 'Do credits expire?', a: 'No. Credits you buy never expire. Use them whenever you like.' },
        { q: 'What is a personality assessment?', a: 'A personality assessment is a structured psychological tool that evaluates different facets of your behavioral style, decision-making preferences, and natural strengths rather than reducing you to a simplistic label.' }
      ]
    },
    disclaimer: {
      prefix: 'Important note:',
      text: 'PsychologyCalculator.com offers self-assessments for education and personal reflection. The results are not a clinical, psychological or psychiatric diagnosis, and they are no substitute for advice from a qualified mental health professional.'
    },
    finalCta: {
      title: 'Ready to see what your answers say?',
      subtitle: 'Pick a test, answer at your own pace, and find out what your patterns, strengths and preferences look like laid out clearly.',
      ctaPrimary: 'Take a Free Test →',
      ctaSecondary: 'Browse All Assessments'
    }
  },

  es: {
    hero: {
      badge: 'Psicometría, sin tanto tecnicismo',
      title: 'Tests de personalidad que te dicen',
      titleHighlight: 'algo útil sobre ti',
      subtitle: 'La mayoría de los tests en internet te ponen una etiqueta y te dejan preguntándote qué hacer con ella. Aquí no. Respondes unas preguntas cortas y con sinceridad, y ves tus tendencias bien desglosadas: en qué eres fuerte, en qué te cuesta más y cómo encajan las piezas.',
      ctaPrimary: 'Hacer un Test Gratis',
      ctaSecondary: 'Explorar Evaluaciones',
      trustItems: ['Gratis para empezar', 'Sin cuenta para ver tu resultado básico', 'Unos 5–7 minutos'],
      preview: {
        tag: 'Así se ve un resultado',
        title: 'Tu perfil de curiosidad',
        alignment: '78% en general',
        questionLabel: 'Pregunta 7 de 25',
        questionTopic: 'Curiosidad intelectual',
        questionText: '"Disfruto explorando ideas y puntos de vista que desafían el pensamiento convencional."',
        breakdownTitle: 'Desglose Dimensional',
        dimensions: [
          { name: 'Curiosidad intelectual', pct: 82 },
          { name: 'Autoconocimiento', pct: 74 },
          { name: 'Apertura a lo nuevo', pct: 69 }
        ],
        freeResult: 'Ver mi resultado gratis al instante →',
        explorePatterns: 'Explorar Patrones Dimensionales →'
      }
    },
    trustStrip: {
      title1: 'Gratis para empezar.', desc1: 'Haz cualquier test y ve tu resultado básico sin crear una cuenta. Sin tarjeta, sin registro obligatorio.',
      title2: 'Resultados que se entienden.', desc2: 'No un número suelto y un párrafo vago: un desglose claro de lo que significa cada puntuación para ti.',
      title3: 'Privado por diseño.', desc3: 'Tus respuestas y tus resultados son tuyos. Nunca se publican, nunca se comparten, nunca aparecen en una página pública.',
      title4: 'Profundiza solo si quieres.', desc4: 'El informe largo, escrito con ayuda de IA y descargable en PDF, está ahí para cuando te apetezca — y solo entonces.'
    },
    approach: {
      badge: 'Un Enfoque Reflexivo',
      title: 'La mayoría de los tests te ponen una etiqueta. Aquí preferimos darte el panorama completo.',
      subtitle: 'Un tipo de cuatro letras o una puntuación única pueden ser divertidos cinco minutos, pero no explican por qué reaccionas como reaccionas en el trabajo, en pareja o bajo presión. Por eso, en vez de encasillarte, estos tests miran los rasgos que hay debajo — y cómo se combinan entre sí.',
      steps: [
        { num: '1', title: 'Haz el test', desc: 'Responde preguntas claras a tu ritmo. No hay preguntas con trampa ni respuestas incorrectas.' },
        { num: '2', title: 'Mira tus puntuaciones en contexto', desc: 'Tus puntuaciones y percentiles, lado a lado, para que veas qué es realmente alto y qué es normal en ti.' },
        { num: '3', title: 'Revisa cada rasgo por separado', desc: 'Curiosidad, concentración, empatía, asertividad: cada uno por su cuenta, en vez de todo mezclado en una etiqueta.' },
        { num: '4', title: 'Detecta tus patrones', desc: 'Fíjate en cómo esos rasgos aparecen en tus decisiones, en tus relaciones y en tu forma de manejar el estrés.' },
        { num: '5', title: 'Pide el informe completo si quieres', desc: 'Una síntesis escrita con IA de todo el panorama, cuando te apetezca ir más a fondo.' }
      ]
    },
    categories: {
      badge: 'Explorar por Tema',
      title: 'Encuentra el test que encaje con lo que tienes en la cabeza',
      subtitle: 'Empieza por lo que te dé curiosidad — o por lo que te tenga atascado — ahora mismo.',
      personality: {
        tag: 'Rasgos Clave',
        title: 'Tests de personalidad',
        desc: 'Lo esencial: qué tan abierto, organizado, sociable y estable sueles ser, y cómo tomas decisiones cuando importa.',
        tests: ['Test Big Five', 'Test de apertura a la experiencia', 'Test de responsabilidad y enfoque'],
        cta: 'Explorar tests de personalidad'
      },
      relationships: {
        tag: 'Vínculos',
        title: 'Tests de pareja y relaciones',
        desc: 'Cómo te vinculas, cómo hablas las cosas y dónde están tus límites en realidad.',
        tests: ['Test de estilos de apego adulto', 'Evaluación de comunicación', 'Test de límites en las relaciones'],
        cta: 'Explorar tests de relaciones'
      },
      eq: {
        tag: 'Conciencia',
        title: 'Inteligencia emocional',
        desc: 'Qué tan bien notas lo que sientes, lees a los demás y mantienes la calma cuando las cosas se ponen tensas.',
        tests: ['Test de inteligencia emocional (EQ)', 'Test de empatía y perspectiva', 'Evaluación de autoconocimiento'],
        cta: 'Explorar inteligencia emocional'
      },
      career: {
        tag: 'Profesional',
        title: 'Carrera y trabajo',
        desc: 'Qué te mueve en el trabajo, cómo lideras y cómo te gusta trabajar con otros.',
        tests: ['Evaluación de personalidad profesional', 'Estilo de liderazgo', 'Preferencias de colaboración'],
        cta: 'Explorar tests de carrera'
      },
      growth: {
        tag: 'Crecimiento',
        title: 'Desarrollo personal y resiliencia',
        desc: 'Levantarte después de un golpe, decir lo que piensas, mantener la motivación y pensar con flexibilidad cuando los planes se caen.',
        tests: ['Test de resiliencia y adaptabilidad', 'Mentalidad constructiva', 'Respuesta al estrés', 'Asertividad y comunicación'],
        cta: 'Explorar desarrollo personal'
      }
    },
    popular: {
      badge: 'Tests Destacados',
      title: 'Los tests a los que la gente vuelve',
      subtitle: 'Evaluaciones estructuradas de verdad — no cuestionarios de cinco preguntas — pensadas para reflexionar con honestidad.',
      viewAll: 'Ver todas las evaluaciones',
      takeTest: 'Hacer Test',
      questionsCount: 'preguntas',
      minEstimated: 'min'
    },
    howItWorks: {
      badge: 'Proceso Sencillo',
      title: 'De la primera pregunta a una idea clara, en cuatro pasos',
      subtitle: 'De la primera pregunta a perspectivas dimensionales en cuatro pasos sencillos.',
      steps: [
        { num: '01', title: 'Elige un test', desc: 'Escoge el tema que te dé curiosidad: personalidad, relaciones, carrera, inteligencia emocional.' },
        { num: '02', title: 'Responde con honestidad', desc: 'Valora afirmaciones claras en una escala sencilla de 5 puntos. Hazle caso a tu primer instinto: suele ser el más sincero.' },
        { num: '03', title: 'Ve tus resultados al momento', desc: 'Tu puntuación general y el desglose por rasgos aparecen al instante, gratis y sin cuenta.' },
        { num: '04', title: 'Profundiza si te apetece', desc: 'Si quieres la historia completa, desbloquea el informe detallado con IA y un PDF para guardar.' }
      ]
    },
    freeFirst: {
      badge: 'Experiencia Gratuita',
      title: 'Empieza gratis. Decide después.',
      desc: 'No pagas por hacer un test ni necesitas una cuenta para empezarlo. Termínalo, mira tu resultado básico y decide tú si el informe completo vale la pena.',
      cta: 'Haz tu Primer Test Gratis',
      boxTitle: 'Incluido gratis:',
      items: [
        'Hacer cualquier test, de principio a fin — gratis',
        'Puntuaciones y percentiles al instante',
        'Un desglose visual de tus rasgos',
        'Un resumen corto y escrito de tu resultado',
        'Opcional: el informe completo con IA (5 créditos)'
      ]
    },
    reports: {
      badge: 'Profundidad Opcional',
      title: '¿Quieres algo más que la puntuación?',
      subtitle: 'Tu resultado gratis te da lo esencial. El informe detallado va más allá: mira cómo se combinan tus rasgos, dónde podrían estar tus puntos ciegos y cómo sueles comunicarte. Y lo junta todo en una historia que se lee fácil.',
      starter: { name: 'Inicial', price: '$4 USD', credits: '20 créditos · Hasta 4 informes', desc: 'Pago único. Los créditos nunca caducan.' },
      growth: { popularBadge: 'Más popular', name: 'Crecimiento', price: '$9 USD', credits: '50 créditos · Hasta 10 informes', desc: 'Pago único. Los créditos nunca caducan.' },
      pro: { name: 'Profesional', price: '$19 USD', credits: '120 créditos · Hasta 24 informes', desc: 'Pago único. Los créditos nunca caducan.' },
      viewPricing: 'Conoce los Informes Detallados y Ver Paquetes'
    },
    dimensionalDepth: {
      badge: 'Profundidad Dimensional',
      title: 'Un solo número nunca cuenta toda la historia',
      desc: 'La personalidad no cabe en una puntuación. Por eso cada resultado se divide en sus dimensiones: para que veas con claridad dónde eres fuerte, dónde estás equilibrado y dónde sigues creciendo.',
      points: [
        { bold: 'Matices, no etiquetas.', text: 'Entiende los rasgos concretos detrás de la puntuación, en vez de meterte en una cajita.' },
        { bold: 'Patrones entre rasgos.', text: 'Mucha curiosidad más buena concentración, por ejemplo, suele aparecer como resolución creativa de problemas. El informe te muestra conexiones así.' },
        { bold: 'Un lenguaje que ayuda, no que juzga.', text: 'Cada observación está escrita para invitarte a reflexionar — nunca para diagnosticarte ni etiquetarte.' }
      ],
      exampleTag: 'Ejemplo de resultado',
      exampleType: 'Síntesis de perfil',
      alignmentLabel: 'En general:',
      alignmentValue: '78%',
      topBadge: 'Alta curiosidad intelectual',
      dim1: 'Curiosidad', dim2: 'Creatividad e ideas', dim3: 'Búsqueda de novedad', dim4: 'Flexibilidad de pensamiento',
      suggestTitle: 'Qué podría significar:',
      suggestText: 'Tus respuestas muestran un gusto real por las ideas nuevas: te gusta darle vueltas a los conceptos y mirar los problemas de todos los días desde otro ángulo.'
    },
    privacy: {
      badge: 'Privacidad y Seguridad',
      title: 'Tus resultados son personales. Los tratamos como tales.',
      subtitle: 'Un test de personalidad hace preguntas sinceras. Las respuestas merecen el mismo respeto que una conversación privada.',
      items: [
        { title: 'Tú controlas tus datos.', desc: 'Tus resultados son tuyos. Nadie más puede ver tu informe personal sin tu permiso.' },
        { title: 'Nada público, jamás.', desc: 'Las páginas públicas nunca muestran las respuestas ni los resultados privados de nadie.' },
        { title: 'Nunca indexados.', desc: 'Las páginas personales de resultados llevan etiquetas noindex estrictas, así que los buscadores no las recogen.' },
        { title: 'Pagos cifrados.', desc: 'El pago se procesa de forma segura a través de Lemon Squeezy, nuestro comerciante oficial.' }
      ]
    },
    whoFor: {
      badge: 'Comunidad',
      title: 'Hecho para cualquiera que quiera conocerse un poco mejor',
      subtitle: 'Diseñado para cualquier persona interesada en una autorreflexión fundamentada y constructiva.',
      groups: [
        { icon: '🧭', title: 'Personas curiosas', desc: 'Solo quieres saber cómo funcionas: tus rasgos, tus hábitos, qué te motiva.' },
        { icon: '💬', title: 'Parejas', desc: 'Están descubriendo juntos sus estilos de apego, su comunicación y sus límites.' },
        { icon: '📚', title: 'Estudiantes', desc: 'Estás estudiando cómo funciona la personalidad, o simplemente quieres una imagen más clara de tu propia mente.' },
        { icon: '💼', title: 'Profesionales y líderes', desc: 'Estás reflexionando sobre cómo lideras, cómo te comunicas y cómo trabajas en equipo.' },
        { icon: '🌱', title: 'Gente trabajando en sí misma', desc: 'Inteligencia emocional, resiliencia, autoconocimiento: el trabajo lento y útil.' },
        { icon: '💡', title: 'Mentes reflexivas', desc: 'Te gustan las preguntas que de verdad te hacen parar a pensar.' }
      ]
    },
    faqs: {
      badge: 'Preguntas y Respuestas',
      title: 'Preguntas que nos hacen a menudo',
      subtitle: 'Todo lo que necesitas saber sobre cómo realizar pruebas y consultar informes.',
      items: [
        { q: '¿Qué es exactamente un test psicológico?', a: 'Un cuestionario estructurado con afirmaciones estandarizadas. Te ayuda a reflexionar sobre rasgos concretos, tendencias emocionales o patrones de relación — rasgo por rasgo, no como una etiqueta vaga.' },
        { q: '¿Los tests de personalidad son de verdad gratis?', a: 'Sí. Todos los tests son gratis, y recibes tu puntuación y tu desglose por rasgos al momento, sin pagar nada.' },
        { q: '¿Necesito una cuenta?', a: 'No. Puedes empezar y terminar cualquier test como invitado: sin registro y sin datos de tarjeta. Tu resultado básico aparece de inmediato.' },
        { q: '¿Cuánto dura un test?', a: 'La mayoría tiene entre 20 y 25 preguntas y se completa en unos 5 a 7 minutos, a un ritmo cómodo.' },
        { q: '¿Qué voy a aprender en realidad?', a: 'Dónde estás en rasgos concretos — curiosidad, control emocional, responsabilidad, estilo de comunicación — y cómo esos patrones se notan en tu vida diaria.' },
        { q: '¿Esto es un diagnóstico clínico?', a: 'No. Son herramientas educativas para la autorreflexión. No son un diagnóstico ni sustituyen a un profesional de la salud mental.' },
        { q: '¿Cómo funcionan los informes detallados con IA?', a: 'Si quieres más que la puntuación gratis, puedes desbloquear un informe narrativo completo: junta tus rasgos, mira tus fortalezas y puntos ciegos, y llega como PDF descargable.' },
        { q: '¿Hay suscripción mensual?', a: 'No. Son créditos de pago único: compras una vez y no hay cobros recurrentes.' },
        { q: '¿Los créditos caducan?', a: 'No. Los créditos que compras no caducan nunca. Úsalos cuando quieras.' },
        { q: '¿Mis resultados son confidenciales?', a: 'Sí. Tus resultados y respuestas son privados y nunca se comparten públicamente.' }
      ]
    },
    disclaimer: {
      prefix: 'Aviso importante:',
      text: 'PsychologyCalculator.com ofrece autoevaluaciones con fines educativos y de autorreflexión. Los resultados no constituyen un diagnóstico clínico, psicológico ni psiquiátrico, y no sustituyen el consejo de un profesional de la salud mental.'
    },
    finalCta: {
      title: '¿Listo para ver lo que dicen tus respuestas?',
      subtitle: 'Elige un test, responde a tu ritmo y descubre cómo se ven tus patrones, tus fortalezas y tus preferencias cuando están bien ordenados.',
      ctaPrimary: 'Hacer un Test Gratis →',
      ctaSecondary: 'Ver Todas las Evaluaciones'
    }
  },

  hi: {
    hero: {
      badge: 'साइकोमेट्रिक्स — बिना भारी-भरकम शब्दों के',
      title: 'व्यक्तित्व परीक्षण जो आपके बारे में',
      titleHighlight: 'सच में कुछ काम का बताते हैं',
      subtitle: 'ज़्यादातर ऑनलाइन क्विज़ आपको एक लेबल थमा देते हैं, और फिर आप सोचते रह जाते हैं कि इसका करें क्या। यहाँ ऐसा नहीं है। कुछ छोटे-से ईमानदार सवालों के जवाब दीजिए, और अपनी प्रवृत्तियों को ठीक से बँटा हुआ देखिए — कहाँ आप मज़बूत हैं, कहाँ अटकते हैं, और ये सब आपस में कैसे जुड़ता है।',
      ctaPrimary: 'मुफ़्त परीक्षण दें',
      ctaSecondary: 'सभी परीक्षण देखें',
      trustItems: ['मुफ़्त में शुरू करें', 'बुनियादी परिणाम के लिए खाता ज़रूरी नहीं', 'लगभग 5–7 मिनट'],
      preview: {
        tag: 'परिणाम कैसा दिखता है, देखिए',
        title: 'आपकी जिज्ञासा प्रोफ़ाइल',
        alignment: 'कुल 78%',
        questionLabel: 'प्रश्न 7 of 25',
        questionTopic: 'बौद्धिक जिज्ञासा',
        questionText: '"मुझे ऐसे विचारों और नज़रियों को तलाशना अच्छा लगता है जो पारंपरिक सोच को चुनौती देते हैं।"',
        breakdownTitle: 'आयामीय विश्लेषण',
        dimensions: [
          { name: 'बौद्धिक जिज्ञासा', pct: 82 },
          { name: 'आत्म-जागरूकता', pct: 74 },
          { name: 'नई चीज़ों के प्रति खुलापन', pct: 69 }
        ],
        freeResult: 'अपना मुफ़्त परिणाम तुरंत देखें →',
        explorePatterns: 'आयाम पैटर्न देखें →'
      }
    },
    trustStrip: {
      title1: 'मुफ़्त में शुरू करें।', desc1: 'कोई भी टेस्ट दीजिए और बुनियादी परिणाम बिना खाता बनाए देखिए। न कार्ड, न साइन-अप की दीवार।',
      title2: 'परिणाम जो सच में समझ आएँ।', desc2: 'सिर्फ़ एक नंबर और एक अस्पष्ट पैराग्राफ़ नहीं — हर स्कोर का आपके लिए क्या मतलब है, इसका साफ़ विश्लेषण।',
      title3: 'गोपनीयता, शुरू से ही।', desc3: 'आपके जवाब और परिणाम सिर्फ़ आपके हैं। ये कभी पब्लिक नहीं होते, कभी शेयर नहीं किए जाते, किसी पब्लिक पेज पर नहीं दिखते।',
      title4: 'गहराई में जाइए, सिर्फ़ तब जब आप चाहें।', desc4: 'AI से लिखी लंबी रिपोर्ट और डाउनलोड करने वाला PDF तभी, जब आपको चाहिए — और सिर्फ़ तभी।'
    },
    approach: {
      badge: 'एक वैज्ञानिक दृष्टिकोण',
      title: 'ज़्यादातर क्विज़ आपको एक लेबल देते हैं। हम आपको पूरी तस्वीर देना पसंद करते हैं।',
      subtitle: 'चार अक्षरों वाला टाइप या एक अकेला स्कोर पाँच मिनट के लिए मज़ेदार हो सकता है, पर ये नहीं बताता कि काम पर, रिश्ते में या दबाव में आप वैसा ही क्यों करते हैं जैसा करते हैं। इसलिए ये टेस्ट आपको किसी खाने में बंद करने के बजाय उन अलग-अलग गुणों को देखते हैं जो उसके नीचे हैं — और वे आपस में कैसे काम करते हैं।',
      steps: [
        { num: '1', title: 'टेस्ट दीजिए', desc: 'अपनी गति से साफ़ सवालों के जवाब दीजिए। न कोई चालाक सवाल, न कोई गलत जवाब।' },
        { num: '2', title: 'स्कोर को संदर्भ में समझिए', desc: 'आपके कच्चे स्कोर और पर्सेंटाइल साथ-साथ, ताकि पता चले कि आपके लिए सच में क्या ऊँचा है और क्या बस औसत है।' },
        { num: '3', title: 'हर गुण को अलग से देखिए', desc: 'जिज्ञासा, फोकस, सहानुभूति, मुखरता — हर एक अलग से, न कि एक ही लेबल में मिला-जुला।' },
        { num: '4', title: 'अपने पैटर्न पहचानिए', desc: 'देखिए कि ये गुण आपके फैसलों, आपके रिश्तों और तनाव से निपटने के तरीके में कैसे दिखते हैं।' },
        { num: '5', title: 'गहरी रिपोर्ट लीजिए, अगर चाहें', desc: 'पूरी तस्वीर का AI से लिखा विश्लेषण, जब भी आप और गहराई में जाना चाहें।' }
      ]
    },
    categories: {
      badge: 'विषय अनुसार खोजें',
      title: 'वो टेस्ट चुनिए जो अभी आपके मन में चल रहा है, उससे मेल खाता हो',
      subtitle: 'उसी से शुरू कीजिए जिसके बारे में आप जानना चाहते हैं — या जहाँ आप अटके हुए हैं।',
      personality: {
        tag: 'मूल प्रवृत्तियाँ',
        title: 'व्यक्तित्व परीक्षण',
        desc: 'बड़ी बातें: आप कितने खुले, व्यवस्थित, मिलनसार और स्थिर रहते हैं, और जब मायने रखता है तब फैसले कैसे लेते हैं।',
        tests: ['Big Five व्यक्तित्व परीक्षण', 'अनुभव के प्रति खुलापन टेस्ट', 'कर्तव्यनिष्ठा एवं फोकस टेस्ट'],
        cta: 'व्यक्तित्व परीक्षण देखें'
      },
      relationships: {
        tag: 'संबंध',
        title: 'रिश्ते परीक्षण',
        desc: 'आप कैसे जुड़ते हैं, बातचीत कैसे करते हैं, और आपकी सीमाएँ असल में कहाँ हैं।',
        tests: ['वयस्क लगाव शैली टेस्ट', 'संचार शैली मूल्यांकन', 'संबंध सीमा टेस्ट'],
        cta: 'रिश्ते परीक्षण देखें'
      },
      eq: {
        tag: 'जागरूकता',
        title: 'भावनात्मक बुद्धिमत्ता (EQ)',
        desc: 'आप अपनी भावनाओं को कितनी अच्छी तरह पहचानते हैं, दूसरों को कितना समझते हैं, और तनाव में शांत कैसे रहते हैं।',
        tests: ['भावनात्मक बुद्धिमत्ता (EQ) टेस्ट', 'सहानुभूति एवं दृष्टिकोण टेस्ट', 'आत्म-जागरूकता मूल्यांकन'],
        cta: 'भावनात्मक बुद्धिमत्ता देखें'
      },
      career: {
        tag: 'व्यावसायिक',
        title: 'करियर एवं कार्यशैली',
        desc: 'काम में आपको क्या प्रेरित करता है, आप कैसे नेतृत्व करते हैं, और दूसरों के साथ काम करना आपको कैसा लगता है।',
        tests: ['करियर व्यक्तित्व मूल्यांकन', 'नेतृत्व शैली परीक्षण', 'सहयोग एवं कार्य प्राथमिकताएँ'],
        cta: 'करियर परीक्षण देखें'
      },
      growth: {
        tag: 'विकास एवं लचीलापन',
        title: 'आत्म-विकास एवं सहनशीलता',
        desc: 'मुश्किल के बाद फिर खड़े होना, अपनी बात कहना, प्रेरणा बनाए रखना, और जब योजनाएँ बिगड़ जाएँ तो लचीले ढंग से सोचना।',
        tests: ['लचीलापन एवं अनुकूलनशीलता टेस्ट', 'सकारात्मक मानसिकता अन्वेषण', 'तनाव प्रतिक्रिया', 'मुखरता एवं संवाद'],
        cta: 'आत्म-विकास परीक्षण देखें'
      }
    },
    popular: {
      badge: 'प्रमुख परीक्षण',
      title: 'वे परीक्षण जिन पर लोग बार-बार लौटते हैं',
      subtitle: 'ठीक से बने हुए, संरचित आत्म-मूल्यांकन — पाँच सवाल वाले क्विज़ नहीं — जो ईमानदार आत्म-चिंतन के लिए बनाए गए हैं।',
      viewAll: 'सभी परीक्षण देखें',
      takeTest: 'परीक्षण दें',
      questionsCount: 'प्रश्न',
      minEstimated: 'मिनट'
    },
    howItWorks: {
      badge: 'सरल प्रक्रिया',
      title: 'पहले सवाल से सच्ची समझ तक, चार आसान चरणों में',
      subtitle: 'पहले प्रश्न से लेकर विस्तृत परिणाम तक चार सरल चरणों में।',
      steps: [
        { num: '01', title: 'परीक्षण चुनें', desc: 'वह विषय चुनिए जिसके बारे में आप जानना चाहते हैं: व्यक्तित्व, रिश्ते, करियर, भावनात्मक बुद्धिमत्ता।' },
        { num: '02', title: 'ईमानदारी से उत्तर दें', desc: 'साफ़ कथनों को 5-पॉइंट स्केल पर रेट कीजिए। पहली सहज प्रतिक्रिया पर भरोसा कीजिए — वही सबसे ईमानदार होती है।' },
        { num: '03', title: 'परिणाम तुरंत देखें', desc: 'आपका कुल स्कोर और गुण-दर-गुण विश्लेषण तुरंत, मुफ़्त में, बिना खाते के।' },
        { num: '04', title: 'गहराई में जाइए, अगर चाहें', desc: 'पूरी कहानी चाहिए तो विस्तृत AI रिपोर्ट अनलॉक कीजिए और PDF सहेजकर रखिए।' }
      ]
    },
    freeFirst: {
      badge: 'निःशुल्क अनुभव',
      title: 'मुफ़्त में शुरू करें। फ़ैसला बाद में कीजिए।',
      desc: 'टेस्ट देने के लिए पैसे नहीं देने पड़ते, और शुरू करने के लिए खाता भी नहीं चाहिए। टेस्ट पूरा कीजिए, बुनियादी परिणाम देखिए, और फिर खुद तय कीजिए कि गहरी रिपोर्ट लेना सही रहेगा या नहीं।',
      cta: 'पहला टेस्ट मुफ़्त दें',
      boxTitle: 'मुफ़्त में क्या शामिल है:',
      items: [
        'कोई भी टेस्ट, शुरू से अंत तक — मुफ़्त',
        'तुरंत स्कोर एवं पर्सेंटाइल',
        'आपके गुणों का साफ़-सुथरा विश्लेषण',
        'आपके परिणाम का छोटा-सा लिखित सारांश',
        'वैकल्पिक: विस्तृत AI रिपोर्ट (5 क्रेडिट)'
      ]
    },
    reports: {
      badge: 'विस्तृत रिपोर्ट विकल्प',
      title: 'सिर्फ़ स्कोर से आगे जानना चाहते हैं?',
      subtitle: 'मुफ़्त परिणाम आपको ज़रूरी बातें देता है। विस्तृत रिपोर्ट और आगे जाती है — यह देखती है कि आपके गुण आपस में कैसे जुड़ते हैं, आपकी कमज़ोर कड़ियाँ कहाँ हो सकती हैं, और आप कैसे संवाद करते हैं। फिर यह सब एक पढ़ने लायक कहानी में जोड़ देती है।',
      starter: { name: 'शुरुआती', price: '$4 USD', credits: '20 क्रेडिट · 4 रिपोर्ट तक', desc: 'एकमुश्त भुगतान। क्रेडिट कभी समाप्त नहीं होते।' },
      growth: { popularBadge: 'सबसे लोकप्रिय', name: 'ग्रोथ', price: '$9 USD', credits: '50 क्रेडिट · 10 रिपोर्ट तक', desc: 'एकमुश्त भुगतान। क्रेडिट कभी समाप्त नहीं होते।' },
      pro: { name: 'प्रो', price: '$19 USD', credits: '120 क्रेडिट · 24 रिपोर्ट तक', desc: 'एकमुश्त भुगतान। क्रेडिट कभी समाप्त नहीं होते।' },
      viewPricing: 'विस्तृत रिपोर्ट के बारे में जानें एवं पैकेज देखें'
    },
    dimensionalDepth: {
      badge: 'आयामीय गहराई',
      title: 'एक अकेला नंबर पूरी कहानी कभी नहीं बताता',
      desc: 'व्यक्तित्व एक ही नंबर में नहीं समाता। इसलिए हर परिणाम को उसके अलग-अलग आयामों में बाँटा जाता है — ताकि आप साफ़ देख सकें कि आप कहाँ मज़बूत हैं, कहाँ संतुलित हैं, और कहाँ अभी बढ़ रहे हैं।',
      points: [
        { bold: 'लेबल के बजाय बारीकियाँ।', text: 'स्कोर के पीछे के खास गुणों को समझिए, बजाय खुद को किसी साफ़-सुथरी खाने में ठूँसने के।' },
        { bold: 'गुणों के बीच पैटर्न।', text: 'मिसाल के तौर पर, ज़्यादा जिज्ञासा और पक्का फोकस मिलकर अक्सर रचनात्मक समस्या-समाधान के रूप में दिखते हैं। रिपोर्ट आपको ऐसे जुड़ाव दिखाती है।' },
        { bold: 'ऐसी भाषा जो मदद करे, जज न करे।', text: 'हर टिप्पणी आत्म-चिंतन के लिए लिखी गई है — न कि आपको निदान देने या लेबल लगाने के लिए।' }
      ],
      exampleTag: 'उदाहरण परिणाम',
      exampleType: 'प्रोफ़ाइल सारांश',
      alignmentLabel: 'कुल:',
      alignmentValue: '78%',
      topBadge: 'उच्च बौद्धिक जिज्ञासा',
      dim1: 'जिज्ञासा', dim2: 'रचनात्मकता एवं विचार', dim3: 'नवीनता की खोज', dim4: 'दृष्टिकोण में लचीलापन',
      suggestTitle: 'इसका क्या मतलब हो सकता है:',
      suggestText: 'आपके उत्तर नए विचारों के प्रति सच्ची रुचि दिखाते हैं — आपको मन में विचारों को उलटना-पलटना और रोज़मर्रा की मुश्किलों को नए नज़रिए से देखना पसंद है।'
    },
    privacy: {
      badge: 'गोपनीयता एवं सुरक्षा',
      title: 'आपके परिणाम व्यक्तिगत हैं। हम उन्हें वैसे ही मानते हैं।',
      subtitle: 'व्यक्तित्व परीक्षण ईमानदार सवाल पूछता है। जवाबों को भी उतना ही सम्मान मिलना चाहिए जितना किसी निजी बातचीत को मिलता है।',
      items: [
        { title: 'डेटा पर आपका अधिकार।', desc: 'आपके परिणाम सिर्फ़ आपके हैं। आपकी अनुमति के बिना कोई और आपकी व्यक्तिगत रिपोर्ट नहीं देख सकता।' },
        { title: 'कभी कुछ सार्वजनिक नहीं।', desc: 'पब्लिक पेजों पर कभी किसी के जवाब या निजी परिणाम नहीं दिखाए जाते।' },
        { title: 'सर्च इंजन से सुरक्षित।', desc: 'व्यक्तिगत परिणाम पेजों पर सख्त नो-इंडेक्स टैग लगे होते हैं, ताकि सर्च इंजन उन्हें न उठाएँ।' },
        { title: 'सुरक्षित भुगतान।', desc: 'भुगतान Lemon Squeezy के ज़रिए सुरक्षित रूप से होता है।' }
      ]
    },
    whoFor: {
      badge: 'समुदाय',
      title: 'हर उस व्यक्ति के लिए जो खुद को थोड़ा बेहतर समझना चाहता है',
      subtitle: 'हर उस व्यक्ति के लिए जो संरचित और वास्तविक आत्म-चिंतन करना चाहता है।',
      groups: [
        { icon: '🧭', title: 'जिज्ञासु लोग', desc: 'आप बस जानना चाहते हैं कि आप कैसे काम करते हैं: आपके गुण, आपकी आदतें, आपको क्या प्रेरित करता है।' },
        { icon: '💬', title: 'जोड़े', desc: 'आप साथ मिलकर अपनी लगाव शैली, संवाद और सीमाओं को समझ रहे हैं।' },
        { icon: '📚', title: 'छात्र', desc: 'आप पढ़ रहे हैं कि व्यक्तित्व कैसे काम करता है, या बस अपने मन की साफ़ तस्वीर चाहते हैं।' },
        { icon: '💼', title: 'पेशेवर एवं लीडर्स', desc: 'आप सोच रहे हैं कि आप कैसे नेतृत्व करते हैं, कैसे बात करते हैं और टीम के साथ कैसे काम करते हैं।' },
        { icon: '🌱', title: 'खुद पर काम करने वाले लोग', desc: 'भावनात्मक समझ, सहनशीलता, आत्म-जागरूकता: धीमा पर काम का काम।' },
        { icon: '💡', title: 'गहराई से सोचने वाले', desc: 'आपको वे सवाल पसंद हैं जो सच में रुककर सोचने पर मजबूर कर दें।' }
      ]
    },
    faqs: {
      badge: 'प्रश्न एवं उत्तर',
      title: 'लोग अक्सर ये सवाल पूछते हैं',
      subtitle: 'परीक्षण देने, परिणाम देखने और विस्तृत रिपोर्ट से जुड़े सभी आवश्यक उत्तर।',
      items: [
        { q: 'मनोविज्ञान परीक्षण असल में क्या होता है?', a: 'यह मानकीकृत कथनों पर आधारित एक संरचित प्रश्नावली है। यह खास गुणों, भावनात्मक प्रवृत्तियों या रिश्तों के पैटर्न पर सोचने में मदद करती है — गुण-दर-गुण, न कि एक अस्पष्ट लेबल के तौर पर।' },
        { q: 'क्या व्यक्तित्व परीक्षण सच में मुफ़्त हैं?', a: 'हाँ। हर टेस्ट मुफ़्त है, और आपको स्कोर और गुण-दर-गुण विश्लेषण तुरंत मिलता है, बिना कुछ दिए।' },
        { q: 'क्या खाता बनाना ज़रूरी है?', a: 'नहीं। आप अतिथि के रूप में कोई भी टेस्ट शुरू करके पूरा कर सकते हैं — बिना रजिस्ट्रेशन, बिना कार्ड के। बुनियादी परिणाम तुरंत दिखता है।' },
        { q: 'परीक्षण में कितना समय लगता है?', a: 'ज़्यादातर परीक्षणों में 20 से 25 प्रश्न होते हैं और इन्हें पूरा करने में लगभग 5 से 7 मिनट लगते हैं।' },
        { q: 'मैं इससे असल में क्या सीखूँगा?', a: 'आप जिज्ञासा, भावनात्मक नियंत्रण, कर्तव्यनिष्ठा, संचार शैली जैसे खास गुणों पर अपनी स्थिति जानेंगे — और यह भी कि ये पैटर्न रोज़मर्रा की ज़िंदगी में कैसे दिखते हैं।' },
        { q: 'क्या यह कोई क्लिनिकल निदान है?', a: 'नहीं। ये सिर्फ़ शिक्षा और आत्म-चिंतन के लिए बने साधन हैं। ये निदान नहीं हैं, और किसी योग्य मानसिक स्वास्थ्य विशेषज्ञ की जगह नहीं ले सकते।' },
        { q: 'विस्तृत AI रिपोर्ट कैसे काम करती है?', a: 'अगर मुफ़्त स्कोर से आगे जानना है, तो आप पूरी कहानी वाली रिपोर्ट अनलॉक कर सकते हैं: यह आपके गुणों को जोड़ती है, आपकी शक्तियों और कमज़ोरियों को देखती है, और डाउनलोड करने वाले PDF के रूप में मिलती है।' },
        { q: 'क्या कोई मासिक सदस्यता है?', a: 'नहीं। यह एकमुश्त क्रेडिट प्रणाली है — एक बार खरीदिए, कोई बार-बार कटने वाला बिल नहीं।' },
        { q: 'क्या खरीदे गए क्रेडिट समाप्त होते हैं?', a: 'नहीं। खरीदे गए क्रेडिट कभी समाप्त नहीं होते। जब चाहें, तब इस्तेमाल कीजिए।' },
        { q: 'क्या मेरे परिणाम निजी रहते हैं?', a: 'हाँ, आपके उत्तर और परिणाम पूरी तरह गोपनीय और सुरक्षित रहते हैं।' }
      ]
    },
    disclaimer: {
      prefix: 'महत्वपूर्ण सूचना:',
      text: 'PsychologyCalculator.com आत्म-चिंतन और शिक्षा के उद्देश्य से परीक्षण देता है। परिणाम किसी क्लिनिकल, मनोवैज्ञानिक या मानसिक निदान के बराबर नहीं हैं, और ये किसी योग्य मानसिक स्वास्थ्य विशेषज्ञ की सलाह की जगह नहीं ले सकते।'
    },
    finalCta: {
      title: 'क्या आप जानने के लिए तैयार हैं कि आपके उत्तर क्या कहते हैं?',
      subtitle: 'एक परीक्षण चुनिए, अपनी गति से उत्तर दीजिए, और देखिए कि आपके पैटर्न, आपकी शक्तियाँ और आपकी प्राथमिकताएँ साफ़-साफ़ सामने रखी हुई कैसी लगती हैं।',
      ctaPrimary: 'मुफ़्त परीक्षण दें →',
      ctaSecondary: 'सभी परीक्षण ब्राउज़ करें'
    }
  },

  fr: {
    hero: {
      badge: 'La psychométrie, sans le jargon',
      title: 'Des tests de personnalité qui vous apprennent',
      titleHighlight: 'quelque chose d\'utile sur vous',
      subtitle: 'La plupart des quiz en ligne vous collent une étiquette et vous laissent vous demander quoi en faire. Pas ici. Vous répondez à une courte série de questions, honnêtement, et vous voyez vos tendances décortiquées proprement : vos points forts, vos zones de tension, et la façon dont tout s\'articule.',
      ctaPrimary: 'Passer un Test Gratuit',
      ctaSecondary: 'Explorer les Tests',
      trustItems: ['Gratuit pour commencer', 'Aucun compte nécessaire pour votre résultat de base', 'Environ 5 à 7 minutes'],
      preview: {
        tag: 'À quoi ressemble un résultat',
        title: 'Votre profil de curiosité',
        alignment: '78 % au total',
        questionLabel: 'Question 7 sur 25',
        questionTopic: 'Curiosité intellectuelle',
        questionText: '"J\'aime explorer des idées et des points de vue qui remettent en question la pensée conventionnelle."',
        breakdownTitle: 'Ventilation Dimensionnelle',
        dimensions: [
          { name: 'Curiosité intellectuelle', pct: 82 },
          { name: 'Conscience de soi', pct: 74 },
          { name: 'Ouverture à la nouveauté', pct: 69 }
        ],
        freeResult: 'Voir mon résultat gratuit immédiatement →',
        explorePatterns: 'Explorer les Tendances →'
      }
    },
    trustStrip: {
      title1: 'Gratuit pour commencer.', desc1: 'Passez n\'importe quel test et consultez votre résultat de base sans créer de compte. Pas de carte bancaire, pas de mur d\'inscription.',
      title2: 'Des résultats qu\'on comprend vraiment.', desc2: 'Pas un simple chiffre et un paragraphe vague : une explication claire de ce que chaque score signifie pour vous.',
      title3: 'Privé par nature.', desc3: 'Vos réponses et vos résultats vous appartiennent. Ils ne sont jamais publiés, jamais partagés, jamais affichés sur une page publique.',
      title4: 'Allez plus loin seulement si vous en avez envie.', desc4: 'Le rapport long, rédigé avec l\'aide de l\'IA et téléchargeable en PDF, est là quand vous le souhaitez — et seulement à ce moment-là.'
    },
    approach: {
      badge: 'Une Approche Réfléchie',
      title: 'La plupart des quiz vous donnent une étiquette. Nous, on préfère vous donner le tableau complet.',
      subtitle: 'Un type en quatre lettres ou un score unique, c\'est amusant cinq minutes, mais ça n\'explique pas pourquoi vous réagissez comme vous réagissez au travail, en couple ou sous pression. Alors au lieu de vous mettre dans une case, ces tests regardent les traits qui se cachent dessous — et la façon dont ils se combinent.',
      steps: [
        { num: '1', title: 'Passez le test', desc: 'Répondez à des questions ciblées, à votre rythme. Pas de questions pièges, pas de mauvaises réponses.' },
        { num: '2', title: 'Lisez vos scores en contexte', desc: 'Vos scores bruts et vos percentiles, côte à côte, pour voir ce qui est vraiment élevé chez vous et ce qui est simplement dans votre moyenne.' },
        { num: '3', title: 'Regardez chaque trait séparément', desc: 'Curiosité, concentration, empathie, affirmation de soi : chacun pour soi, au lieu d\'être mélangés dans une seule étiquette.' },
        { num: '4', title: 'Repérez vos schémas', desc: 'Observez comment ces traits se manifestent dans vos décisions, vos relations et votre façon de gérer le stress.' },
        { num: '5', title: 'Demandez le rapport complet si vous voulez', desc: 'Une synthèse rédigée par IA de l\'ensemble du tableau, quand vous avez envie d\'aller plus loin.' }
      ]
    },
    categories: {
      badge: 'Parcourir par Thème',
      title: 'Trouvez le test qui correspond à ce qui vous trotte dans la tête',
      subtitle: 'Commencez par ce qui vous intrigue — ou ce qui vous bloque — en ce moment.',
      personality: {
        tag: 'Traits Fondamentaux',
        title: 'Tests de personnalité',
        desc: 'L\'essentiel : votre ouverture, votre organisation, votre sociabilité, votre stabilité, et votre façon de décider quand ça compte.',
        tests: ['Test Big Five', 'Test d\'ouverture à l\'expérience', 'Test de conscience et de concentration'],
        cta: 'Explorer les tests de personnalité'
      },
      relationships: {
        tag: 'Relations',
        title: 'Tests relationnels et de couple',
        desc: 'Comment vous vous attachez, comment vous parlez des choses, et où se situent vraiment vos limites.',
        tests: ['Test des styles d\'attachement adulte', 'Évaluation de la communication', 'Test des limites relationnelles'],
        cta: 'Explorer les tests relationnels'
      },
      eq: {
        tag: 'Conscience',
        title: 'Intelligence émotionnelle',
        desc: 'À quel point vous remarquez ce que vous ressentez, vous lisez les autres et vous gardez votre calme quand la tension monte.',
        tests: ['Test d\'intelligence émotionnelle (QE)', 'Test d\'empathie et de perspective', 'Évaluation de la conscience de soi'],
        cta: 'Explorer l\'intelligence émotionnelle'
      },
      career: {
        tag: 'Professionnel',
        title: 'Carrière et travail',
        desc: 'Ce qui vous motive au travail, votre façon de mener une équipe et votre manière de collaborer.',
        tests: ['Évaluation de la personnalité professionnelle', 'Style de leadership', 'Préférences de collaboration'],
        cta: 'Explorer les tests de carrière'
      },
      growth: {
        tag: 'Évolution',
        title: 'Développement personnel et résilience',
        desc: 'Rebondir après un coup dur, oser dire ce qu\'on pense, rester motivé et réfléchir avec souplesse quand les plans tombent à l\'eau.',
        tests: ['Test de résilience et d\'adaptabilité', 'État d\'esprit constructif', 'Réaction au stress', 'Assertivité et communication'],
        cta: 'Explorer le développement personnel'
      }
    },
    popular: {
      badge: 'Tests Populaires',
      title: 'Les tests auxquels on revient',
      subtitle: 'De vraies évaluations structurées — pas des quiz de cinq questions — conçues pour une introspection honnête.',
      viewAll: 'Voir tous les tests',
      takeTest: 'Commencer',
      questionsCount: 'questions',
      minEstimated: 'min'
    },
    howItWorks: {
      badge: 'Processus Simple',
      title: 'De la première question à une vraie piste de réflexion, en quatre étapes',
      subtitle: 'De la première question à vos résultats dimensionnels en quatre étapes simples.',
      steps: [
        { num: '01', title: 'Choisissez un test', desc: 'Sélectionnez le sujet qui vous intrigue : personnalité, relations, carrière, intelligence émotionnelle.' },
        { num: '02', title: 'Répondez sincèrement', desc: 'Notez des affirmations claires sur une échelle simple de 1 à 5. Faites confiance à votre première impression : c\'est souvent la plus honnête.' },
        { num: '03', title: 'Découvrez vos résultats tout de suite', desc: 'Votre score global et votre profil trait par trait apparaissent immédiatement, gratuitement, sans compte.' },
        { num: '04', title: 'Allez plus loin si ça vous dit', desc: 'Si vous voulez toute l\'histoire, débloquez le rapport détaillé rédigé par IA et un PDF à conserver.' }
      ]
    },
    freeFirst: {
      badge: 'Accès Gratuit',
      title: 'Commencez gratuitement. Décidez ensuite.',
      desc: 'Vous ne payez pas pour passer un test, et vous n\'avez pas besoin de compte pour commencer. Terminez-le, regardez votre résultat de base, puis décidez vous-même si le rapport complet en vaut la peine.',
      cta: 'Passer Votre Premier Test Gratuit',
      boxTitle: 'Inclus gratuitement :',
      items: [
        'Passer n\'importe quel test, du début à la fin — gratuit',
        'Scores et percentiles instantanés',
        'Une visualisation de votre profil par traits',
        'Un court résumé écrit de votre résultat',
        'En option : le dossier complet avec IA (5 crédits)'
      ]
    },
    reports: {
      badge: 'Niveau Approfondi',
      title: 'Envie d\'aller plus loin que le score ?',
      subtitle: 'Votre résultat gratuit vous donne l\'essentiel. Le rapport détaillé va plus loin : il regarde comment vos traits se combinent, où pourraient se situer vos angles morts et comment vous avez tendance à communiquer. Puis il rassemble tout ça en un récit lisible.',
      starter: { name: 'Découverte', price: '4 $ USD', credits: '20 crédits · Jusqu\'à 4 rapports', desc: 'Paiement unique. Les crédits n\'expirent jamais.' },
      growth: { popularBadge: 'Le plus populaire', name: 'Évolution', price: '9 $ USD', credits: '50 crédits · Jusqu\'à 10 rapports', desc: 'Paiement unique. Les crédits n\'expirent jamais.' },
      pro: { name: 'Expert', price: '19 $ USD', credits: '120 crédits · Jusqu\'à 24 rapports', desc: 'Paiement unique. Les crédits n\'expirent jamais.' },
      viewPricing: 'Découvrir les Rapports Détaillés et Tarifs'
    },
    dimensionalDepth: {
      badge: 'Profondeur Dimensionnelle',
      title: 'Un seul chiffre ne raconte jamais toute l\'histoire',
      desc: 'La personnalité ne tient pas dans un seul score. C\'est pourquoi chaque résultat est découpé en dimensions distinctes — pour que vous voyiez clairement où vous êtes fort, où vous êtes équilibré, et où vous êtes encore en train de grandir.',
      points: [
        { bold: 'Des nuances, pas des étiquettes.', text: 'Comprenez les traits précis derrière le score, au lieu de vous enfermer dans une petite case bien rangée.' },
        { bold: 'Des schémas entre les traits.', text: 'Une forte curiosité associée à une bonne concentration, par exemple, se traduit souvent par une résolution créative des problèmes. Le rapport vous montre ce genre de liens.' },
        { bold: 'Un langage qui aide, pas qui juge.', text: 'Chaque observation est écrite pour nourrir la réflexion — jamais pour vous diagnostiquer ou vous étiqueter.' }
      ],
      exampleTag: 'Exemple de résultat',
      exampleType: 'Synthèse de profil',
      alignmentLabel: 'Au total :',
      alignmentValue: '78%',
      topBadge: 'Forte curiosité intellectuelle',
      dim1: 'Curiosité', dim2: 'Créativité et idées', dim3: 'Recherche de nouveauté', dim4: 'Flexibilité d\'esprit',
      suggestTitle: 'Ce que cela suggère :',
      suggestText: 'Vos réponses montrent un vrai goût pour les idées nouvelles — vous aimez retourner les concepts dans votre tête et regarder les problèmes du quotidien sous un angle neuf.'
    },
    privacy: {
      badge: 'Confidentialité et Sécurité',
      title: 'Vos résultats sont personnels. Nous les traitons comme tels.',
      subtitle: 'Un test de personnalité pose des questions sincères. Les réponses méritent le même respect qu\'une conversation privée.',
      items: [
        { title: 'Vous maîtrisez vos données.', desc: 'Vos résultats vous appartiennent. Personne d\'autre ne peut consulter votre rapport personnel sans votre accord.' },
        { title: 'Rien de public, jamais.', desc: 'Les pages publiques ne montrent jamais les réponses ni les résultats privés de qui que ce soit.' },
        { title: 'Jamais indexés.', desc: 'Les pages personnelles de résultats portent des balises noindex strictes, pour que les moteurs de recherche ne les reprennent pas.' },
        { title: 'Paiements chiffrés.', desc: 'Le paiement est traité en toute sécurité via Lemon Squeezy, notre marchand officiel.' }
      ]
    },
    whoFor: {
      badge: 'Communauté',
      title: 'Fait pour toutes celles et ceux qui veulent un peu mieux se comprendre',
      subtitle: 'À toute personne en quête d\'une introspection structurée et éclairante.',
      groups: [
        { icon: '🧭', title: 'Les curieux', desc: 'Vous voulez simplement savoir comment vous fonctionnez : vos traits, vos habitudes, ce qui vous motive.' },
        { icon: '💬', title: 'Les couples', desc: 'Vous explorez ensemble vos styles d\'attachement, votre communication et vos limites.' },
        { icon: '📚', title: 'Étudiants et passionnés', desc: 'Vous étudiez le fonctionnement de la personnalité, ou vous voulez simplement une image plus nette de votre propre esprit.' },
        { icon: '💼', title: 'Professionnels et leaders', desc: 'Vous réfléchissez à votre façon de mener, de communiquer et de travailler en équipe.' },
        { icon: '🌱', title: 'Celles et ceux qui travaillent sur eux-mêmes', desc: 'Intelligence émotionnelle, résilience, conscience de soi : le travail lent et utile.' },
        { icon: '💡', title: 'Les esprits réflexifs', desc: 'Vous aimez les questions qui vous font vraiment marquer une pause et réfléchir.' }
      ]
    },
    faqs: {
      badge: 'Questions & Réponses',
      title: 'Les questions qu\'on nous pose souvent',
      subtitle: 'Tout ce que vous devez savoir sur la passation des tests et les rapports.',
      items: [
        { q: 'Qu\'est-ce qu\'un test psychologique, exactement ?', a: 'Un questionnaire structuré, fait d\'affirmations standardisées. Il vous aide à réfléchir à des traits précis, à des tendances émotionnelles ou à des schémas relationnels — trait par trait, et non sous une étiquette vague.' },
        { q: 'Les tests de personnalité sont-ils vraiment gratuits ?', a: 'Oui. Tous les tests sont gratuits, et vous recevez votre score et votre profil par traits immédiatement, sans rien payer.' },
        { q: 'Faut-il créer un compte ?', a: 'Non. Vous pouvez commencer et terminer n\'importe quel test en invité — sans inscription, sans coordonnées bancaires. Votre résultat de base apparaît aussitôt.' },
        { q: 'Combien de temps dure un test ?', a: 'La plupart comptent 20 à 25 questions et se terminent en 5 à 7 minutes, à un rythme tranquille.' },
        { q: 'Qu\'est-ce que je vais vraiment apprendre ?', a: 'Où vous vous situez sur des traits précis — curiosité, régulation émotionnelle, conscience, style de communication — et comment ces schémas se manifestent dans la vie de tous les jours.' },
        { q: 'Est-ce un diagnostic clinique ?', a: 'Non. Ce sont des outils pédagogiques d\'autoréflexion. Ils ne constituent pas un diagnostic et ne remplacent pas un professionnel de santé mentale qualifié.' },
        { q: 'Comment fonctionnent les rapports détaillés avec IA ?', a: 'Si vous voulez plus que le score gratuit, vous pouvez débloquer un rapport narratif complet : il rassemble vos traits, examine vos forces et vos angles morts, et arrive en PDF téléchargeable.' },
        { q: 'Y a-t-il un abonnement mensuel ?', a: 'Non. Ce sont des crédits à l\'acte — un achat unique, sans prélèvement récurrent.' },
        { q: 'Les crédits expirent-ils ?', a: 'Non. Les crédits achetés n\'expirent jamais. Utilisez-les quand vous voulez.' }
      ]
    },
    disclaimer: {
      prefix: 'Avertissement important :',
      text: 'PsychologyCalculator.com propose des autoévaluations à des fins d\'éducation et de réflexion personnelle. Les résultats ne constituent pas un diagnostic clinique, psychologique ou psychiatrique, et ne remplacent pas l\'avis d\'un professionnel de santé mentale qualifié.'
    },
    finalCta: {
      title: 'Prêt à découvrir ce que disent vos réponses ?',
      subtitle: 'Choisissez un test, répondez à votre rythme, et voyez ce que vos schémas, vos forces et vos préférences donnent une fois mis noir sur blanc.',
      ctaPrimary: 'Passer un Test Gratuit →',
      ctaSecondary: 'Parcourir Tous les Tests'
    }
  },

  de: {
    hero: {
      badge: 'Psychometrie — ohne Fachchinesisch',
      title: 'Persönlichkeitstests, die Ihnen wirklich etwas',
      titleHighlight: 'über Sie sagen',
      subtitle: 'Die meisten Online-Quiz geben Ihnen ein Etikett und lassen Sie dann damit allein. Diese hier nicht. Sie beantworten eine kurze Reihe ehrlicher Fragen und sehen Ihre Tendenzen sauber aufgeschlüsselt: wo Ihre Stärken liegen, wo es bei Ihnen hakt — und wie die Teile zusammenpassen.',
      ctaPrimary: 'Kostenlosen Test Starten',
      ctaSecondary: 'Alle Tests Entdecken',
      trustItems: ['Kostenlos starten', 'Kein Konto nötig für Ihr Basisergebnis', 'Etwa 5–7 Minuten'],
      preview: {
        tag: 'So sieht ein Ergebnis aus',
        title: 'Ihr Neugier-Profil',
        alignment: '78 % insgesamt',
        questionLabel: 'Frage 7 von 25',
        questionTopic: 'Intellektuelle Neugier',
        questionText: '"Ich beschäftige mich gern mit Ideen, die herkömmliches Denken infrage stellen."',
        breakdownTitle: 'Dimensionale Auswertung',
        dimensions: [
          { name: 'Intellektuelle Neugier', pct: 82 },
          { name: 'Selbstwahrnehmung', pct: 74 },
          { name: 'Offenheit für Neues', pct: 69 }
        ],
        freeResult: 'Mein kostenloses Ergebnis sofort ansehen →',
        explorePatterns: 'Muster Erkunden →'
      }
    },
    trustStrip: {
      title1: 'Kostenlos starten.', desc1: 'Machen Sie jeden Test und sehen Sie Ihr Basisergebnis — ohne Konto, ohne Karte, ohne Anmeldewand.',
      title2: 'Ergebnisse, die man wirklich versteht.', desc2: 'Keine einzelne Zahl und ein vager Absatz, sondern eine klare Aufschlüsselung dessen, was jeder Wert für Sie bedeutet.',
      title3: 'Privatsphäre von Anfang an.', desc3: 'Ihre Antworten und Ergebnisse gehören Ihnen. Sie werden nie veröffentlicht, nie geteilt, nie auf einer öffentlichen Seite gezeigt.',
      title4: 'Tiefe nur, wenn Sie sie wollen.', desc4: 'Der ausführliche KI-Bericht mit PDF zum Herunterladen ist da, wenn Sie ihn möchten — und nur dann.'
    },
    approach: {
      badge: 'Ein Fundierter Ansatz',
      title: 'Die meisten Quiz geben Ihnen ein Etikett. Wir zeigen Ihnen lieber das ganze Bild.',
      subtitle: 'Ein Vier-Buchstaben-Typ oder eine einzige Zahl kann fünf Minuten lang Spaß machen — erklärt aber nicht, warum Sie im Job, in einer Beziehung oder unter Druck so reagieren, wie Sie reagieren. Deshalb schauen diese Tests nicht auf eine Schublade, sondern auf die einzelnen Eigenschaften darunter — und darauf, wie sie zusammenspielen.',
      steps: [
        { num: '1', title: 'Test machen', desc: 'Beantworten Sie klare Fragen in Ihrem eigenen Tempo. Es gibt keine Fangfragen und keine falschen Antworten.' },
        { num: '2', title: 'Werte im Zusammenhang sehen', desc: 'Rohwerte und Perzentile nebeneinander, damit Sie erkennen, was bei Ihnen wirklich hoch ist — und was einfach Ihr Durchschnitt ist.' },
        { num: '3', title: 'Jede Eigenschaft für sich betrachten', desc: 'Neugier, Fokus, Empathie, Durchsetzungsvermögen: einzeln statt zu einem Etikett vermischt.' },
        { num: '4', title: 'Ihre Muster erkennen', desc: 'Sehen Sie, wie sich diese Eigenschaften in Ihren Entscheidungen, Ihren Beziehungen und Ihrem Umgang mit Stress zeigen.' },
        { num: '5', title: 'Auf Wunsch den ausführlichen Bericht holen', desc: 'Eine KI-geschriebene Zusammenschau des Gesamtbildes, wann immer Sie tiefer einsteigen möchten.' }
      ]
    },
    categories: {
      badge: 'Nach Thema Erkunden',
      title: 'Finden Sie den Test, der zu dem passt, was Sie gerade beschäftigt',
      subtitle: 'Fangen Sie mit dem an, was Sie neugierig macht — oder womit Sie gerade feststecken.',
      personality: {
        tag: 'Kernmerkmale',
        title: 'Persönlichkeitstests',
        desc: 'Die großen Fragen: Wie offen, organisiert, kontaktfreudig und ausgeglichen sind Sie — und wie entscheiden Sie, wenn es darauf ankommt?',
        tests: ['Big-Five-Persönlichkeitstest', 'Offenheit für Erfahrungen', 'Gewissenhaftigkeit & Fokus'],
        cta: 'Persönlichkeitstests entdecken'
      },
      relationships: {
        tag: 'Verbindung',
        title: 'Beziehungstests',
        desc: 'Wie Sie sich binden, wie Sie Dinge ansprechen und wo Ihre Grenzen wirklich verlaufen.',
        tests: ['Bindungsstil-Test für Erwachsene', 'Kommunikationsstil-Analyse', 'Beziehungsgrenzen-Test'],
        cta: 'Beziehungstests entdecken'
      },
      eq: {
        tag: 'Wahrnehmung',
        title: 'Emotionale Intelligenz',
        desc: 'Wie gut Sie wahrnehmen, was Sie fühlen, andere Menschen lesen und ruhig bleiben, wenn es brenzlig wird.',
        tests: ['Test zur emotionalen Intelligenz (EQ)', 'Empathie & Perspektivwechsel', 'Selbstwahrnehmungs-Test'],
        cta: 'Emotionale Intelligenz entdecken'
      },
      career: {
        tag: 'Beruflich',
        title: 'Karriere & Arbeitsstil',
        desc: 'Was Sie im Job antreibt, wie Sie führen und wie Sie gern mit anderen zusammenarbeiten.',
        tests: ['Berufliche Persönlichkeitsanalyse', 'Führungsstil-Test', 'Zusammenarbeitspräferenzen'],
        cta: 'Karrieretests entdecken'
      },
      growth: {
        tag: 'Entwicklung',
        title: 'Selbstentwicklung & Resilienz',
        desc: 'Nach Rückschlägen wieder aufstehen, die eigene Meinung sagen, motiviert bleiben und flexibel denken, wenn Pläne platzen.',
        tests: ['Resilienz & Anpassungsfähigkeit', 'Konstruktive Denkweise', 'Stressbewältigung', 'Selbstbehauptung'],
        cta: 'Selbstentwicklung entdecken'
      }
    },
    popular: {
      badge: 'Beliebte Tests',
      title: 'Die Tests, zu denen die Leute zurückkommen',
      subtitle: 'Echte, strukturierte Selbsttests — keine Fünf-Fragen-Quiz — gemacht für ehrliche Selbstreflexion.',
      viewAll: 'Alle Tests ansehen',
      takeTest: 'Test Starten',
      questionsCount: 'Fragen',
      minEstimated: 'Min.'
    },
    howItWorks: {
      badge: 'Einfacher Ablauf',
      title: 'Von der ersten Frage zur echten Erkenntnis — in vier Schritten',
      subtitle: 'Von der ersten Frage bis zu dimensionalen Erkenntnissen in vier Schritten.',
      steps: [
        { num: '01', title: 'Test auswählen', desc: 'Wählen Sie das Thema, das Sie interessiert: Persönlichkeit, Beziehungen, Karriere, emotionale Intelligenz.' },
        { num: '02', title: 'Ehrlich antworten', desc: 'Bewerten Sie klare Aussagen auf einer einfachen 5-Punkte-Skala. Vertrauen Sie Ihrem ersten Impuls — er ist meist der ehrlichste.' },
        { num: '03', title: 'Ergebnisse sofort sehen', desc: 'Ihr Gesamtergebnis und das Profil nach Eigenschaften erscheinen sofort, kostenlos und ohne Konto.' },
        { num: '04', title: 'Auf Wunsch vertiefen', desc: 'Wenn Sie die ganze Geschichte wollen, schalten Sie den ausführlichen KI-Bericht und ein PDF zum Aufbewahren frei.' }
      ]
    },
    freeFirst: {
      badge: 'Kostenloses Erlebnis',
      title: 'Kostenlos starten. Später entscheiden.',
      desc: 'Sie zahlen nichts für einen Test und brauchen kein Konto, um anzufangen. Machen Sie ihn fertig, schauen Sie sich Ihr Basisergebnis an — und entscheiden Sie dann selbst, ob sich der ausführliche Bericht für Sie lohnt.',
      cta: 'Ersten Test Kostenlos Starten',
      boxTitle: 'Kostenlos enthalten:',
      items: [
        'Jeden Test von Anfang bis Ende durchführen — kostenlos',
        'Sofortige Werte und Perzentile',
        'Eine anschauliche Aufschlüsselung Ihrer Eigenschaften',
        'Eine kurze schriftliche Zusammenfassung Ihres Ergebnisses',
        'Optional: das ausführliche KI-Dossier (5 Credits)'
      ]
    },
    reports: {
      badge: 'Optionale Vertiefung',
      title: 'Wollen Sie mehr als nur den Wert?',
      subtitle: 'Ihr kostenloses Ergebnis liefert die Grundlage. Der ausführliche Bericht geht weiter: Er schaut sich an, wie Ihre Eigenschaften zusammenspielen, wo mögliche blinde Flecken liegen und wie Sie üblicherweise kommunizieren. Und er fügt alles zu einer gut lesbaren Geschichte zusammen.',
      starter: { name: 'Starter', price: '$4 USD', credits: '20 Credits · Bis zu 4 Berichte', desc: 'Einmalzahlung. Credits verfallen nie.' },
      growth: { popularBadge: 'Am beliebtesten', name: 'Growth', price: '$9 USD', credits: '50 Credits · Bis zu 10 Berichte', desc: 'Einmalzahlung. Credits verfallen nie.' },
      pro: { name: 'Pro', price: '$19 USD', credits: '120 Credits · Bis zu 24 Berichte', desc: 'Einmalzahlung. Credits verfallen nie.' },
      viewPricing: 'Berichte Kennenlernen & Pakete Ansehen'
    },
    dimensionalDepth: {
      badge: 'Dimensionale Tiefe',
      title: 'Eine einzige Zahl erzählt nie die ganze Geschichte',
      desc: 'Persönlichkeit passt nicht in einen einzigen Wert. Darum wird jedes Ergebnis in seine einzelnen Dimensionen zerlegt — damit Sie klar sehen, wo Sie stark sind, wo Sie ausgeglichen sind und wo Sie noch wachsen.',
      points: [
        { bold: 'Nuancen statt Etiketten.', text: 'Verstehen Sie die konkreten Eigenschaften hinter dem Wert, statt sich in eine saubere kleine Schublade zu zwängen.' },
        { bold: 'Muster zwischen den Eigenschaften.', text: 'Hohe Neugier plus verlässlicher Fokus zeigt sich zum Beispiel oft als kreatives Problemlösen. Der Bericht zeigt Ihnen solche Zusammenhänge.' },
        { bold: 'Sprache, die hilft — nicht urteilt.', text: 'Jede Beobachtung ist so geschrieben, dass sie zum Nachdenken anregt — nie, um Sie zu diagnostizieren oder abzustempeln.' }
      ],
      exampleTag: 'Beispiel-Ergebnis',
      exampleType: 'Profil-Zusammenfassung',
      alignmentLabel: 'Insgesamt:',
      alignmentValue: '78%',
      topBadge: 'Hohe intellektuelle Neugier',
      dim1: 'Neugier', dim2: 'Kreativität & Ideen', dim3: 'Offenheit für Neues', dim4: 'Flexibles Denken',
      suggestTitle: 'Was das bedeuten könnte:',
      suggestText: 'Ihre Antworten zeigen eine echte Freude an neuen Konzepten — Sie drehen Ideen gern im Kopf hin und her und schauen alltägliche Probleme aus einem frischen Blickwinkel an.'
    },
    privacy: {
      badge: 'Datenschutz & Sicherheit',
      title: 'Ihre Ergebnisse sind persönlich. Wir behandeln sie auch so.',
      subtitle: 'Ein Persönlichkeitstest stellt ehrliche Fragen. Die Antworten verdienen denselben Respekt wie ein privates Gespräch.',
      items: [
        { title: 'Sie haben die Kontrolle über Ihre Daten.', desc: 'Ihre Ergebnisse gehören Ihnen. Niemand sonst kann Ihren persönlichen Bericht ohne Ihr Einverständnis einsehen.' },
        { title: 'Nichts Öffentliches, niemals.', desc: 'Öffentliche Seiten zeigen niemals Antworten oder private Ergebnisse von irgendjemandem.' },
        { title: 'Niemals indexiert.', desc: 'Persönliche Ergebnis- und Berichtsseiten tragen strenge Noindex-Tags, damit Suchmaschinen sie nicht erfassen.' },
        { title: 'Sichere Zahlung.', desc: 'Die Zahlung läuft verschlüsselt über Lemon Squeezy, unseren Merchant of Record.' }
      ]
    },
    whoFor: {
      badge: 'Community',
      title: 'Gemacht für alle, die sich selbst ein bisschen besser verstehen wollen',
      subtitle: 'Für alle, die fundierte und konstruktive Selbsterkenntnis schätzen.',
      groups: [
        { icon: '🧭', title: 'Neugierige Menschen', desc: 'Sie wollen einfach wissen, wie Sie ticken: Ihre Eigenschaften, Ihre Gewohnheiten, was Sie antreibt.' },
        { icon: '💬', title: 'Paare', desc: 'Sie erkunden gemeinsam Bindungsstile, Kommunikation und Grenzen.' },
        { icon: '📚', title: 'Lernende & Studierende', desc: 'Sie beschäftigen sich damit, wie Persönlichkeit funktioniert — oder wollen einfach ein schärferes Bild vom eigenen Denken.' },
        { icon: '💼', title: 'Fach- & Führungskräfte', desc: 'Sie reflektieren darüber, wie Sie führen, kommunizieren und im Team arbeiten.' },
        { icon: '🌱', title: 'Menschen, die an sich arbeiten', desc: 'Emotionale Intelligenz, Resilienz, Selbstwahrnehmung: die langsame, lohnende Arbeit.' },
        { icon: '💡', title: 'Reflektierte Denker', desc: 'Sie mögen Fragen, bei denen man wirklich einmal innehält und nachdenkt.' }
      ]
    },
    faqs: {
      badge: 'Fragen & Antworten',
      title: 'Fragen, die uns oft gestellt werden',
      subtitle: 'Alles, was Sie über Tests, Ergebnisse und Berichte wissen müssen.',
      items: [
        { q: 'Was ist ein psychologischer Test genau?', a: 'Ein strukturierter Fragebogen mit standardisierten Aussagen. Er hilft Ihnen, über konkrete Eigenschaften, emotionale Tendenzen oder Beziehungsmuster nachzudenken — Eigenschaft für Eigenschaft, nicht als ein vages Etikett.' },
        { q: 'Sind die Persönlichkeitstests wirklich kostenlos?', a: 'Ja. Jeder Test ist kostenlos, und Sie erhalten Ihren Wert und Ihr Eigenschaften-Profil sofort — ohne etwas zu zahlen.' },
        { q: 'Brauche ich ein Konto?', a: 'Nein. Sie können jeden Test als Gast starten und beenden — ohne Anmeldung, ohne Kartendaten. Ihr Basisergebnis erscheint sofort.' },
        { q: 'Wie lange dauert ein Test?', a: 'Die meisten haben 20 bis 25 Fragen und dauern etwa 5 bis 7 Minuten, in ruhigem Tempo.' },
        { q: 'Was werde ich wirklich lernen?', a: 'Wo Sie bei konkreten Eigenschaften stehen — Neugier, emotionale Regulation, Gewissenhaftigkeit, Kommunikationsstil — und wie sich diese Muster im Alltag zeigen.' },
        { q: 'Ist das eine klinische Diagnose?', a: 'Nein. Es sind pädagogische Werkzeuge zur Selbstreflexion. Sie sind keine Diagnose und ersetzen keine qualifizierte Fachkraft im Bereich psychische Gesundheit.' },
        { q: 'Wie funktionieren die ausführlichen KI-Berichte?', a: 'Wenn Sie mehr wollen als den kostenlosen Wert, können Sie einen vollständigen narrativen Bericht freischalten: Er führt Ihre Eigenschaften zusammen, schaut auf Stärken und blinde Flecken — und kommt als PDF zum Herunterladen.' },
        { q: 'Gibt es ein monatliches Abo?', a: 'Nein. Es sind Credits zum Einmalkauf — einmal zahlen, keine wiederkehrende Abrechnung.' },
        { q: 'Verfallen gekaufte Credits?', a: 'Nein. Gekaufte Credits verfallen nie. Nutzen Sie sie, wann Sie möchten.' }
      ]
    },
    disclaimer: {
      prefix: 'Wichtiger Hinweis:',
      text: 'PsychologyCalculator.com bietet Selbsttests zu Bildungs- und Reflexionszwecken an. Die Ergebnisse sind keine klinische, psychologische oder psychiatrische Diagnose und ersetzen keinen Rat einer qualifizierten Fachkraft für psychische Gesundheit.'
    },
    finalCta: {
      title: 'Bereit zu sehen, was Ihre Antworten sagen?',
      subtitle: 'Wählen Sie einen Test, antworten Sie in Ihrem Tempo — und sehen Sie, wie Ihre Muster, Stärken und Vorlieben aussehen, wenn sie einmal klar vor Ihnen liegen.',
      ctaPrimary: 'Kostenlosen Test Starten →',
      ctaSecondary: 'Alle Tests Durchsuchen'
    }
  },

  pt: {
    hero: {
      badge: 'Psicometria, sem tanto jargão',
      title: 'Testes de personalidade que dizem',
      titleHighlight: 'algo útil sobre você',
      subtitle: 'A maioria dos testes na internet te coloca um rótulo e te deixa sem saber o que fazer com ele. Aqui não. Você responde uma série curta de perguntas, com sinceridade, e vê suas tendências bem destrinchadas: onde você é forte, onde você tropeça mais — e como as peças se encaixam.',
      ctaPrimary: 'Fazer Teste Grátis',
      ctaSecondary: 'Explorar Todos os Testes',
      trustItems: ['Grátis para começar', 'Sem conta para ver seu resultado básico', 'Uns 5 a 7 minutos'],
      preview: {
        tag: 'É assim que fica um resultado',
        title: 'Seu perfil de curiosidade',
        alignment: '78% no geral',
        questionLabel: 'Questão 7 de 25',
        questionTopic: 'Curiosidade intelectual',
        questionText: '"Gosto de explorar ideias e perspectivas que desafiam o pensamento convencional."',
        breakdownTitle: 'Detalhamento Dimensional',
        dimensions: [
          { name: 'Curiosidade intelectual', pct: 82 },
          { name: 'Autoconsciência', pct: 74 },
          { name: 'Abertura ao novo', pct: 69 }
        ],
        freeResult: 'Ver meu resultado grátis na hora →',
        explorePatterns: 'Explorar Padrões →'
      }
    },
    trustStrip: {
      title1: 'Grátis para começar.', desc1: 'Faça qualquer teste e veja seu resultado básico sem criar conta. Sem cartão, sem cadastro obrigatório.',
      title2: 'Resultados que dá para entender.', desc2: 'Não um número solto e um parágrafo vago: um detalhamento claro do que cada pontuação significa para você.',
      title3: 'Privado por princípio.', desc3: 'Suas respostas e seus resultados são seus. Nunca são publicados, nunca são compartilhados, nunca aparecem numa página pública.',
      title4: 'Aprofunde só se quiser.', desc4: 'O relatório longo, escrito com ajuda de IA e baixável em PDF, está aí para quando der vontade — e só nessa hora.'
    },
    approach: {
      badge: 'Uma Abordagem Cuidadosa',
      title: 'A maioria dos testes te dá um rótulo. Aqui a gente prefere te mostrar o quadro inteiro.',
      subtitle: 'Um tipo de quatro letras ou uma pontuação única podem ser divertidos por cinco minutos, mas não explicam por que você reage como reage no trabalho, num relacionamento ou sob pressão. Por isso, em vez de te encaixar numa caixa, esses testes olham os traços que estão por baixo — e como eles se combinam.',
      steps: [
        { num: '1', title: 'Faça o teste', desc: 'Responda perguntas claras no seu ritmo. Não tem pergunta pegadinha nem resposta errada.' },
        { num: '2', title: 'Veja suas pontuações em contexto', desc: 'Suas pontuações e percentis, lado a lado, para você perceber o que é realmente alto em você e o que é só a sua média.' },
        { num: '3', title: 'Olhe cada traço separadamente', desc: 'Curiosidade, foco, empatia, assertividade: um de cada vez, em vez de tudo misturado num rótulo só.' },
        { num: '4', title: 'Perceba seus padrões', desc: 'Repare como esses traços aparecem nas suas decisões, nos seus relacionamentos e no seu jeito de lidar com o estresse.' },
        { num: '5', title: 'Peça o relatório completo se quiser', desc: 'Uma síntese escrita com IA do quadro inteiro, quando der vontade de ir mais fundo.' }
      ]
    },
    categories: {
      badge: 'Navegar por Tema',
      title: 'Ache o teste que combina com o que está na sua cabeça',
      subtitle: 'Comece pelo que te deixa curioso — ou pelo que está te travando — agora mesmo.',
      personality: {
        tag: 'Traços Centrais',
        title: 'Testes de personalidade',
        desc: 'O essencial: o quanto você é aberto, organizado, sociável e estável, e como você decide quando a coisa é séria.',
        tests: ['Teste Big Five', 'Teste de abertura a experiências', 'Teste de conscienciosidade e foco'],
        cta: 'Explorar testes de personalidade'
      },
      relationships: {
        tag: 'Conexão',
        title: 'Testes de relacionamento',
        desc: 'Como você se vincula, como você conversa as coisas e onde ficam seus limites de verdade.',
        tests: ['Teste de estilos de apego adulto', 'Avaliação de comunicação', 'Teste de limites no relacionamento'],
        cta: 'Explorar testes de relacionamento'
      },
      eq: {
        tag: 'Consciência',
        title: 'Inteligência emocional',
        desc: 'O quanto você percebe o que sente, lê as outras pessoas e mantém a calma quando a tensão aperta.',
        tests: ['Teste de inteligência emocional (QE)', 'Teste de empatia e perspectiva', 'Avaliação de autoconhecimento'],
        cta: 'Explorar inteligência emocional'
      },
      career: {
        tag: 'Profissional',
        title: 'Carreira e trabalho',
        desc: 'O que te move no trabalho, como você lidera e como gosta de trabalhar com os outros.',
        tests: ['Avaliação de personalidade profissional', 'Estilo de liderança', 'Preferências de colaboração'],
        cta: 'Explorar testes de carreira'
      },
      growth: {
        tag: 'Evolução',
        title: 'Autodesenvolvimento e resiliência',
        desc: 'Se levantar depois de um tombo, dizer o que pensa, manter a motivação e pensar com flexibilidade quando os planos desandam.',
        tests: ['Teste de resiliência e adaptabilidade', 'Mentalidade construtiva', 'Resposta ao estresse', 'Assertividade e comunicação'],
        cta: 'Explorar autodesenvolvimento'
      }
    },
    popular: {
      badge: 'Destaques',
      title: 'Os testes aos quais as pessoas sempre voltam',
      subtitle: 'Avaliações estruturadas de verdade — não questionários de cinco perguntas — feitas para uma autorreflexão honesta.',
      viewAll: 'Ver todos os testes',
      takeTest: 'Fazer Teste',
      questionsCount: 'questões',
      minEstimated: 'min'
    },
    howItWorks: {
      badge: 'Processo Simples',
      title: 'Da primeira pergunta a uma ideia clara, em quatro passos',
      subtitle: 'Da primeira pergunta aos insights dimensionais em quatro passos simples.',
      steps: [
        { num: '01', title: 'Escolha um teste', desc: 'Selecione o tema que te deixa curioso: personalidade, relacionamentos, carreira, inteligência emocional.' },
        { num: '02', title: 'Responda com sinceridade', desc: 'Avalie afirmações claras numa escala simples de 5 pontos. Confie no seu primeiro instinto: costuma ser o mais sincero.' },
        { num: '03', title: 'Veja seus resultados na hora', desc: 'Sua pontuação geral e o detalhamento por traço aparecem imediatamente, grátis e sem conta.' },
        { num: '04', title: 'Aprofunde se der vontade', desc: 'Se quiser a história completa, desbloqueie o relatório detalhado com IA e um PDF para guardar.' }
      ]
    },
    freeFirst: {
      badge: 'Experiência Gratuita',
      title: 'Comece grátis. Decida depois.',
      desc: 'Você não paga para fazer um teste nem precisa de conta para começar. Termine, olhe seu resultado básico e decida você mesmo se o relatório completo vale a pena.',
      cta: 'Fazer Primeiro Teste Grátis',
      boxTitle: 'Incluído grátis:',
      items: [
        'Fazer qualquer teste, do começo ao fim — grátis',
        'Pontuações e percentis na hora',
        'Um detalhamento visual dos seus traços',
        'Um resumo curto e escrito do seu resultado',
        'Opcional: o dossiê completo com IA (5 créditos)'
      ]
    },
    reports: {
      badge: 'Camada Aprofundada',
      title: 'Quer mais do que só a pontuação?',
      subtitle: 'Seu resultado grátis te dá o essencial. O relatório detalhado vai além: olha como seus traços se combinam, onde podem estar seus pontos cegos e como você costuma se comunicar. E junta tudo numa história fácil de ler.',
      starter: { name: 'Inicial', price: '$4 USD', credits: '20 créditos · Até 4 relatórios', desc: 'Pagamento único. Créditos nunca expiram.' },
      growth: { popularBadge: 'Mais popular', name: 'Evolução', price: '$9 USD', credits: '50 créditos · Até 10 relatórios', desc: 'Pagamento único. Créditos nunca expiram.' },
      pro: { name: 'Profissional', price: '$19 USD', credits: '120 créditos · Até 24 relatórios', desc: 'Pagamento único. Créditos nunca expiram.' },
      viewPricing: 'Conhecer Relatórios Detalhados e Pacotes'
    },
    dimensionalDepth: {
      badge: 'Profundidade Dimensional',
      title: 'Um número só nunca conta a história inteira',
      desc: 'Personalidade não cabe numa pontuação. Por isso cada resultado é dividido nas suas dimensões: para você ver com clareza onde é forte, onde está equilibrado e onde ainda está crescendo.',
      points: [
        { bold: 'Nuances, não rótulos.', text: 'Entenda os traços concretos por trás da pontuação, em vez de se enfiar numa caixinha.' },
        { bold: 'Padrões entre os traços.', text: 'Muita curiosidade mais bom foco, por exemplo, costuma aparecer como resolução criativa de problemas. O relatório te mostra conexões assim.' },
        { bold: 'Uma linguagem que ajuda, não que julga.', text: 'Cada observação é escrita para convidar à reflexão — nunca para te diagnosticar nem te rotular.' }
      ],
      exampleTag: 'Exemplo de resultado',
      exampleType: 'Síntese de perfil',
      alignmentLabel: 'No geral:',
      alignmentValue: '78%',
      topBadge: 'Alta curiosidade intelectual',
      dim1: 'Curiosidade', dim2: 'Criatividade e ideias', dim3: 'Busca por novidade', dim4: 'Flexibilidade de pensamento',
      suggestTitle: 'O que isso pode significar:',
      suggestText: 'Suas respostas mostram um gosto de verdade por ideias novas: você gosta de ficar remoendo conceitos na cabeça e de olhar os problemas do dia a dia por outro ângulo.'
    },
    privacy: {
      badge: 'Privacidade e Segurança',
      title: 'Seus resultados são pessoais. A gente trata eles assim.',
      subtitle: 'Um teste de personalidade faz perguntas sinceras. As respostas merecem o mesmo respeito de uma conversa particular.',
      items: [
        { title: 'Você controla seus dados.', desc: 'Seus resultados são seus. Ninguém mais pode ver seu relatório pessoal sem a sua permissão.' },
        { title: 'Nada público, nunca.', desc: 'As páginas públicas nunca mostram as respostas nem os resultados privados de ninguém.' },
        { title: 'Nunca indexado.', desc: 'As páginas pessoais de resultado levam tags noindex rigorosas, então os buscadores não pegam elas.' },
        { title: 'Pagamento criptografado.', desc: 'O pagamento é processado com segurança pela Lemon Squeezy, nossa comerciante oficial.' }
      ]
    },
    whoFor: {
      badge: 'Comunidade',
      title: 'Feito para qualquer pessoa que queira se conhecer um pouco melhor',
      subtitle: 'Para qualquer pessoa que valoriza o autoconhecimento fundamentado e prático.',
      groups: [
        { icon: '🧭', title: 'Pessoas curiosas', desc: 'Você só quer saber como funciona: seus traços, seus hábitos, o que te motiva.' },
        { icon: '💬', title: 'Casais', desc: 'Vocês estão descobrindo juntos seus estilos de apego, sua comunicação e seus limites.' },
        { icon: '📚', title: 'Estudantes', desc: 'Você está estudando como a personalidade funciona, ou só quer uma imagem mais nítida da sua própria mente.' },
        { icon: '💼', title: 'Profissionais e líderes', desc: 'Você está refletindo sobre como lidera, como se comunica e como trabalha em equipe.' },
        { icon: '🌱', title: 'Gente trabalhando em si mesma', desc: 'Inteligência emocional, resiliência, autoconhecimento: o trabalho lento e útil.' },
        { icon: '💡', title: 'Pensadores reflexivos', desc: 'Você gosta de perguntas que fazem a gente parar para pensar de verdade.' }
      ]
    },
    faqs: {
      badge: 'Perguntas e Respostas',
      title: 'Perguntas que fazem para a gente com frequência',
      subtitle: 'Tudo o que você precisa saber sobre fazer testes e acessar relatórios.',
      items: [
        { q: 'O que é exatamente um teste psicológico?', a: 'Um questionário estruturado com afirmações padronizadas. Ele ajuda você a refletir sobre traços concretos, tendências emocionais ou padrões de relacionamento — traço por traço, não como um rótulo vago.' },
        { q: 'Os testes de personalidade são mesmo grátis?', a: 'Sim. Todos os testes são grátis, e você recebe sua pontuação e seu detalhamento por traço na hora, sem pagar nada.' },
        { q: 'Preciso criar uma conta?', a: 'Não. Você pode começar e terminar qualquer teste como convidado: sem cadastro e sem dados de cartão. Seu resultado básico aparece imediatamente.' },
        { q: 'Quanto tempo dura um teste?', a: 'A maioria tem entre 20 e 25 perguntas e leva uns 5 a 7 minutos, num ritmo tranquilo.' },
        { q: 'O que eu vou aprender de verdade?', a: 'Onde você está em traços concretos — curiosidade, controle emocional, conscienciosidade, estilo de comunicação — e como esses padrões aparecem na sua vida diária.' },
        { q: 'Isso é um diagnóstico clínico?', a: 'Não. São ferramentas educativas de autorreflexão. Não são um diagnóstico nem substituem um profissional de saúde mental.' },
        { q: 'Como funcionam os relatórios detalhados com IA?', a: 'Se quiser mais do que a pontuação grátis, você pode desbloquear um relatório narrativo completo: ele junta seus traços, olha suas forças e pontos cegos, e chega como PDF para baixar.' },
        { q: 'Tem assinatura mensal?', a: 'Não. São créditos de pagamento único: você compra uma vez e não tem cobrança recorrente.' },
        { q: 'Os créditos expiram?', a: 'Não. Os créditos que você compra nunca expiram. Use quando quiser.' }
      ]
    },
    disclaimer: {
      prefix: 'Aviso importante:',
      text: 'O PsychologyCalculator.com oferece autoavaliações para fins educativos e de autorreflexão. Os resultados não são um diagnóstico clínico, psicológico ou psiquiátrico, e não substituem a orientação de um profissional de saúde mental qualificado.'
    },
    finalCta: {
      title: 'Pronto para ver o que suas respostas dizem?',
      subtitle: 'Escolha um teste, responda no seu ritmo e descubra como ficam seus padrões, suas forças e suas preferências quando estão bem organizados na sua frente.',
      ctaPrimary: 'Fazer Teste Grátis →',
      ctaSecondary: 'Ver Todos os Testes'
    }
  },
};

export function getLandingTranslations(locale: SupportedLocale): LandingTranslations {
  return landingTranslations[locale] || landingTranslations.en;
}

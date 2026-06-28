import { createContext, useContext, useState, type ReactNode } from 'react';

export type Lang = 'en' | 'es';

const translations = {
  en: {
    // Navbar
    nav: {
      home: 'Home',
      blog: 'Blog',
      resources: 'Resources',
      about: 'About Me',
      readBlog: 'Read the Blog',
    },
    // Footer
    footer: {
      tagline: 'Bridging the gap between the clinical science of oncology and the warm reality of human survival. You are not alone in this journey.',
      quickLinks: 'Quick Links',
      theBlog: 'The Blog',
      aboutLeo: 'About Leo',
      legal: 'Legal',
      disclaimer: 'The content on this blog is for informational and supportive purposes only and does not substitute professional medical advice, diagnosis, or treatment. Always seek the advice of your physician.',
      rights: "Leo's Journey. All rights reserved.",
    },
    // Home
    home: {
      badge: "A Physician-Turned-Patient's Journal",
      headline1: 'Fighting Cancer,',
      headline2: 'One Day at a Time.',
      subheadline: 'Bridging the gap between the clinical science of oncology and the warm reality of human survival.',
      readJournal: 'Read the Journal',
      myStory: 'My Story',
      spaceSectionTitle: 'A Space for Healing',
      spaceSectionSubtitle: 'Navigating a diagnosis is overwhelming. Here, we break down the journey into manageable, human-centered insights.',
      card1Title: 'Clinical Insight',
      card1Body: 'Understanding treatments, deciphering medical jargon, and knowing what questions to ask your care team.',
      card2Title: 'Mind & Body',
      card2Body: 'Practical strategies for managing fatigue, maintaining nutrition, and nurturing your mental well-being.',
      card3Title: 'Shared Experience',
      card3Body: 'Honest reflections on the vulnerability of being a patient, designed to help you and your caregivers feel less alone.',
    },
    // Blog
    blog: {
      badge: 'Honest stories & evidence-based guidance',
      title: 'The Journal',
      subtitle: 'Each entry is written from the unique intersection of 30+ years of clinical experience and the lived reality of being a patient.',
      all: 'All',
      readMore: 'Read More',
      noArticles: 'No articles in this category yet.',
      posts: [
        {
          title: 'When the Doctor Gets the Diagnosis',
          excerpt: 'Sitting on the other side of the desk changes everything. A reflection on the moment I became the patient.',
        },
        {
          title: 'Eating for Energy: Navigating Treatment-Related Fatigue',
          excerpt: 'Practical, gentle approaches to nourishing your body when nothing sounds appealing and fatigue runs high.',
        },
        {
          title: 'Decoding the Scan Anxiety (Scanxiety)',
          excerpt: 'Why the waiting room feels heavier now, and how I manage the days leading up to follow-up imaging.',
        },
        {
          title: 'Navigating Cancer Treatment: What to Expect',
          excerpt: 'A general guide to understanding your treatment journey — from your first oncology appointment to the questions that will help you feel prepared and in control.',
        },
        {
          title: 'How Caregivers Can Support Without Smothering',
          excerpt: 'A guide for family members on offering help that actually feels helpful, respecting the patient\'s autonomy.',
        },
        {
          title: 'Organizing the Medical Binder',
          excerpt: 'The one practical tip I give every newly diagnosed patient to regain a sense of control over their care.',
        },
      ],
    },
    // About
    about: {
      heroBadge: 'Beyond the Stethoscope',
      heroBio: "For almost 30 years, my life was defined by the fast pace and critical decisions of pediatric medicine. I was trained to diagnose, to treat, and to be the anchor in a family's hardest moments. But when the doctor becomes the patient, the entire perspective shifts. Leo's Journey is my space to bridge the gap between clinical expertise and the deeply human experience of facing cancer. Here, I combine an evidence-based medical background with the raw, daily realities of treatment, hoping to offer clarity, strength, and a reminder that you are not walking this path alone.",
      quote: 'Medicine taught me the science of healing. Cancer taught me the art of living.',
      badge1: 'Pediatric Specialist',
      badge2: 'Almost 30 Years in Clinical Medicine',
      badge3: 'Native Spanish Speaker · Fluent in English',
      timelineLabel: 'A life in chapters',
      timelineTitle: 'The Full Story',
      credentialsTitle: 'Credentials & Expertise',
      cred1Title: 'Clinical Experience',
      cred1Body: 'Over 20 years as a Pediatric Specialist, navigating high-stakes medical crises with compassion.',
      cred2Title: 'Voice in Two Languages',
      cred2Body: 'A native Spanish speaker, fluent in English — ensuring medical knowledge reaches patients and families in the language closest to their hearts.',
      cred3Title: 'Medical Writer',
      cred3Body: 'Translating science into clear, digestible, and empathetic guidance for patients and medical and nursing students. Getting ready to publish my first biographical ebook.',
    },
    // About timeline
    timeline: {
      chapters: [
        {
          title: 'Roots in Cuba',
          body: 'My story begins in Cuba, a place where resilience is woven into the fabric of daily life. Growing up, I was surrounded by a community that understood the value of resourcefulness and looking out for one another. It was here, amidst the warmth of my Spanish roots and culture, that the first seeds of my medical calling were planted. I saw early on how much of a difference care, compassion, and scientific knowledge could make. Those foundational years taught me how to adapt and endure — lessons that would shape my three decades in pediatric hospitals and offices, and my current fight as a patient.',
        },
        {
          title: 'The Making of a Physician',
          body: 'Medical training is a crucible. It demands long nights, relentless study, and a commitment to putting others\' needs above your own. During these grueling years, I learned the intricate mechanics of the human body and the science of disease. But beyond the textbooks, I learned how to listen. I realized that a diagnosis is only half the battle; the other half is communicating with frightened patients, earning their trust when they are at their most vulnerable.',
        },
        {
          title: 'Teaching and Growing',
          body: 'As my experience deepened, my role naturally evolved into that of an educator. Mentoring young medical students and residents became one of the most rewarding phases of my career. Medicine is an oral tradition as much as a scientific one. Passing down clinical instincts — the things you cannot learn in a lecture hall — reminded me daily of the profound responsibility we hold. Teaching others forced me to continuously sharpen my own skills.',
        },
        {
          title: 'A New Chapter in Spain',
          body: 'Life and medicine eventually guided me across the ocean to Spain. Adapting to a completely different healthcare system was a humbling and eye-opening experience. It taught me that while medical protocols may change across borders, the fundamental human need for compassionate care remains universal. This transatlantic move broadened my perspective, allowing me to view patient care through a more global, culturally sensitive lens.',
        },
        {
          title: 'Mastering Pediatrics',
          body: 'For decades, pediatric hospitals and offices were my second home. It is an environment of organized chaos, where split-second decisions mean the difference between life and death. Treating ill children requires a unique blend of clinical precision and immense emotional control. I became an expert in stabilizing the physical body while simultaneously calming terrified parents. I thought I understood everything there was to know about medical crises.',
        },
        {
          title: 'When the Doctor Becomes the Patient',
          body: 'Nothing prepares you for the moment the diagnosis is yours. The transition from the provider giving the news to the patient receiving it was a profound shock. Suddenly, the sterile hospital lights, the wait times, and the clinical terminology felt entirely different. My medical knowledge was a double-edged sword: I knew exactly what the statistics meant, but I also felt the same fear and uncertainty as anyone else facing cancer. The stethoscope was gone; the real fight had begun.',
        },
        {
          title: 'Philadelphia and a New Mission',
          body: 'My journey brought me to Philadelphia, a city renowned for its medical innovation, for the next phase of my treatment. Being treated here shifted my perspective once again. Surrounded by incredible people like my specialist, nurses, and all other staff members, I realized I had a unique voice. I wasn\'t just a doctor, and I wasn\'t just a patient — I was both. I saw a vital need for a resource that combined clinical accuracy with genuine, lived empathy.',
        },
        {
          title: 'Why I Built This Space',
          body: 'I created Leo\'s Journey because navigating cancer is overwhelming, even for a medical professional. If I found it terrifying, I could only imagine how it feels for those without decades of clinical training. This blog is my way of translating complex medical realities into actionable, comforting guidance. It is a bridge between the cold science of oncology and the warm reality of human survival.',
        },
      ],
      closingLabel: '09 — A final word',
      closingTitle: 'You Are Not Alone.',
      closingBody: 'Whether you are a patient, a caregiver, or simply someone trying to understand this disease, this space is for you. We will face the science, the fear, and the hope together. You do not have to walk this path in the dark.',
    },
    // Resources
    resources: {
      badge: 'Curated by a physician-patient',
      title: 'Trusted Resources',
      intro: 'Every resource here has been personally vetted. These are the organizations I turn to — as both a physician and a patient — for accurate information, practical guidance, and genuine human support.',
      clinicalLabel: 'The Science',
      clinicalTitle: 'Clinical & Educational Resources',
      clinicalSubtitle: 'Gold-standard institutions for understanding the disease and exploring treatment options.',
      supportLabel: 'The Heart',
      supportTitle: 'Practical & Emotional Support',
      supportSubtitle: 'Because cancer is a logistical and emotional marathon, not just a physical one.',
      nutritionLabel: 'The Kitchen & The Mirror',
      nutritionTitle: 'Nutrition & Daily Living',
      nutritionSubtitle: 'Because healing happens at the kitchen table and in our daily routines, just as much as it does in the clinic.',
      leosNote: "Leo's Note",
      visit: 'Visit',
    },
    // BlogPost
    post: {
      backToBlog: 'Back to The Journal',
      moreIn: 'More in',
    },
    // SEO / metadata
    seo: {
      siteName: "Leo's Journey",
      home: {
        title: "Leo's Journey — A Physician-Turned-Patient's Journal",
        description: 'Honest, evidence-based reflections from a physician navigating cancer as a patient. Comfort and clarity for patients, caregivers, and clinicians.',
      },
      blog: {
        title: "The Journal — Leo's Journey",
        description: 'Essays from the intersection of 30+ years of clinical experience and the lived reality of being a cancer patient.',
      },
      about: {
        title: "About Leo — Leo's Journey",
        description: 'A pediatric specialist of almost 30 years, now a patient. The story behind Leo\'s Journey, told in chapters.',
      },
      resources: {
        title: "Trusted Resources — Leo's Journey",
        description: 'Personally vetted clinical, emotional, and practical resources for people facing cancer, from a physician who is also a patient.',
      },
      notFound: {
        title: "Page Not Found — Leo's Journey",
        description: 'The page you were looking for could not be found.',
      },
    },
  },

  es: {
    nav: {
      home: 'Inicio',
      blog: 'Blog',
      resources: 'Recursos',
      about: 'Sobre Mí',
      readBlog: 'Leer el Blog',
    },
    footer: {
      tagline: 'Uniendo la ciencia clínica de la oncología con la cálida realidad de la supervivencia humana. No estás solo en este camino.',
      quickLinks: 'Enlaces Rápidos',
      theBlog: 'El Blog',
      aboutLeo: 'Sobre Leo',
      legal: 'Aviso Legal',
      disclaimer: 'El contenido de este blog es únicamente informativo y de apoyo, y no sustituye el consejo médico profesional, el diagnóstico ni el tratamiento. Consulta siempre a tu médico.',
      rights: 'Leo\'s Journey. Todos los derechos reservados.',
    },
    home: {
      badge: 'El diario de un médico convertido en paciente',
      headline1: 'Luchando contra el cáncer,',
      headline2: 'un día a la vez.',
      subheadline: 'Uniendo la ciencia clínica de la oncología con la cálida realidad de la supervivencia humana.',
      readJournal: 'Leer el Diario',
      myStory: 'Mi Historia',
      spaceSectionTitle: 'Un espacio para sanar',
      spaceSectionSubtitle: 'Enfrentar un diagnóstico es abrumador. Aquí desglosamos el camino en perspectivas manejables y centradas en el ser humano.',
      card1Title: 'Perspectiva Clínica',
      card1Body: 'Entender los tratamientos, descifrar la jerga médica y saber qué preguntas hacerle a tu equipo de atención.',
      card2Title: 'Mente y Cuerpo',
      card2Body: 'Estrategias prácticas para manejar la fatiga, mantener la nutrición y cuidar tu bienestar mental.',
      card3Title: 'Experiencia Compartida',
      card3Body: 'Reflexiones honestas sobre la vulnerabilidad de ser paciente, diseñadas para que tú y tus cuidadores se sientan menos solos.',
    },
    // Blog
    blog: {
      badge: 'Historias honestas y orientación basada en evidencia',
      title: 'El Diario',
      subtitle: 'Cada entrada está escrita desde la intersección única de más de 30 años de experiencia clínica y la realidad vivida de ser paciente.',
      all: 'Todos',
      readMore: 'Leer Más',
      noArticles: 'Aún no hay artículos en esta categoría.',
      posts: [
        {
          title: 'Cuando el Médico Recibe el Diagnóstico',
          excerpt: 'Estar al otro lado del escritorio lo cambia todo. Una reflexión sobre el momento en que me convertí en paciente.',
        },
        {
          title: 'Comer para tener energía: Fatiga relacionada con el tratamiento',
          excerpt: 'Enfoques prácticos y suaves para nutrir tu cuerpo cuando nada apetece y la fatiga es alta.',
        },
        {
          title: 'Descifrar la ansiedad antes de los estudios (Scanxiety)',
          excerpt: 'Por qué la sala de espera pesa más ahora, y cómo manejo los días previos a las imágenes de seguimiento.',
        },
        {
          title: 'Navegar el tratamiento del cáncer: Qué esperar',
          excerpt: 'Una guía general para entender tu camino de tratamiento — desde tu primera cita con el oncólogo hasta las preguntas que te ayudarán a sentirte preparado.',
        },
        {
          title: 'Cómo los cuidadores pueden apoyar sin agobiar',
          excerpt: 'Una guía para familiares sobre cómo ofrecer ayuda que realmente se sienta útil, respetando la autonomía del paciente.',
        },
        {
          title: 'Organizar la carpeta médica',
          excerpt: 'El único consejo práctico que doy a cada paciente recién diagnosticado para recuperar una sensación de control sobre su atención.',
        },
      ],
    },
    about: {
      heroBadge: 'Más Allá del Estetoscopio',
      heroBio: 'Durante casi 30 años, mi vida estuvo definida por el ritmo acelerado y las decisiones críticas de la medicina pediátrica. Fui entrenado para diagnosticar, tratar y ser el ancla en los momentos más difíciles de una familia. Pero cuando el médico se convierte en paciente, toda la perspectiva cambia. Leo\'s Journey es mi espacio para tender un puente entre la experiencia clínica y la profundamente humana experiencia de enfrentarse al cáncer. Aquí combino una formación médica basada en evidencia con las crudas realidades cotidianas del tratamiento, con la esperanza de ofrecer claridad, fortaleza y el recordatorio de que no estás caminando este camino solo.',
      quote: 'La medicina me enseñó la ciencia de curar. El cáncer me enseñó el arte de vivir.',
      badge1: 'Especialista en Pediatría',
      badge2: 'Casi 30 Años en Medicina Clínica',
      badge3: 'Hablante nativo de español · Fluido en inglés',
      timelineLabel: 'Una vida en capítulos',
      timelineTitle: 'La Historia Completa',
      credentialsTitle: 'Credenciales y Experiencia',
      cred1Title: 'Experiencia Clínica',
      cred1Body: 'Más de 20 años como Especialista en Pediatría, navegando crisis médicas de alto riesgo con compasión.',
      cred2Title: 'Una voz en dos idiomas',
      cred2Body: 'Hablante nativo de español, fluido en inglés — para que el conocimiento médico llegue a pacientes y familias en el idioma más cercano a su corazón.',
      cred3Title: 'Escritor Médico',
      cred3Body: 'Traduciendo la ciencia en orientación clara, accesible y empática para pacientes y estudiantes de medicina y enfermería. En proceso de publicar mi primer libro autobiográfico.',
    },
    // About timeline
    timeline: {
      chapters: [
        {
          title: 'Raíces en Cuba',
          body: 'Mi historia comienza en Cuba, un lugar donde la resiliencia está tejida en el tejido de la vida cotidiana. Crecí rodeado de una comunidad que entendía el valor de ser creativo y cuidarse unos a otros. Fue aquí, entre la calidez de mis raíces y cultura española, donde se plantaron las primeras semillas de mi vocación médica. Pude ver desde temprano cuánta diferencia pueden marcar el cuidado, la compasión y el conocimiento científico. Esos años fundamentales me enseñaron a adaptarme y resistir — lecciones que moldearían mis tres décadas en hospitales y consultorios pediátricos, y mi lucha actual como paciente.',
        },
        {
          title: 'La formación de un médico',
          body: 'La formación médica es un crisol. Exige noches largas, estudio incansable y un compromiso de anteponer las necesidades de los demás a las propias. Durante esos años agotadores, aprendí los intrincados mecanismos del cuerpo humano y la ciencia de la enfermedad. Pero más allá de los libros de texto, aprendí a escuchar. Me di cuenta de que un diagnóstico es solo la mitad de la batalla; la otra mitad es comunicarse con pacientes asustados, ganarse su confianza en sus momentos más vulnerables.',
        },
        {
          title: 'Enseñando y creciendo',
          body: 'A medida que mi experiencia se profundizó, mi papel evolucionó naturalmente hacia el de educador. Ser mentor de jóvenes estudiantes de medicina y residentes se convirtió en una de las fases más gratificantes de mi carrera. La medicina es una tradición oral tanto como científica. Transmitir los instintos clínicos — las cosas que no se pueden aprender en un aula — me recordaba a diario la profunda responsabilidad que cargamos. Enseñar a otros me obligó a perfeccionar continuamente mis propias habilidades.',
        },
        {
          title: 'Un nuevo capítulo en España',
          body: 'La vida y la medicina me guiaron eventualmente al otro lado del océano, a España. Adaptarme a un sistema de salud completamente diferente fue una experiencia humilde y reveladora. Me enseñó que, aunque los protocolos médicos cambian según las fronteras, la necesidad humana fundamental de atención compasiva es universal. Esta mudanza transatlántica amplió mi perspectiva, permitiéndome ver la atención al paciente desde una lente más global y culturalmente sensible.',
        },
        {
          title: 'Dominando la Pediatría',
          body: 'Durante décadas, los hospitales y consultorios pediátricos fueron mi segundo hogar. Es un entorno de caos organizado, donde las decisiones en fracciones de segundo marcan la diferencia entre la vida y la muerte. Tratar a niños enfermos requiere una combinación única de precisión clínica y un inmenso control emocional. Me convertí en experto en estabilizar el cuerpo físico mientras simultáneamente calmaba a padres aterrorizados. Pensé que entendía todo lo que había que saber sobre las crisis médicas.',
        },
        {
          title: 'Cuando el médico se convierte en paciente',
          body: 'Nada te prepara para el momento en que el diagnóstico es tuyo. La transición de ser el proveedor que da la noticia al paciente que la recibe fue un golpe profundo. De repente, las luces estériles del hospital, los tiempos de espera y la terminología clínica se sentían completamente diferentes. Mi conocimiento médico era un arma de doble filo: sabía exactamente lo que significaban las estadísticas, pero también sentía el mismo miedo e incertidumbre que cualquier otra persona que enfrenta el cáncer. El estetoscopio se había ido; la verdadera lucha había comenzado.',
        },
        {
          title: 'Filadelfia y una nueva misión',
          body: 'Mi camino me llevó a Filadelfia, una ciudad reconocida por su innovación médica, para la próxima fase de mi tratamiento. Ser tratado aquí cambió mi perspectiva una vez más. Rodeado de personas increíbles como mi especialista, enfermeras y todo el personal, me di cuenta de que tenía una voz única. No era solo un médico ni solo un paciente — era ambos. Vi una necesidad vital de un recurso que combinara la precisión clínica con la empatía genuina y vivida.',
        },
        {
          title: 'Por qué construí este espacio',
          body: 'Creé Leo\'s Journey porque navegar el cáncer es abrumador, incluso para un profesional médico. Si yo lo encontré aterrador, solo puedo imaginar cómo se siente para quienes no tienen décadas de formación clínica. Este blog es mi manera de traducir las complejas realidades médicas en una orientación práctica y reconfortante. Es un puente entre la fría ciencia de la oncología y la cálida realidad de la supervivencia humana.',
        },
      ],
      closingLabel: '09 — Una última palabra',
      closingTitle: 'No estás solo.',
      closingBody: 'Ya seas un paciente, un cuidador, o simplemente alguien que intenta entender esta enfermedad, este espacio es para ti. Enfrentaremos la ciencia, el miedo y la esperanza juntos. No tienes que caminar este camino en la oscuridad.',
    },
    resources: {
      badge: 'Seleccionados por un médico-paciente',
      title: 'Recursos de Confianza',
      intro: 'Cada recurso aquí ha sido verificado personalmente. Estas son las organizaciones a las que recurro — como médico y como paciente — para obtener información precisa, orientación práctica y apoyo humano genuino.',
      clinicalLabel: 'La Ciencia',
      clinicalTitle: 'Recursos Clínicos y Educativos',
      clinicalSubtitle: 'Instituciones de referencia para comprender la enfermedad y explorar las opciones de tratamiento.',
      supportLabel: 'El Corazón',
      supportTitle: 'Apoyo Práctico y Emocional',
      supportSubtitle: 'Porque el cáncer es una maratón logística y emocional, no solo física.',
      nutritionLabel: 'La Cocina y el Espejo',
      nutritionTitle: 'Nutrición y Vida Cotidiana',
      nutritionSubtitle: 'Porque la curación ocurre en la mesa de la cocina y en nuestra rutina diaria, igual que en la clínica.',
      leosNote: 'Nota de Leo',
      visit: 'Visitar',
    },
    post: {
      backToBlog: 'Volver al Diario',
      moreIn: 'Más en',
    },
    // SEO / metadata
    seo: {
      siteName: "Leo's Journey",
      home: {
        title: "Leo's Journey — El diario de un médico convertido en paciente",
        description: 'Reflexiones honestas y basadas en evidencia de un médico que enfrenta el cáncer como paciente. Claridad y consuelo para pacientes, cuidadores y profesionales.',
      },
      blog: {
        title: "El Diario — Leo's Journey",
        description: 'Ensayos desde la intersección de más de 30 años de experiencia clínica y la realidad vivida de ser paciente con cáncer.',
      },
      about: {
        title: "Sobre Leo — Leo's Journey",
        description: 'Especialista en pediatría durante casi 30 años, ahora paciente. La historia detrás de Leo\'s Journey, contada en capítulos.',
      },
      resources: {
        title: "Recursos de Confianza — Leo's Journey",
        description: 'Recursos clínicos, emocionales y prácticos verificados personalmente para quienes enfrentan el cáncer, de un médico que también es paciente.',
      },
      notFound: {
        title: "Página No Encontrada — Leo's Journey",
        description: 'No se pudo encontrar la página que buscabas.',
      },
    },
  },
} as const;

export type Translations = typeof translations.en;

interface LangContextType {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Translations;
}

const LangContext = createContext<LangContextType | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    return (localStorage.getItem('lang') as Lang) || 'en';
  });

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem('lang', l);
  };

  const t = translations[lang] as Translations;

  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used inside LangProvider');
  return ctx;
}

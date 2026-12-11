/* Textos de la web en castellano, inglés y catalán.
   La interfaz se traduce con t('clave'); las obras con loc(w). */
const LANGS = ['en', 'es', 'ca'];
const LANG_LABEL = { en: 'EN', es: 'ESP', ca: 'CAT' };
let lang = (() => {
  const saved = localStorage.getItem('noos-lang');
  if (LANGS.includes(saved)) return saved;
  const nav = (navigator.language || 'es').slice(0, 2);
  return nav === 'ca' ? 'ca' : nav === 'es' ? 'es' : nav === 'en' ? 'en' : 'es';
})();
function setLang(l) { lang = l; localStorage.setItem('noos-lang', l); }

const UI = {
  es: {
    skip: 'Saltar al contenido', home: 'Inicio', works: 'Obras', about: 'Sobre nosotros', contact: 'Contacto',
    langGroup: 'Idioma', homeTitle: 'Productora de escena, cine y XR en Barcelona', logoHome: 'NOOS, portada', mainNav: 'Navegación principal',
    heroTitle: 'Nuestra realidad|es la ficción.', tagline: '/ ARTES ESCÉNICAS EXPANDIDAS / XR / AUDIOVISUAL /', reel: 'Reel de NOOS 2026',
    soundOn: 'Activar sonido', soundOff: 'Silenciar',
    etym: 'Del griego <i>nóos</i>, mente, y <i>sphaira</i>, esfera.', def: 'La dimensión universal del pensamiento, los imaginarios y los sueños.',
    credo: 'Creamos ficción para explorar lo (im)posible,\ny tecnología para hacerlo realidad.',
    selected: 'Obras seleccionadas', allWorks: 'Todas las obras', upcoming: 'Próximas fechas',
    studio: 'Somos una productora híbrida de Barcelona. Trabajamos entre el teatro, el cine y la realidad extendida para contar historias que se viven dentro y fuera de la pantalla.',
    meetNoos: 'Conocer NOOS', dossier: 'Descargar dossier',
    all: 'Todas', filterBy: 'Filtrar por disciplina', worksCount: 'OBRAS',
    enlarge: (i, n) => 'Ampliar imagen ' + i + ' de ' + n, format: 'Formato', nextWork: 'Siguiente obra', trailer: 'Tráiler', openIn: 'Abrir en ',
    close: 'Cerrar', prev: 'Imagen anterior', next: 'Imagen siguiente', image: 'imagen',
    footDossier: 'Portfolio (PDF)', noscript: 'Activa JavaScript para explorar las obras. <a href="media/noos-intro-720.mp4">Ver la presentación de NOOS</a>.',
    metaDesc: 'NOOS, productora de artes escénicas expandidas, cine y realidad extendida fundada por Ferran Gordillo en Barcelona.'
  },
  en: {
    skip: 'Skip to content', home: 'Home', works: 'Works', about: 'About us', contact: 'Contact',
    langGroup: 'Language', homeTitle: 'Production company for stage, film and XR in Barcelona', logoHome: 'NOOS, home', mainNav: 'Main navigation',
    heroTitle: 'Our reality|is fiction.', tagline: '/ EXPANDED PERFORMING ARTS / XR / AUDIOVISUAL /', reel: 'NOOS reel 2026',
    soundOn: 'Sound on', soundOff: 'Mute',
    etym: 'From the Greek <i>nóos</i>, mind, and <i>sphaira</i>, sphere.', def: 'The universal dimension of thought, imaginaries and dreams.',
    credo: 'We create fiction to explore the (im)possible,\nand technology to make it real.',
    selected: 'Selected works', allWorks: 'All works', upcoming: 'Upcoming dates',
    studio: 'We are a hybrid production company based in Barcelona. We work across theatre, film and extended reality to tell stories that are lived both on and off the screen.',
    meetNoos: 'About NOOS', dossier: 'Download dossier',
    all: 'All', filterBy: 'Filter by discipline', worksCount: 'WORKS',
    enlarge: (i, n) => 'Enlarge image ' + i + ' of ' + n, format: 'Format', nextWork: 'Next work', trailer: 'Trailer', openIn: 'Open on ',
    close: 'Close', prev: 'Previous image', next: 'Next image', image: 'image',
    footDossier: 'Portfolio (PDF)', noscript: 'Turn on JavaScript to explore the works. <a href="media/noos-intro-720.mp4">Watch the NOOS reel</a>.',
    metaDesc: 'NOOS, a Barcelona production company for expanded performing arts, film and extended reality, founded by Ferran Gordillo.'
  },
  ca: {
    skip: 'Salta al contingut', home: 'Inici', works: 'Obres', about: 'Qui som', contact: 'Contacte',
    langGroup: 'Idioma', homeTitle: 'Productora d’escena, cinema i XR a Barcelona', logoHome: 'NOOS, portada', mainNav: 'Navegació principal',
    heroTitle: 'La nostra realitat|és la ficció.', tagline: '/ ARTS ESCÈNIQUES EXPANDIDES / XR / AUDIOVISUAL /', reel: 'Reel de NOOS 2026',
    soundOn: 'Activa el so', soundOff: 'Silencia',
    etym: 'Del grec <i>nóos</i>, ment, i <i>sphaira</i>, esfera.', def: 'La dimensió universal del pensament, els imaginaris i els somnis.',
    credo: 'Creem ficció per explorar l’(im)possible,\ni tecnologia per fer-ho realitat.',
    selected: 'Obres seleccionades', allWorks: 'Totes les obres', upcoming: 'Properes dates',
    studio: 'Som una productora híbrida de Barcelona. Treballem entre el teatre, el cinema i la realitat estesa per explicar històries que es viuen dins i fora de la pantalla.',
    meetNoos: 'Conèixer NOOS', dossier: 'Descarregar el dossier',
    all: 'Totes', filterBy: 'Filtra per disciplina', worksCount: 'OBRES',
    enlarge: (i, n) => 'Amplia la imatge ' + i + ' de ' + n, format: 'Format', nextWork: 'Obra següent', trailer: 'Tràiler', openIn: 'Obre a ',
    close: 'Tanca', prev: 'Imatge anterior', next: 'Imatge següent', image: 'imatge',
    footDossier: 'Portfolio (PDF)', noscript: 'Activa JavaScript per explorar les obres. <a href="media/noos-intro-720.mp4">Veure la presentació de NOOS</a>.',
    metaDesc: 'NOOS, productora d’arts escèniques expandides, cinema i realitat estesa fundada per Ferran Gordillo a Barcelona.'
  }
};
const t = k => UI[lang][k] ?? UI.es[k];

const AGENDA = {
  es: [
    { when: '3 y 4 de febrero de 2027', what: 'ISE Spark, Barcelona', text: 'Primera presentación pública de O, en proceso de creación, dentro de Integrated Systems Europe.', id: 'o' },
    { when: 'Diciembre de 2026', what: 'NUMIX LAB', text: 'Conferencia-performance de cierre sobre artes escénicas expandidas, con INTER:FASE en directo.', id: 'interfase' }
  ],
  en: [
    { when: '3–4 February 2027', what: 'ISE Spark, Barcelona', text: 'First public presentation of O, a work in progress, at Integrated Systems Europe.', id: 'o' },
    { when: 'December 2026', what: 'NUMIX LAB', text: 'Closing lecture-performance on expanded performing arts, with INTER:FASE performed live.', id: 'interfase' }
  ],
  ca: [
    { when: '3 i 4 de febrer de 2027', what: 'ISE Spark, Barcelona', text: 'Primera presentació pública d’O, en procés de creació, dins d’Integrated Systems Europe.', id: 'o' },
    { when: 'Desembre de 2026', what: 'NUMIX LAB', text: 'Conferència-performance de cloenda sobre arts escèniques expandides, amb INTER:FASE en directe.', id: 'interfase' }
  ]
};

/* ---------- Sobre nosotros ---------- */
const ABOUT = {
  es: {
    intro: 'NOOS es una productora híbrida de Barcelona dedicada a nuevas formas de experiencia entre las artes escénicas, el audiovisual y las tecnologías inmersivas.',
    imgAlt: 'Escena de Mary’s Room con intérpretes y pantallas',
    whatTitle: 'Qué hacemos',
    what: [
      'Desarrollamos espectáculos inmersivos, experiencias XR y VR, producciones audiovisuales y proyectos híbridos en los que el mundo físico y el digital conviven. Nuestras historias nacen de un presente atravesado por la ciencia, la transformación digital y las nuevas maneras de entender y experimentar la realidad.',
      'Para nosotros la tecnología no es un recurso complementario, sino un lenguaje dramatúrgico. Una cámara en directo puede prestar su mirada al público, un actor puede dar vida a un avatar en tiempo real y un visor puede situar al espectador dentro de una realidad inestable. Por eso el espectador está en el centro: su presencia, su percepción y su capacidad de interacción forman parte de la obra.',
      'Las artes escénicas buscan nuevos públicos y nuevos entornos. El sector tecnológico tiene herramientas muy potentes, como la captura de movimiento, la realidad mixta o los entornos virtuales, que necesitan relatos. NOOS trabaja en ese cruce: creamos obras para teatros y festivales, espacios inmersivos y museos, y ofrecemos a nuestros socios tecnológicos un laboratorio real donde sus herramientas se ponen al servicio de una historia.',
      'El nombre viene de <i>noosfera</i>, del griego <i>nóos</i> (mente) y <i>sphaira</i> (esfera): la dimensión universal del pensamiento, los imaginarios y los sueños. Creamos ficción para explorar lo (im)posible, y tecnología para hacerlo realidad.'
    ],
    linesTitle: 'Líneas de trabajo',
    lines: [
      ['Escena contemporánea', 'Dramaturgias originales sobre la identidad en el mundo digital, la creación mediática de la realidad y la relación entre cuerpo, imagen y tecnología.'],
      ['Escena interactiva', 'Live cinema, intérpretes que animan avatares y entornos virtuales que responden en tiempo real.'],
      ['Escena virtual', 'Obras de realidad virtual y mixta en las que el público comparte el espacio con los intérpretes.'],
      ['Audiovisual', 'Cortometrajes, películas y piezas de danza para la cámara que nacen de la misma investigación escénica.']
    ],
    bioAlt: 'Ferran Gordillo hablando con un micrófono',
    role: 'Director escénico y audiovisual, dramaturgo y creador XR. Fundador y director artístico de NOOS.',
    bio: [
      'Trabaja en la intersección entre las artes escénicas, el cine y la tecnología en tiempo real. Con live cinema, realidad extendida, captura de movimiento y entornos virtuales interactivos, crea experiencias híbridas en las que la tecnología forma parte de la dramaturgia para explorar la percepción, la identidad y la construcción de la realidad.',
      'Escribe, dirige y monta sus obras, y diseña sus entornos 3D y sus avatares. Antes de NOOS cofundó y dirigió la compañía Uku’Pacha (2021–2025). Su trabajo se ha presentado en Londres, Berlín, Múnich, Leipzig, Helsinki, Zaragoza y Barcelona. <i>Field Recordings from Oblivion</i> recibió el premio al Mejor Cortometraje Internacional en Choreoscope 2026, y su libro <i>Enso</i>, el primer premio del XI Premio Internacional de Literatura Experimental.'
    ],
    links: ['Dossier de Ferran Gordillo', 'Dossier de NOOS (PDF)', 'Escribir a NOOS']
  },
  en: {
    intro: 'NOOS is a hybrid production company based in Barcelona, devoted to new forms of experience across the performing arts, the moving image and immersive technologies.',
    imgAlt: 'A scene from Mary’s Room with performers and screens',
    whatTitle: 'What we do',
    what: [
      'We develop immersive performances, XR and VR experiences, audiovisual productions and hybrid projects in which the physical and the digital worlds coexist. Our stories grow out of a present shaped by science, digital transformation and new ways of understanding and experiencing reality.',
      'For us technology is not an add-on but a dramaturgical language. A live camera can lend its gaze to the audience, an actor can bring an avatar to life in real time, and a headset can place the viewer inside an unstable reality. That is why the audience is at the centre: their presence, their perception and their ability to interact are part of the work.',
      'The performing arts are looking for new audiences and new settings. The technology sector has powerful tools, such as motion capture, mixed reality and virtual environments, that need stories. NOOS works at that crossroads: we create works for theatres and festivals, immersive venues and museums, and we offer our technology partners a real laboratory where their tools serve a story.',
      'The name comes from <i>noosphere</i>, from the Greek <i>nóos</i> (mind) and <i>sphaira</i> (sphere): the universal dimension of thought, imaginaries and dreams. We create fiction to explore the (im)possible, and technology to make it real.'
    ],
    linesTitle: 'Areas of work',
    lines: [
      ['Contemporary stage', 'Original dramaturgies on identity in the digital world, the media construction of reality and the relationship between body, image and technology.'],
      ['Interactive stage', 'Live cinema, performers who animate avatars and virtual environments that respond in real time.'],
      ['Virtual stage', 'Virtual and mixed reality works in which the audience shares the space with the performers.'],
      ['Audiovisual', 'Short films, features and dance-for-camera pieces that grow out of the same stage research.']
    ],
    bioAlt: 'Ferran Gordillo speaking into a microphone',
    role: 'Stage and screen director, playwright and XR creator. Founder and artistic director of NOOS.',
    bio: [
      'He works where the performing arts, film and real-time technology meet. Using live cinema, extended reality, motion capture and interactive virtual environments, he creates hybrid experiences in which technology is part of the dramaturgy, to explore perception, identity and the construction of reality.',
      'He writes, directs and edits his works, and designs their 3D environments and avatars. Before NOOS he co-founded and ran the company Uku’Pacha (2021–2025). His work has been shown in London, Berlin, Munich, Leipzig, Helsinki, Zaragoza and Barcelona. <i>Field Recordings from Oblivion</i> won Best International Short Film at Choreoscope 2026, and his book <i>Enso</i> won first prize at the 11th International Prize for Experimental Literature.'
    ],
    links: ['Ferran Gordillo’s dossier', 'NOOS dossier (PDF)', 'Write to NOOS']
  },
  ca: {
    intro: 'NOOS és una productora híbrida de Barcelona dedicada a noves formes d’experiència entre les arts escèniques, l’audiovisual i les tecnologies immersives.',
    imgAlt: 'Escena de Mary’s Room amb intèrprets i pantalles',
    whatTitle: 'Què fem',
    what: [
      'Desenvolupem espectacles immersius, experiències XR i VR, produccions audiovisuals i projectes híbrids en què el món físic i el digital conviuen. Les nostres històries neixen d’un present travessat per la ciència, la transformació digital i les noves maneres d’entendre i experimentar la realitat.',
      'Per a nosaltres la tecnologia no és un recurs complementari, sinó un llenguatge dramatúrgic. Una càmera en directe pot prestar la seva mirada al públic, un actor pot donar vida a un avatar en temps real i un visor pot situar l’espectador dins d’una realitat inestable. Per això l’espectador és al centre: la seva presència, la seva percepció i la seva capacitat d’interacció formen part de l’obra.',
      'Les arts escèniques busquen nous públics i nous entorns. El sector tecnològic té eines molt potents, com la captura de moviment, la realitat mixta o els entorns virtuals, que necessiten relats. NOOS treballa en aquesta cruïlla: creem obres per a teatres i festivals, espais immersius i museus, i oferim als nostres socis tecnològics un laboratori real on les seves eines es posen al servei d’una història.',
      'El nom ve de <i>noosfera</i>, del grec <i>nóos</i> (ment) i <i>sphaira</i> (esfera): la dimensió universal del pensament, els imaginaris i els somnis. Creem ficció per explorar l’(im)possible, i tecnologia per fer-ho realitat.'
    ],
    linesTitle: 'Línies de treball',
    lines: [
      ['Escena contemporània', 'Dramatúrgies originals sobre la identitat en el món digital, la creació mediàtica de la realitat i la relació entre cos, imatge i tecnologia.'],
      ['Escena interactiva', 'Live cinema, intèrprets que animen avatars i entorns virtuals que responen en temps real.'],
      ['Escena virtual', 'Obres de realitat virtual i mixta en què el públic comparteix l’espai amb els intèrprets.'],
      ['Audiovisual', 'Curtmetratges, pel·lícules i peces de dansa per a la càmera que neixen de la mateixa recerca escènica.']
    ],
    bioAlt: 'Ferran Gordillo parlant amb un micròfon',
    role: 'Director escènic i audiovisual, dramaturg i creador XR. Fundador i director artístic de NOOS.',
    bio: [
      'Treballa a la intersecció entre les arts escèniques, el cinema i la tecnologia en temps real. Amb live cinema, realitat estesa, captura de moviment i entorns virtuals interactius, crea experiències híbrides en què la tecnologia forma part de la dramatúrgia per explorar la percepció, la identitat i la construcció de la realitat.',
      'Escriu, dirigeix i munta les seves obres, i dissenya els seus entorns 3D i els seus avatars. Abans de NOOS va cofundar i dirigir la companyia Uku’Pacha (2021–2025). La seva obra s’ha presentat a Londres, Berlín, Munic, Leipzig, Hèlsinki, Saragossa i Barcelona. <i>Field Recordings from Oblivion</i> va rebre el premi al Millor Curtmetratge Internacional a Choreoscope 2026, i el seu llibre <i>Enso</i>, el primer premi del XI Premi Internacional de Literatura Experimental.'
    ],
    links: ['Dossier de Ferran Gordillo', 'Dossier de NOOS (PDF)', 'Escriure a NOOS']
  }
};

/* ---------- Obras ---------- */
const GROUPS = {
  en: { 'Escena': 'Stage', 'Cine': 'Film', 'XR e instalación': 'XR and installation' },
  ca: { 'Escena': 'Escena', 'Cine': 'Cinema', 'XR e instalación': 'XR i instal·lació' }
};
const KINDS = {
  en: {
    'Teatro XR': 'XR theatre', 'Cortometraje': 'Short film', 'Teatro y live cinema': 'Theatre and live cinema', 'Cine y danza': 'Film and dance',
    'Danza y captura de movimiento': 'Dance and motion capture', 'Teatro, captura de movimiento y entornos virtuales': 'Theatre, motion capture and virtual environments',
    'Danza e inteligencia artificial': 'Dance and artificial intelligence', 'Danza en espacio público': 'Dance in public space', 'Teatro y sonido inmersivo': 'Theatre and immersive sound'
  },
  ca: {
    'Teatro XR': 'Teatre XR', 'Cortometraje': 'Curtmetratge', 'Teatro y live cinema': 'Teatre i live cinema', 'Cine y danza': 'Cinema i dansa',
    'Danza y captura de movimiento': 'Dansa i captura de moviment', 'Teatro, captura de movimiento y entornos virtuales': 'Teatre, captura de moviment i entorns virtuals',
    'Danza e inteligencia artificial': 'Dansa i intel·ligència artificial', 'Danza en espacio público': 'Dansa a l’espai públic', 'Teatro y sonido inmersivo': 'Teatre i so immersiu'
  }
};
const YEARS = {
  en: { 'previsto': 'expected', 'En postproducción': 'In post-production', 'En desarrollo': 'In development' },
  ca: { 'previsto': 'previst', 'En postproducción': 'En postproducció', 'En desarrollo': 'En desenvolupament' }
};
const LABELS = {
  en: {
    'Tráiler': 'Trailer', 'Tráiler 2025': 'Trailer 2025', 'Fragmento': 'Excerpt', 'Fragmento audiovisual': 'Audiovisual excerpt', 'Avance de IMMENSIVA': 'IMMENSIVA preview',
    'Versión de Londres': 'London version', 'Vídeo de archivo': 'Archive video', 'Obra en proceso': 'Work in progress', 'Entornos virtuales': 'Virtual environments',
    'Entrevista': 'Interview', 'Obra completa': 'Full work', 'Vídeo de presentación': 'Presentation video', 'Vídeo de la obra': 'Video of the work',
    'Reportaje de RTVE': 'RTVE report', 'Entrevista · Fet a Mida': 'Interview, Fet a Mida', 'Fotografía de Sergi Panizo': 'Photo by Sergi Panizo'
  },
  ca: {
    'Tráiler': 'Tràiler', 'Tráiler 2025': 'Tràiler 2025', 'Fragmento': 'Fragment', 'Fragmento audiovisual': 'Fragment audiovisual', 'Avance de IMMENSIVA': 'Avançament d’IMMENSIVA',
    'Versión de Londres': 'Versió de Londres', 'Vídeo de archivo': 'Vídeo d’arxiu', 'Obra en proceso': 'Obra en procés', 'Entornos virtuales': 'Entorns virtuals',
    'Entrevista': 'Entrevista', 'Obra completa': 'Obra completa', 'Vídeo de presentación': 'Vídeo de presentació', 'Vídeo de la obra': 'Vídeo de l’obra',
    'Reportaje de RTVE': 'Reportatge de RTVE', 'Entrevista · Fet a Mida': 'Entrevista, Fet a Mida', 'Fotografía de Sergi Panizo': 'Fotografia de Sergi Panizo'
  }
};
const ROLES = {
  en: {
    'Fotografía': 'Cinematography', 'Técnica audiovisual': 'Audiovisual technology', 'Vídeo': 'Video', 'Audiovisual': 'Audiovisual', 'Sonido y postproducción técnica': 'Sound and technical post-production',
    'Dramaturgia, dirección y producción': 'Dramaturgy, direction and production', 'Interpretación': 'Performers', 'Dramaturgia digital y escénica (sensography)': 'Digital and stage dramaturgy (sensography)',
    'Dirección técnica audiovisual': 'Audiovisual technical direction', 'Entornos virtuales': 'Virtual environments', 'Programación de captura de movimiento': 'Motion capture programming',
    'Diseño sonoro': 'Sound design', 'Dirección de fotografía': 'Director of photography', 'Arte 3D': '3D art', 'Vestuario': 'Costumes', 'Productora': 'Production company',
    'Con el soporte de': 'With the support of', 'Con el apoyo de': 'With the support of', 'Guion, dirección y montaje': 'Writing, direction and editing', 'Equipo de dirección': 'Directing team',
    'Equipo de fotografía': 'Camera team', 'Diseño sonoro y sonido directo': 'Sound design and production sound', 'Sonido': 'Sound', 'Arte': 'Art department', 'Maquillaje': 'Make-up',
    'Dramaturgia y dirección': 'Dramaturgy and direction', 'Asistencia de dirección y trabajo con intérpretes': 'Assistant director and work with performers',
    'Asistencia de dirección y sensography': 'Assistant director and sensography', 'Asesoramiento técnico': 'Technical advice', 'Diseño de iluminación': 'Lighting design',
    'Dirección técnica audiovisual y proyecciones': 'Audiovisual technical direction and projections', 'Producción': 'Production', 'Dirección': 'Direction', 'Dirección de arte': 'Art direction',
    'Gaffer': 'Gaffer', 'Eléctrico': 'Electrician', 'Ayudantes de arte': 'Art assistants', 'Creación': 'Created by', 'Creación de vídeo': 'Video', 'Programación': 'Programming',
    'Creación sonora y postproducción técnica': 'Sound creation and technical post-production', 'Dramaturgia, dirección y vídeo': 'Dramaturgy, direction and video',
    'Programación y operación en escena': 'Programming and stage operation', 'Arte técnico': 'Technical art', 'Equipo de rodaje': 'Film crew', 'Actrices del vídeo': 'Actresses on screen',
    'Idea y creación': 'Concept and creation', 'Danza': 'Dance', 'Creación audiovisual': 'Audiovisual creation', 'Investigación': 'Research', 'Idea creativa': 'Creative concept',
    'Iluminación del rodaje': 'Shoot lighting', 'Escenografía': 'Set design', 'Agradecimientos': 'Thanks to', 'Creación y dirección': 'Creation and direction', 'Diseño técnico': 'Technical design',
    'Dirección, creación y dramaturgia': 'Direction, creation and dramaturgy', 'Interpretación y creación': 'Performance and creation', 'Espacio sonoro': 'Soundscape', 'Diseño de luces': 'Lighting design'
  },
  ca: {
    'Fotografía': 'Fotografia', 'Técnica audiovisual': 'Tècnica audiovisual', 'Vídeo': 'Vídeo', 'Audiovisual': 'Audiovisual', 'Sonido y postproducción técnica': 'So i postproducció tècnica',
    'Dramaturgia, dirección y producción': 'Dramatúrgia, direcció i producció', 'Interpretación': 'Interpretació', 'Dramaturgia digital y escénica (sensography)': 'Dramatúrgia digital i escènica (sensography)',
    'Dirección técnica audiovisual': 'Direcció tècnica audiovisual', 'Entornos virtuales': 'Entorns virtuals', 'Programación de captura de movimiento': 'Programació de captura de moviment',
    'Diseño sonoro': 'Disseny sonor', 'Dirección de fotografía': 'Direcció de fotografia', 'Arte 3D': 'Art 3D', 'Vestuario': 'Vestuari', 'Productora': 'Productora',
    'Con el soporte de': 'Amb el suport de', 'Con el apoyo de': 'Amb el suport de', 'Guion, dirección y montaje': 'Guió, direcció i muntatge', 'Equipo de dirección': 'Equip de direcció',
    'Equipo de fotografía': 'Equip de fotografia', 'Diseño sonoro y sonido directo': 'Disseny sonor i so directe', 'Sonido': 'So', 'Arte': 'Art', 'Maquillaje': 'Maquillatge',
    'Dramaturgia y dirección': 'Dramatúrgia i direcció', 'Asistencia de dirección y trabajo con intérpretes': 'Ajudantia de direcció i treball amb intèrprets',
    'Asistencia de dirección y sensography': 'Ajudantia de direcció i sensography', 'Asesoramiento técnico': 'Assessorament tècnic', 'Diseño de iluminación': 'Disseny d’il·luminació',
    'Dirección técnica audiovisual y proyecciones': 'Direcció tècnica audiovisual i projeccions', 'Producción': 'Producció', 'Dirección': 'Direcció', 'Dirección de arte': 'Direcció d’art',
    'Gaffer': 'Gaffer', 'Eléctrico': 'Elèctric', 'Ayudantes de arte': 'Ajudants d’art', 'Creación': 'Creació', 'Creación de vídeo': 'Creació de vídeo', 'Programación': 'Programació',
    'Creación sonora y postproducción técnica': 'Creació sonora i postproducció tècnica', 'Dramaturgia, dirección y vídeo': 'Dramatúrgia, direcció i vídeo',
    'Programación y operación en escena': 'Programació i operació en escena', 'Arte técnico': 'Art tècnic', 'Equipo de rodaje': 'Equip de rodatge', 'Actrices del vídeo': 'Actrius del vídeo',
    'Idea y creación': 'Idea i creació', 'Danza': 'Dansa', 'Creación audiovisual': 'Creació audiovisual', 'Investigación': 'Recerca', 'Idea creativa': 'Idea creativa',
    'Iluminación del rodaje': 'Il·luminació del rodatge', 'Escenografía': 'Escenografia', 'Agradecimientos': 'Agraïments', 'Creación y dirección': 'Creació i direcció', 'Diseño técnico': 'Disseny tècnic',
    'Dirección, creación y dramaturgia': 'Direcció, creació i dramatúrgia', 'Interpretación y creación': 'Interpretació i creació', 'Espacio sonoro': 'Espai sonor', 'Diseño de luces': 'Disseny de llums'
  }
};
// credit values that are more than a list of names
const VALUES = {
  en: {
    'Espronceda (Institute of Arts & Culture de Barcelona) – IMMENSIVA e ISE Spark, en coproducción.': 'Espronceda (Institute of Arts & Culture, Barcelona) – IMMENSIVA and ISE Spark, as co-producers.',
    'Laboratorio de Danza y Nuevos Medios de Danza Trayectos, en colaboración con Etopia': 'Dance and New Media Lab at Danza Trayectos, in collaboration with Etopia',
    'Departament de Cultura de la Generalitat de Catalunya, Ajuntament de Barcelona, Fabra i Coats, LAVA de Valladolid, Teatre Tantarantana, Festival Escena Poblenou, SAT!, L’Estruch, El Canal de Salt, Etopia, Auditori Sant Martí, CRAC – Espai Únic y La Nave del Duende':
      'Departament de Cultura de la Generalitat de Catalunya, Ajuntament de Barcelona, Fabra i Coats, LAVA Valladolid, Teatre Tantarantana, Festival Escena Poblenou, SAT!, L’Estruch, El Canal de Salt, Etopia, Auditori Sant Martí, CRAC – Espai Únic and La Nave del Duende'
  },
  ca: {
    'Espronceda (Institute of Arts & Culture de Barcelona) – IMMENSIVA e ISE Spark, en coproducción.': 'Espronceda (Institute of Arts & Culture de Barcelona) – IMMENSIVA i ISE Spark, en coproducció.',
    'Laboratorio de Danza y Nuevos Medios de Danza Trayectos, en colaboración con Etopia': 'Laboratori de Dansa i Nous Mitjans de Danza Trayectos, en col·laboració amb Etopia'
  }
};
const WORKS = {
  en: {
    'o': {
      text: 'Two scientists who are also a couple discover a life form in a meteorite that seems to have a language of its own. She throws herself into deciphering it. He, aware that his time is limited, wants to recover the life they share outside the lab. What are they willing to stop living in order to understand life?',
      definition: 'O (A Theory of Our Entanglement) brings together live theatre, immersive cinema and extended reality. Wearing an XR headset, the audience shares the performers’ physical space and moves through three timelines.'
    },
    'lo-inaudible': { text: 'From a laboratory isolated in the mountains, Neuma has spent years listening to deep space. When she makes out a human voice among the cosmic signals, her perception begins to shift. The search leads her to Zonda, a presence with whom she seems to share something neither of them can explain.' },
    'theo-ree': { text: 'A meteorologist begins to have visions of the future while a television studio tries to explain climate chaos.' },
    'field-recordings-film': { text: 'A couple pieces their story back together among recordings and vanishing landscapes. The short won Best International Dance Short at Choreoscope 2026.' },
    'interfase': { text: 'A woman meets her virtual double. Every gesture she makes in the motion-capture suit is streamed live to an avatar. As they dance, it becomes hard to tell who is moving whom. INTER:FASE explores the fragmentation of identity in the digital age through a choreography that borrows the joints and rules of 3D animation.' },
    'marys-room': { text: 'A fiction in five acts follows the physical disintegration and virtual rebirth of its characters. Actors, camera and avatars share the stage.' },
    'black-box': { text: 'An audiovisual piece linked to the research behind Mary’s Room.' },
    'aka': { text: 'A map of the dancer’s body becomes the basis for an archive of movements. The choreography expands with the combinations a machine proposes.' },
    'field-recordings-escena': { text: 'Five television sets form a stage installation the audience can walk through. Two performers gather images and memories of places that are disappearing.' },
    'imaginary-sound': { text: 'Four women set up a listening lab on stage. They search for the voices of those who occupied it before and try to tell them apart from their own memories.' },
    'nunc-stans': { text: 'A woman watches herself in recorded images and voices until she can barely recognise herself. The live camera shares the space with the recordings.' }
  },
  ca: {
    'o': {
      text: 'Dos científics que també són parella descobreixen en un meteorit una forma de vida que sembla tenir un llenguatge propi. Ella s’endinsa en l’intent de desxifrar-lo. Ell, conscient que el seu temps és limitat, vol recuperar la vida que comparteixen fora del laboratori. Què estan disposats a deixar de viure per arribar a comprendre la vida?',
      definition: 'O (A Theory of Our Entanglement) reuneix teatre en viu, cinema immersiu i realitat estesa. Amb un visor XR, el públic comparteix l’espai físic dels intèrprets i travessa tres línies temporals.'
    },
    'lo-inaudible': { text: 'Des d’un laboratori aïllat a la muntanya, la Neuma fa anys que escolta l’espai profund. Quan entre els senyals còsmics distingeix una veu humana, la seva percepció comença a alterar-se. La recerca la porta fins a la Zonda, una presència amb qui sembla compartir alguna cosa que cap de les dues sap explicar.' },
    'theo-ree': { text: 'Un meteoròleg comença a tenir visions del futur mentre un plató de televisió intenta explicar el caos climàtic.' },
    'field-recordings-film': { text: 'Una parella recompon la seva història entre enregistraments i paisatges que desapareixen. El curtmetratge va rebre el premi al millor curt internacional de dansa a Choreoscope 2026.' },
    'interfase': { text: 'Una dona es troba amb el seu doble virtual. Cada gest que fa amb el vestit de captura de moviment es transmet en directe a un avatar. A mesura que ballen, costa distingir qui mou qui. INTER:FASE explora la fragmentació de la identitat en l’era digital a través d’una coreografia que manlleva les articulacions i les regles de l’animació 3D.' },
    'marys-room': { text: 'Una ficció en cinc actes segueix la desintegració física i el renaixement virtual dels seus personatges. Actors, càmera i avatars es reparteixen l’escena.' },
    'black-box': { text: 'Creació audiovisual vinculada a la recerca de Mary’s Room.' },
    'aka': { text: 'Una cartografia del cos de la ballarina serveix de base per a un arxiu de moviments. La coreografia s’amplia amb les combinacions que proposa una màquina.' },
    'field-recordings-escena': { text: 'Cinc televisors formen un dispositiu escènic que es pot recórrer. Dos intèrprets apleguen imatges i records de llocs que estan desapareixent.' },
    'imaginary-sound': { text: 'Quatre dones munten un laboratori d’escolta a l’escenari. Busquen les veus de qui l’havia ocupat abans i intenten distingir-les dels seus propis records.' },
    'nunc-stans': { text: 'Una dona s’observa en imatges i veus enregistrades fins que li costa reconèixer-se. La càmera en directe comparteix l’espai amb els enregistraments.' }
  }
};

// a copy of a work in the current language; Spanish is the source
function loc(w) {
  if (lang === 'es') return w;
  const tr = (map, s) => (map[lang] && map[lang][s]) || s;
  const and = lang === 'en' ? ' and ' : ' i ';
  const val = v => (VALUES[lang] && VALUES[lang][v]) || v.replace(/ y /g, and);
  const year = w.year.split(' · ').map(p => p.replace(/^(\d{4}) previsto$/, (m, y) => y + ' ' + YEARS[lang].previsto)).map(p => YEARS[lang][p] || p).join(' · ');
  const captions = {}; for (const k in w.captions) captions[k] = tr(LABELS, w.captions[k]);
  return Object.assign({}, w, WORKS[lang][w.id] || {}, {
    kind: tr(KINDS, w.kind), group: tr(GROUPS, w.group), year, captions,
    videos: w.videos.map(v => Object.assign({}, v, { label: tr(LABELS, v.label) })),
    credits: w.credits.map(([r, n]) => [tr(ROLES, r.replace(/:$/, '')), val(n)])
  });
}

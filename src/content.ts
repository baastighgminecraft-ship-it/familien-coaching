// All copy lives here in both languages. German is the default; components
// read the active language through src/i18n.tsx. Remove a section by deleting
// it from App.tsx.

export type Locale = 'de' | 'en'

export const locales: Locale[] = ['de', 'en']

export const localeNames: Record<Locale, string> = { de: 'Deutsch', en: 'English' }

const brandName = 'Familienband'

// Partner names stay the same in both languages.
export const logos = [
  'Familienzentrum Nord',
  'Kita Sonnenschein',
  'Schule am Park',
  'Beratungsstelle Brücke',
  'Hebammenpraxis Luna',
  'Elternnetzwerk',
  'Verein Miteinander',
  'Praxis am Markt',
]

const en = {
  meta: {
    title: `${brandName} — Family coaching for more ease in everyday life`,
    description:
      'Family coaching for parents, children and teenagers. Talk together again and understand each other – in person and online. First call free.',
  },
  brand: {
    name: brandName,
    tagline: 'Family coaching for more ease in everyday life',
  },
  language: {
    label: 'Language',
  },
  theme: {
    label: 'Appearance',
    light: 'Bright mode',
    dark: 'Dark mode',
    toLight: 'Switch to bright mode',
    toDark: 'Switch to dark mode',
  },
  nav: {
    links: [
      { label: 'Services', href: '#features' },
      { label: 'How it works', href: '#how' },
      { label: 'Families', href: '#customers' },
      { label: 'Pricing', href: '#pricing' },
    ],
    cta: { label: 'First call', href: '#cta' },
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
  },
  hero: {
    badge: 'Free first call',
    title: ['Talk together again', 'and truly understand'],
    highlight: 'understand',
    description:
      'Family coaching for parents, children and teenagers. Together we find out what your family needs – with clear steps that hold up in everyday life. In person and online.',
    primary: { label: 'Book a free first call', href: '#cta' },
    secondary: { label: 'See how it works', href: '#how' },
    footnote: 'First call free and without obligation. In person and online.',
  },
  logosTitle: 'Cooperating with',
  features: {
    eyebrow: 'What I can help with',
    title: 'Support for the things families really struggle with',
    description: 'Every topic is different. We look closely and find ways that fit your family.',
    items: [
      {
        key: 'collab',
        title: 'Defuse conflicts',
        description: 'Arguments turn back into conversations – calm, clear and respectful.',
        span: 2,
      },
      {
        key: 'automation',
        title: 'Boundaries that hold',
        description: 'Clear rules that everyone understands and carries along.',
        span: 1,
      },
      {
        key: 'analytics',
        title: 'Progress you can feel',
        description: 'More good conversations, fewer blow-ups – week by week.',
        span: 1,
      },
      {
        key: 'integrations',
        title: 'Ease the daily load',
        description: 'Morning routine, homework, screen time – with a plan that works.',
        span: 2,
      },
    ],
    visuals: {
      conversation: [
        { side: 'left', text: 'I don’t want to argue again.' },
        { side: 'right', text: 'Okay. What do you need to make today easier?' },
        { side: 'left', text: 'That you listen first.' },
      ],
      steps: [
        { label: 'Find the rule together', color: '#ff7a45' },
        { label: 'Agree on the consequence', color: '#ff4d6d' },
        { label: 'Remind kindly', color: '#ffb547' },
      ],
      progressLabel: 'Good conversations',
      progressDelta: '+40%',
      blocks: [
        { name: 'Morning routine', hue: 250, sat: 70 },
        { name: 'Bedtime ritual', hue: 270, sat: 60 },
        { name: 'Homework', hue: 210, sat: 80 },
        { name: 'Screen time', hue: 200, sat: 70 },
        { name: 'Family council', hue: 20, sat: 80 },
        { name: 'Time for two', hue: 330, sat: 70 },
        { name: 'Praise', hue: 45, sat: 90 },
        { name: 'Boundaries', hue: 10, sat: 75 },
        { name: 'Listening', hue: 170, sat: 60 },
        { name: 'Breaks', hue: 120, sat: 55 },
        { name: 'Reading aloud', hue: 290, sat: 60 },
        { name: 'Weekly plan', hue: 240, sat: 70 },
      ],
    },
  },
  steps: {
    eyebrow: 'How it works',
    title: 'Three steps to a calmer home',
    items: [
      {
        title: 'Free first call',
        description: 'I listen, clarify what is going on and honestly check whether I can help.',
      },
      {
        title: 'Find new ways together',
        description: 'In 4 to 6 sessions we look at where things get stuck and try new ways in everyday life.',
      },
      {
        title: 'Everyday life that holds',
        description: 'You get a plan with small steps and rituals that strengthen your family.',
      },
    ],
  },
  showcase: {
    eyebrow: 'A look inside',
    title: 'Coaching that makes a visible difference',
    tabs: [
      {
        key: 'inbox',
        title: 'Sessions',
        description: 'Your appointments and notes in one place – so nothing gets lost.',
      },
      {
        key: 'board',
        title: 'Family plan',
        description: 'What is on this week – visible for everyone at home.',
      },
      {
        key: 'report',
        title: 'Progress',
        description: 'What is changing – honest and without a flood of numbers.',
      },
    ],
    panels: {
      inbox: [
        { who: 'AW', hue: 250, title: 'First call – the Weber family: morning fights', when: 'Oct 12' },
        { who: 'TW', hue: 170, title: 'Session 2 – rules for a calm morning', when: 'Oct 19' },
        { who: 'MW', hue: 20, title: 'Session 3 – listen first, then answer', when: 'Oct 26' },
        { who: 'LW', hue: 120, title: 'Session 4 – introducing the family council', when: 'Nov 2' },
        { who: 'AW', hue: 250, title: 'Session 5 – agreeing on screen time', when: 'Nov 9' },
        { who: 'TW', hue: 170, title: 'Session 6 – keeping evening rituals in place', when: 'Nov 16' },
        { who: 'AW', hue: 250, title: 'Wrap-up – review and plan for home', when: 'Nov 23' },
      ],
      board: {
        columns: [
          { title: 'This week', cards: ['Morning routine', 'Homework', 'Bedtime ritual'] },
          { title: 'Practising', cards: ['Listen first, then answer', 'Say praise out loud'] },
          { title: 'Going well', cards: ['Breakfast together', 'Screen time 30 min'] },
          { title: 'New', cards: ['Family council on Sunday'] },
        ],
      },
      report: {
        range: 'Last 8 weeks',
        goodTalks: 'Good conversations',
        conflict: 'Arguments',
      },
    },
  },
  metrics: [
    { value: 250, suffix: '+', label: 'Families coached' },
    { value: 4.9, decimals: 1, label: 'Average rating' },
    { value: 96, suffix: '%', label: 'Would recommend' },
    { value: 12, label: 'Years of experience' },
  ],
  testimonials: {
    eyebrow: 'What families say',
    title: 'Families after the coaching',
    items: [
      {
        quote:
          'After three sessions, mornings were no longer a battle. We get up, have breakfast and nobody shouts. I did not think that was possible.',
        name: 'Sabine Krüger',
        role: 'Mother of two (7 and 10)',
        hue: 250,
      },
      {
        quote: 'I was sceptical whether this kind of thing helps. But now we really talk to each other instead of past each other.',
        name: 'Thomas Berger',
        role: 'Father of a daughter (15)',
        hue: 170,
      },
      {
        quote: 'Our daughter did not want to come at first. After the second session she asked when we were going again.',
        name: 'Nadia Özdemir',
        role: 'Mother of a daughter (13)',
        hue: 20,
      },
      {
        quote: 'The rules sound simple, but they hold. Even on stressful days we now know how to stay calm.',
        name: 'Markus Lang',
        role: 'Father of twins (8)',
        hue: 300,
      },
      {
        quote: 'As a single mother I was often at my limit. The weekly plan gave me room to breathe.',
        name: 'Petra Hoffmann',
        role: 'Single mother of a son (9)',
        hue: 120,
      },
      {
        quote: 'We started as a patchwork family and learned to argue fairly. That helped more than any book.',
        name: 'Elena Sommer',
        role: 'Patchwork family with three children',
        hue: 40,
      },
    ],
  },
  pricing: {
    eyebrow: 'Pricing',
    title: 'Clear prices, no surprises',
    description: 'The first call is free. After that you only book the sessions you need.',
    periodLabel: 'Format: online or in person',
    inPersonNote: 'Home visit',
    periods: { online: 'Online', inPerson: 'In person' },
    popular: 'Popular',
    tiers: [
      {
        name: 'First call',
        online: 0,
        inPerson: 0,
        description: 'Get to know me and describe what is going on.',
        cta: 'Request a call',
        unit: 'free and without obligation',
        features: [
          '20 minutes, by phone or online',
          'Honest check whether it is a good fit',
          'One first concrete idea for your everyday life',
          'No obligation',
        ],
      },
      {
        name: 'Single session',
        online: 89,
        inPerson: 109,
        description: 'One session for parents, one child or the whole family.',
        cta: 'Book a session',
        unit: 'per session (60 min)',
        popular: true,
        features: [
          '60 minutes, in person or by video',
          'Flexible times, also in the evening',
          'Small steps for everyday life',
          'Exercises and materials included',
          'Short follow-up question by message',
        ],
      },
      {
        name: 'Family package',
        online: 390,
        inPerson: 490,
        description: 'Five sessions for coaching that really makes a difference.',
        cta: 'Request the package',
        unit: 'for 5 sessions',
        features: [
          '5 sessions of 60 minutes',
          'Parents and children together',
          'Plan with rituals for everyday life',
          'Reachable between sessions',
          'Review and closing session',
        ],
      },
    ],
  },
  faq: {
    title: 'Questions, answered',
    items: [
      {
        q: 'Who is family coaching for?',
        a: 'For parents, children and teenagers who are stuck on one topic: arguments, boundaries, school stress, screen time or transitions such as separation, a move or a new sibling.',
      },
      {
        q: 'Does everyone in the family have to take part?',
        a: 'No. We often start with the parents. Children and teenagers join when it suits them and they want to.',
      },
      {
        q: 'How long does the coaching take?',
        a: 'Usually 4 to 6 sessions over 2 to 3 months. You decide at any time whether to continue.',
      },
      {
        q: 'What does family coaching cost?',
        a: 'The first call is free. A session (60 minutes) costs €89 online or €109 at your home. The 5-session package costs €390 online or €490 in person.',
      },
      {
        q: 'Does health insurance cover the cost?',
        a: 'Family coaching is prevention and education, not therapy. Health insurers usually do not cover it. You receive an invoice for your records.',
      },
      {
        q: 'What if we are in a crisis?',
        a: 'Family coaching does not replace therapy or emergency counselling. If I see that you need more, I will say so openly and help you find the right support.',
      },
    ],
  },
  cta: {
    title: 'Give your family a calmer week',
    description: 'Leave your email address and I will get back to you.',
    placeholder: 'you@email.com',
    emailLabel: 'Email',
    button: 'Request a first call',
    success: 'Demo complete. No request was saved.',
    note: 'Demo form. Addresses are not saved and no email is sent.',
    errors: {
      invalidEmail: 'Enter a valid email address.',
      generic: 'Something went wrong.',
    },
  },
  footer: {
    blurb: 'Family coaching for more understanding and ease in everyday life.',
    columns: [
      { title: 'Services', links: ['Family coaching', 'Parent coaching', 'Coaching for teenagers', 'Online sessions', 'Pricing'] },
      { title: 'About', links: ['About me', 'Qualification', 'Approach', 'Press', 'Contact'] },
      { title: 'Resources', links: ['Guides', 'Exercises', 'Checklists', 'Newsletter', 'FAQ'] },
      { title: 'Legal', links: ['Imprint', 'Privacy', 'Terms', 'Cookies'] },
    ],
    legal: `© ${new Date().getFullYear()} ${brandName}`,
  },
  mock: {
    nav: [
      { label: 'Overview', count: 2 },
      { label: 'Sessions' },
      { label: 'Family plan', active: true },
      { label: 'Progress' },
      { label: 'Exercises' },
    ],
    favoritesLabel: 'Favorites',
    favorites: [
      { label: 'Morning routine', hue: 250 },
      { label: 'Bedtime ritual', hue: 170 },
      { label: 'Family council', hue: 20 },
      { label: 'Time for two', hue: 300 },
    ],
    online: '4 in the family',
    week: 'This week',
    dateRange: 'Oct 20 to 24',
    views: ['Plan', 'List', 'Calendar'],
    kpis: [
      { label: 'Good talks', value: '12', delta: '+3', tone: 'text-accent-2' },
      { label: 'Friction points', value: '3', delta: '-1', tone: 'text-accent-3' },
      { label: 'Done together', value: '27', delta: '+8', tone: 'text-accent' },
    ],
    throughput: 'Good conversations',
    throughputRange: 'Last 30 days',
    stats: [
      { label: 'Calm evenings', value: '18' },
      { label: 'Time together', value: '2.4 hrs' },
      { label: 'Conflict-free', value: '6 days' },
    ],
    needsYou: 'Next steps',
    rows: [
      { title: 'Morning routine: up without a fight', owner: 'MW', hue: 20, status: 'Going well', tone: 'teal' },
      { title: 'Homework: fixed place, fixed time', owner: 'LW', hue: 120, status: 'Practising', tone: 'violet' },
      { title: 'Screen time: 30 minutes a day', owner: 'TW', hue: 170, status: 'New', tone: 'accent' },
      { title: 'Family council on Sunday', owner: 'AW', hue: 250, status: 'Planned', tone: 'muted' },
      { title: 'Bedtime ritual: read and talk', owner: 'MW', hue: 20, status: 'Going well', tone: 'teal' },
      { title: 'Praise: say one specific thing every day', owner: 'AW', hue: 250, status: 'Practising', tone: 'violet' },
      { title: 'Time for two: Saturday morning', owner: 'TW', hue: 170, status: 'Planned', tone: 'muted' },
    ],
  },
}

export type Content = typeof en

const de: Content = {
  meta: {
    title: `${brandName} — Familiencoaching für mehr Leichtigkeit im Alltag`,
    description:
      'Familiencoaching für Eltern, Kinder und Jugendliche. Wieder miteinander reden und sich verstehen – vor Ort und online. Erstgespräch kostenlos.',
  },
  brand: {
    name: brandName,
    tagline: 'Familiencoaching für mehr Leichtigkeit im Alltag',
  },
  language: {
    label: 'Sprache',
  },
  theme: {
    label: 'Darstellung',
    light: 'Helle Ansicht',
    dark: 'Dunkle Ansicht',
    toLight: 'Zur hellen Ansicht wechseln',
    toDark: 'Zur dunklen Ansicht wechseln',
  },
  nav: {
    links: [
      { label: 'Angebot', href: '#features' },
      { label: 'So funktioniert’s', href: '#how' },
      { label: 'Familien', href: '#customers' },
      { label: 'Preise', href: '#pricing' },
    ],
    cta: { label: 'Erstgespräch', href: '#cta' },
    menuOpen: 'Menü öffnen',
    menuClose: 'Menü schließen',
  },
  hero: {
    badge: 'Kostenloses Erstgespräch',
    title: ['Wieder miteinander reden', 'und sich verstehen'],
    highlight: 'verstehen',
    description:
      'Familiencoaching für Eltern, Kinder und Jugendliche. Gemeinsam finden wir heraus, was Ihre Familie braucht – mit klaren Schritten, die im Alltag halten. Vor Ort und online.',
    primary: { label: 'Kostenloses Erstgespräch', href: '#cta' },
    secondary: { label: 'So funktioniert’s', href: '#how' },
    footnote: 'Erstgespräch kostenlos und unverbindlich. Vor Ort und online.',
  },
  logosTitle: 'Zusammenarbeit mit',
  features: {
    eyebrow: 'Wobei ich Sie begleite',
    title: 'Unterstützung für die Themen, die Familien wirklich beschäftigen',
    description: 'Jedes Thema ist anders. Wir schauen genau hin und suchen Wege, die zu Ihrer Familie passen.',
    items: [
      {
        key: 'collab',
        title: 'Konflikte entschärfen',
        description: 'Aus Streit wird wieder ein Gespräch – ruhig, klar und respektvoll.',
        span: 2,
      },
      {
        key: 'automation',
        title: 'Grenzen, die halten',
        description: 'Klare Regeln, die alle verstehen und mittragen.',
        span: 1,
      },
      {
        key: 'analytics',
        title: 'Fortschritt, den Sie spüren',
        description: 'Mehr gute Gespräche, weniger Eskalation – Woche für Woche.',
        span: 1,
      },
      {
        key: 'integrations',
        title: 'Alltag entlasten',
        description: 'Morgenroutine, Hausaufgaben, Medienzeit – mit einem Plan, der funktioniert.',
        span: 2,
      },
    ],
    visuals: {
      conversation: [
        { side: 'left', text: 'Ich will nicht schon wieder diskutieren.' },
        { side: 'right', text: 'Okay. Was brauchst du, damit es heute leichter wird?' },
        { side: 'left', text: 'Dass ihr erst zuhört.' },
      ],
      steps: [
        { label: 'Regel gemeinsam finden', color: '#ff7a45' },
        { label: 'Konsequenz festlegen', color: '#ff4d6d' },
        { label: 'Freundlich erinnern', color: '#ffb547' },
      ],
      progressLabel: 'Gute Gespräche',
      progressDelta: '+40%',
      blocks: [
        { name: 'Morgenroutine', hue: 250, sat: 70 },
        { name: 'Abendritual', hue: 270, sat: 60 },
        { name: 'Hausaufgaben', hue: 210, sat: 80 },
        { name: 'Bildschirmzeit', hue: 200, sat: 70 },
        { name: 'Familienrat', hue: 20, sat: 80 },
        { name: 'Zeit zu zweit', hue: 330, sat: 70 },
        { name: 'Lob', hue: 45, sat: 90 },
        { name: 'Grenzen', hue: 10, sat: 75 },
        { name: 'Zuhören', hue: 170, sat: 60 },
        { name: 'Pausen', hue: 120, sat: 55 },
        { name: 'Vorlesen', hue: 290, sat: 60 },
        { name: 'Wochenplan', hue: 240, sat: 70 },
      ],
    },
  },
  steps: {
    eyebrow: 'So funktioniert’s',
    title: 'In drei Schritten zu mehr Ruhe',
    items: [
      {
        title: 'Kostenloses Erstgespräch',
        description: 'Ich höre zu, kläre Ihr Anliegen und schaue ehrlich, ob ich Ihnen helfen kann.',
      },
      {
        title: 'Gemeinsam neue Wege finden',
        description: 'In 4 bis 6 Sitzungen schauen wir hin, wo es hakt, und probieren neue Wege im Alltag aus.',
      },
      {
        title: 'Alltag, der trägt',
        description: 'Sie bekommen einen Plan mit kleinen Schritten und Ritualen, die Ihre Familie stärken.',
      },
    ],
  },
  showcase: {
    eyebrow: 'Einblicke',
    title: 'So sieht Begleitung aus, die wirkt',
    tabs: [
      {
        key: 'inbox',
        title: 'Sitzungen',
        description: 'Ihre Termine und Notizen an einem Ort – damit nichts verloren geht.',
      },
      {
        key: 'board',
        title: 'Familienplan',
        description: 'Was diese Woche ansteht – sichtbar für alle zu Hause.',
      },
      {
        key: 'report',
        title: 'Fortschritt',
        description: 'Was sich verändert – ehrlich und ohne Zahlenflut.',
      },
    ],
    panels: {
      inbox: [
        { who: 'AW', hue: 250, title: 'Erstgespräch – Familie Weber: Streit am Morgen', when: '12. Okt.' },
        { who: 'TW', hue: 170, title: 'Sitzung 2 – Regeln für einen ruhigen Morgen', when: '19. Okt.' },
        { who: 'MW', hue: 20, title: 'Sitzung 3 – Erst zuhören, dann antworten', when: '26. Okt.' },
        { who: 'LW', hue: 120, title: 'Sitzung 4 – Familienrat einführen', when: '2. Nov.' },
        { who: 'AW', hue: 250, title: 'Sitzung 5 – Bildschirmzeit aushandeln', when: '9. Nov.' },
        { who: 'TW', hue: 170, title: 'Sitzung 6 – Rituale für den Abend sichern', when: '16. Nov.' },
        { who: 'AW', hue: 250, title: 'Abschluss – Rückschau und Plan für zu Hause', when: '23. Nov.' },
      ],
      board: {
        columns: [
          { title: 'Diese Woche', cards: ['Morgenroutine', 'Hausaufgaben', 'Abendritual'] },
          { title: 'Wird geübt', cards: ['Erst zuhören, dann antworten', 'Lob aussprechen'] },
          { title: 'Klappt gut', cards: ['Frühstück zusammen', 'Bildschirmzeit 30 Min.'] },
          { title: 'Neu', cards: ['Familienrat am Sonntag'] },
        ],
      },
      report: {
        range: 'Letzte 8 Wochen',
        goodTalks: 'Gute Gespräche',
        conflict: 'Streit',
      },
    },
  },
  metrics: [
    { value: 250, suffix: '+', label: 'Begleitete Familien' },
    { value: 4.9, decimals: 1, label: 'Durchschnittliche Bewertung' },
    { value: 96, suffix: '%', label: 'Würden mich weiterempfehlen' },
    { value: 12, label: 'Jahre Erfahrung' },
  ],
  testimonials: {
    eyebrow: 'Stimmen aus der Praxis',
    title: 'Was Familien nach der Begleitung sagen',
    items: [
      {
        quote:
          'Nach drei Sitzungen war der Morgen kein Kampf mehr. Wir stehen auf, frühstücken und keiner schreit. Das hätte ich nicht für möglich gehalten.',
        name: 'Sabine Krüger',
        role: 'Mutter von zwei Kindern (7 und 10)',
        hue: 250,
      },
      {
        quote: 'Ich war skeptisch, ob so etwas hilft. Aber wir reden inzwischen wirklich miteinander statt aneinander vorbei.',
        name: 'Thomas Berger',
        role: 'Vater einer Tochter (15)',
        hue: 170,
      },
      {
        quote: 'Unsere Tochter wollte erst nicht mitkommen. Nach der zweiten Sitzung hat sie gefragt, wann wir wieder hinfahren.',
        name: 'Nadia Özdemir',
        role: 'Mutter einer Tochter (13)',
        hue: 20,
      },
      {
        quote: 'Die Regeln klingen einfach, aber sie halten. Auch an stressigen Tagen wissen wir jetzt, wie wir ruhig bleiben.',
        name: 'Markus Lang',
        role: 'Vater von Zwillingen (8)',
        hue: 300,
      },
      {
        quote: 'Als Alleinerziehende war ich oft am Limit. Der Plan für die Woche hat mir den Rücken freigehalten.',
        name: 'Petra Hoffmann',
        role: 'Alleinerziehende Mutter eines Sohnes (9)',
        hue: 120,
      },
      {
        quote: 'Wir sind als Patchworkfamilie gestartet und haben gelernt, fair zu streiten. Das hat mehr gebracht als jedes Buch.',
        name: 'Elena Sommer',
        role: 'Patchworkfamilie mit drei Kindern',
        hue: 40,
      },
    ],
  },
  pricing: {
    eyebrow: 'Preise',
    title: 'Klare Preise, keine Überraschungen',
    description: 'Das Erstgespräch ist kostenlos. Danach buchen Sie nur die Sitzungen, die Sie brauchen.',
    periodLabel: 'Format: online oder vor Ort',
    inPersonNote: 'Hausbesuch',
    periods: { online: 'Online', inPerson: 'Vor Ort' },
    popular: 'Beliebt',
    tiers: [
      {
        name: 'Erstgespräch',
        online: 0,
        inPerson: 0,
        description: 'Lernen Sie mich kennen und schildern Sie Ihr Anliegen.',
        cta: 'Termin anfragen',
        unit: 'kostenlos & unverbindlich',
        features: [
          '20 Minuten, telefonisch oder online',
          'Ehrliche Einschätzung, ob es passt',
          'Erste konkrete Idee für Ihren Alltag',
          'Keine Verpflichtung',
        ],
      },
      {
        name: 'Einzelbegleitung',
        online: 89,
        inPerson: 109,
        description: 'Eine Sitzung für Eltern, ein Kind oder die ganze Familie.',
        cta: 'Sitzung buchen',
        unit: 'pro Sitzung (60 Min.)',
        popular: true,
        features: [
          '60 Minuten, vor Ort oder per Video',
          'Termine flexibel, auch abends',
          'Kleine Schritte für den Alltag',
          'Übungen und Materialien inklusive',
          'Kurze Rückfrage per Nachricht möglich',
        ],
      },
      {
        name: 'Familienpaket',
        online: 390,
        inPerson: 490,
        description: 'Fünf Sitzungen für eine Begleitung, die wirklich etwas verändert.',
        cta: 'Paket anfragen',
        unit: 'für 5 Sitzungen',
        features: [
          '5 Sitzungen à 60 Minuten',
          'Eltern und Kinder gemeinsam',
          'Plan mit Ritualen für den Alltag',
          'Zwischen den Sitzungen erreichbar',
          'Rückschau und Abschlussgespräch',
        ],
      },
    ],
  },
  faq: {
    title: 'Fragen, beantwortet',
    items: [
      {
        q: 'Für wen ist Familiencoaching geeignet?',
        a: 'Für Eltern, Kinder und Jugendliche, die gerade an einem Thema festhängen: Streit, Grenzen, Schulstress, Medienzeit oder Übergänge wie Trennung, Umzug oder ein neues Geschwisterkind.',
      },
      {
        q: 'Müssen alle in der Familie mitmachen?',
        a: 'Nein. Oft starten wir mit den Eltern. Kinder und Jugendliche kommen dazu, wenn es für sie passt und sie es wollen.',
      },
      {
        q: 'Wie lange dauert eine Begleitung?',
        a: 'Meist 4 bis 6 Sitzungen über 2 bis 3 Monate. Sie entscheiden jederzeit, ob es weitergeht.',
      },
      {
        q: 'Was kostet Familiencoaching?',
        a: 'Das Erstgespräch ist kostenlos. Eine Sitzung (60 Minuten) kostet 89 € online oder 109 € bei Ihnen zu Hause. Das 5er-Paket kostet 390 € online oder 490 € vor Ort.',
      },
      {
        q: 'Übernimmt die Krankenkasse die Kosten?',
        a: 'Familiencoaching ist Prävention und Bildung, keine Therapie. Krankenkassen übernehmen die Kosten meist nicht. Sie erhalten auf Wunsch eine Rechnung.',
      },
      {
        q: 'Was ist, wenn wir in eine Krise geraten?',
        a: 'Familiencoaching ersetzt keine Therapie und keine Beratungsstelle in akuten Notlagen. Wenn ich merke, dass Sie mehr brauchen, sage ich es offen und helfe bei der Vermittlung.',
      },
    ],
  },
  cta: {
    title: 'Geben Sie Ihrer Familie eine ruhigere Woche',
    description: 'Hinterlassen Sie Ihre E-Mail-Adresse – ich melde mich bei Ihnen.',
    placeholder: 'ihre@email.de',
    emailLabel: 'E-Mail',
    button: 'Erstgespräch anfragen',
    success: 'Demo abgeschlossen. Es wurde keine Anfrage gespeichert.',
    note: 'Demo-Formular. Adressen werden nicht gespeichert und es wird keine E-Mail gesendet.',
    errors: {
      invalidEmail: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.',
      generic: 'Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut.',
    },
  },
  footer: {
    blurb: 'Familiencoaching für mehr Verständnis und Leichtigkeit im Alltag.',
    columns: [
      { title: 'Angebot', links: ['Familiencoaching', 'Elterncoaching', 'Coaching für Jugendliche', 'Online-Begleitung', 'Preise'] },
      { title: 'Über mich', links: ['Über mich', 'Qualifikation', 'Arbeitsweise', 'Presse', 'Kontakt'] },
      { title: 'Ressourcen', links: ['Ratgeber', 'Übungen', 'Checklisten', 'Newsletter', 'Häufige Fragen'] },
      { title: 'Rechtliches', links: ['Impressum', 'Datenschutz', 'AGB', 'Cookies'] },
    ],
    legal: `© ${new Date().getFullYear()} ${brandName}`,
  },
  mock: {
    nav: [
      { label: 'Übersicht', count: 2 },
      { label: 'Sitzungen' },
      { label: 'Familienplan', active: true },
      { label: 'Fortschritt' },
      { label: 'Übungen' },
    ],
    favoritesLabel: 'Favoriten',
    favorites: [
      { label: 'Morgenroutine', hue: 250 },
      { label: 'Abendritual', hue: 170 },
      { label: 'Familienrat', hue: 20 },
      { label: 'Zeit zu zweit', hue: 300 },
    ],
    online: '4 in der Familie',
    week: 'Diese Woche',
    dateRange: '20. bis 24. Okt.',
    views: ['Plan', 'Liste', 'Kalender'],
    kpis: [
      { label: 'Gute Gespräche', value: '12', delta: '+3', tone: 'text-accent-2' },
      { label: 'Streitpunkte', value: '3', delta: '-1', tone: 'text-accent-3' },
      { label: 'Gemeinsam geschafft', value: '27', delta: '+8', tone: 'text-accent' },
    ],
    throughput: 'Gute Gespräche',
    throughputRange: 'Letzte 30 Tage',
    stats: [
      { label: 'Ruhige Abende', value: '18' },
      { label: 'Zeit zu zweit', value: '2,4 Std.' },
      { label: 'Streitfrei', value: '6 Tage' },
    ],
    needsYou: 'Nächste Schritte',
    rows: [
      { title: 'Morgenroutine: aufstehen ohne Streit', owner: 'MW', hue: 20, status: 'Klappt gut', tone: 'teal' },
      { title: 'Hausaufgaben: fester Platz, feste Zeit', owner: 'LW', hue: 120, status: 'Wird geübt', tone: 'violet' },
      { title: 'Bildschirmzeit: 30 Minuten am Tag', owner: 'TW', hue: 170, status: 'Neu', tone: 'accent' },
      { title: 'Familienrat am Sonntag', owner: 'AW', hue: 250, status: 'Geplant', tone: 'muted' },
      { title: 'Abendritual: vorlesen und reden', owner: 'MW', hue: 20, status: 'Klappt gut', tone: 'teal' },
      { title: 'Lob: jeden Tag etwas Konkretes sagen', owner: 'AW', hue: 250, status: 'Wird geübt', tone: 'violet' },
      { title: 'Zeit zu zweit: Samstagvormittag', owner: 'TW', hue: 170, status: 'Geplant', tone: 'muted' },
    ],
  },
}

export const content: Record<Locale, Content> = { de, en }

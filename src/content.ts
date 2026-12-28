// All copy lives here in both languages. German is the default; components
// read the active language through src/i18n.tsx. Remove a section by deleting
// it from App.tsx.

export type Locale = 'de' | 'en'

export const locales: Locale[] = ['de', 'en']

export const localeNames: Record<Locale, string> = { de: 'Deutsch', en: 'English' }

const brandName = 'Your Company'

// Customer names stay the same in both languages.
export const logos = ['Northwind', 'Vertex', 'Lumen', 'Halcyon', 'Fathom', 'Orbital', 'Meridian', 'Quill']

const en = {
  meta: {
    title: `${brandName} — The calm workspace for teams that ship`,
    description: 'The operating system for modern teams. Plan, build and ship from one calm workspace.',
  },
  brand: {
    name: brandName,
    tagline: 'The calm workspace for teams that ship',
  },
  language: {
    label: 'Language',
  },
  nav: {
    links: [
      { label: 'Product', href: '#features' },
      { label: 'How it works', href: '#how' },
      { label: 'Customers', href: '#customers' },
      { label: 'Pricing', href: '#pricing' },
    ],
    cta: { label: 'Get started', href: '#cta' },
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
  },
  hero: {
    badge: 'Now in public beta',
    title: ['Plan, build and ship', 'from one calm place'],
    highlight: 'calm',
    description:
      'Bring roadmaps, work and conversations together. Fewer tabs, fewer meetings, and a team that always knows what matters this week.',
    primary: { label: 'Start for free', href: '#cta' },
    secondary: { label: 'See how it works', href: '#how' },
    footnote: 'Free for up to 10 people. No card required.',
  },
  logosTitle: 'Trusted by product teams at',
  features: {
    eyebrow: 'Everything in one place',
    title: 'Built for the way modern teams work',
    description: 'Each part is simple on its own. Together they replace a stack of tools.',
    items: [
      {
        key: 'collab',
        title: 'Work together in real time',
        description: 'Presence, cursors and comments on every document and board.',
        span: 2,
      },
      {
        key: 'automation',
        title: 'Automate the busywork',
        description: 'Route, assign and notify with rules you write in plain language.',
        span: 1,
      },
      {
        key: 'analytics',
        title: 'See progress at a glance',
        description: 'Live dashboards that update as the work moves.',
        span: 1,
      },
      {
        key: 'integrations',
        title: 'Connects to your stack',
        description: 'GitHub, Slack, Figma, Linear and 60 more, ready in a click.',
        span: 2,
      },
    ],
    visuals: {
      collabComment: 'Can we move the launch to Thursday? Marketing needs one more day.',
      automation: [
        { label: 'When an issue is closed', color: '#ff7a45' },
        { label: 'Post to #shipped', color: '#ff4d6d' },
        { label: 'Add to the changelog', color: '#ffb547' },
      ],
      cycleTime: 'Cycle time',
    },
  },
  steps: {
    eyebrow: 'How it works',
    title: 'Up and running before lunch',
    items: [
      {
        title: 'Import what you have',
        description: 'Bring projects from Jira, Notion or a spreadsheet. We keep the history.',
      },
      {
        title: 'Shape the week',
        description: 'Turn goals into a short, visible plan everyone can see and own.',
      },
      {
        title: 'Ship and learn',
        description: 'Updates write themselves from the work. Review, adjust, repeat.',
      },
    ],
  },
  showcase: {
    eyebrow: 'One workspace, many views',
    title: 'The same work, seen your way',
    tabs: [
      {
        key: 'inbox',
        title: 'Inbox',
        description: 'A single stream of what needs you, ordered by what matters.',
      },
      {
        key: 'board',
        title: 'Board',
        description: 'Drag work across stages. Limits and owners stay visible.',
      },
      {
        key: 'report',
        title: 'Reports',
        description: 'Velocity, cycle time and risk without building a spreadsheet.',
      },
    ],
    panels: {
      inbox: [
        { who: 'MC', hue: 250, title: 'Maya requested your review on Onboarding v3', when: '2m' },
        { who: 'DO', hue: 170, title: 'Billing webhooks moved to In review', when: '14m' },
        { who: 'SM', hue: 20, title: 'Sofia mentioned you in Launch checklist', when: '1h' },
        { who: 'JW', hue: 300, title: 'Weekly goals are ready for sign-off', when: '3h' },
        { who: 'PN', hue: 120, title: 'Mobile push shipped to production', when: '5h' },
        { who: 'LF', hue: 40, title: 'Lucas shared the Q4 roadmap draft with you', when: '1d' },
        { who: 'MC', hue: 250, title: 'Onboarding v3 is ready for your approval', when: '2d' },
      ],
      board: {
        columns: [
          { title: 'Planned', cards: ['Pricing page refresh', 'Design tokens audit'] },
          { title: 'In progress', cards: ['Onboarding v3', 'Search relevance', 'Invite flow'] },
          { title: 'Review', cards: ['Billing webhooks'] },
          { title: 'Done', cards: ['Mobile push', 'SSO for Business'] },
        ],
      },
      report: {
        range: 'Last 7 weeks',
        velocity: 'Velocity',
        cycleTime: 'Cycle time',
      },
    },
  },
  metrics: [
    { value: 12000, suffix: '+', label: 'Teams on the platform' },
    { value: 4.9, decimals: 1, label: 'Average rating' },
    { value: 38, suffix: '%', label: 'Fewer status meetings' },
    { value: 99.99, decimals: 2, suffix: '%', label: 'Uptime last 12 months' },
  ],
  testimonials: {
    eyebrow: 'Customers',
    title: 'Teams that switched rarely go back',
    items: [
      {
        quote:
          'We replaced four tools in a week. The surprising part was how quiet it felt afterwards. People actually know what to work on.',
        name: 'Maya Chen',
        role: 'Head of Operations, Northwind',
        hue: 250,
      },
      {
        quote: 'The automations alone saved our team a full day every week. Set them up once and forget they exist.',
        name: 'Daniel Okafor',
        role: 'Engineering Manager, Vertex',
        hue: 170,
      },
      {
        quote: 'I open it, I see the week, I close it. That is the whole review. It is the first planning tool I do not resent.',
        name: 'Sofia Marin',
        role: 'Product Lead, Lumen',
        hue: 20,
      },
      {
        quote: 'Reports used to take me half a Friday. Now leadership reads a live page and asks better questions.',
        name: 'Jonas Weber',
        role: 'Director of Delivery, Halcyon',
        hue: 300,
      },
      {
        quote: 'Onboarding new hires went from two weeks of context to two days. Everything they need is already in the workspace.',
        name: 'Priya Natarajan',
        role: 'VP Engineering, Fathom',
        hue: 120,
      },
      {
        quote: 'Fast, focused and thoughtfully designed. It gets out of the way, which is the highest compliment I can give software.',
        name: 'Lucas Ferreira',
        role: 'Founder, Orbital',
        hue: 40,
      },
    ],
  },
  pricing: {
    eyebrow: 'Pricing',
    title: 'Simple pricing that grows with you',
    description: 'Start free. Upgrade when the team does.',
    yearlyNote: 'Two months free',
    periods: { monthly: 'Monthly', yearly: 'Yearly' },
    popular: 'Popular',
    forever: 'forever',
    perMonth: 'per person, per month',
    tiers: [
      {
        name: 'Starter',
        monthly: 0,
        yearly: 0,
        description: 'For small teams getting organised.',
        cta: 'Start for free',
        features: ['Up to 10 people', 'Unlimited projects', 'Boards and docs', 'Community support'],
      },
      {
        name: 'Team',
        monthly: 12,
        yearly: 10,
        description: 'For teams that need automation and reporting.',
        cta: 'Start a 14 day trial',
        popular: true,
        features: [
          'Everything in Starter',
          'Automations and rules',
          'Live reports and goals',
          'Guests and client access',
          'Priority support',
        ],
      },
      {
        name: 'Business',
        monthly: 24,
        yearly: 20,
        description: 'For organisations with security needs.',
        cta: 'Talk to sales',
        features: ['Everything in Team', 'SSO and SCIM', 'Audit log and data residency', 'Custom roles', 'Dedicated success manager'],
      },
    ],
  },
  faq: {
    title: 'Questions, answered',
    items: [
      {
        q: 'Can I import from the tools we already use?',
        a: 'Yes. One-click importers cover Jira, Asana, Trello, Notion and Linear, and CSV import covers everything else. Comments, attachments and history come along.',
      },
      {
        q: 'Is there a free plan?',
        a: 'The Starter plan is free for up to 10 people with unlimited projects. It is not a trial and it does not expire.',
      },
      {
        q: 'How does billing work for guests?',
        a: 'Guests and clients are free on Team and Business plans. You only pay for members who can edit.',
      },
      {
        q: 'Where is my data stored?',
        a: 'In the region you choose at signup, encrypted at rest and in transit. Business plans can pin data to the EU or US.',
      },
      {
        q: 'Can I cancel at any time?',
        a: 'Yes. Downgrade or cancel from your billing settings and your workspace stays readable forever.',
      },
      {
        q: 'Do you offer discounts for startups or nonprofits?',
        a: 'We do. Eligible startups get the Team plan free for a year, and nonprofits get 50% off every plan.',
      },
    ],
  },
  cta: {
    title: 'Give your team a calmer week',
    description: 'Join thousands of teams planning and shipping from one place.',
    placeholder: 'you@company.com',
    emailLabel: 'Email',
    button: 'Get early access',
    success: 'Demo complete. No subscription was saved.',
    note: 'Demo form. Addresses are not saved and no email is sent.',
    errors: {
      invalidEmail: 'Enter a valid email address.',
      generic: 'Something went wrong.',
    },
  },
  footer: {
    blurb: 'A calm workspace for teams that ship.',
    columns: [
      { title: 'Product', links: ['Features', 'Integrations', 'Changelog', 'Pricing', 'Security'] },
      { title: 'Company', links: ['About', 'Careers', 'Blog', 'Press', 'Contact'] },
      { title: 'Resources', links: ['Docs', 'Guides', 'Templates', 'Community', 'Status'] },
      { title: 'Legal', links: ['Privacy', 'Terms', 'Cookies', 'Licenses'] },
    ],
    legal: `© ${new Date().getFullYear()} Your Company, Inc.`,
  },
  mock: {
    nav: [
      { label: 'Inbox', count: 4 },
      { label: 'Projects' },
      { label: 'Board', active: true },
      { label: 'Reports' },
      { label: 'Goals' },
    ],
    favoritesLabel: 'Favorites',
    favorites: [
      { label: 'Onboarding v3', hue: 250 },
      { label: 'Billing', hue: 170 },
      { label: 'Mobile app', hue: 20 },
      { label: 'Q4 roadmap', hue: 300 },
    ],
    online: '+9 online',
    week: 'This week',
    dateRange: 'Oct 20 to 24',
    views: ['Board', 'List', 'Timeline'],
    kpis: [
      { label: 'On track', value: '12', delta: '+3', tone: 'text-accent-2' },
      { label: 'At risk', value: '3', delta: '-1', tone: 'text-accent-3' },
      { label: 'Shipped', value: '27', delta: '+8', tone: 'text-accent' },
    ],
    throughput: 'Throughput',
    throughputRange: 'Last 30 days',
    stats: [
      { label: 'Issues closed', value: '142' },
      { label: 'Median cycle', value: '2.4 days' },
      { label: 'Carry-over', value: '6%' },
    ],
    needsYou: 'Needs you',
    rows: [
      { title: 'Redesign onboarding flow', owner: 'MC', hue: 250, status: 'In progress', tone: 'accent' },
      { title: 'Billing webhooks v2', owner: 'DO', hue: 170, status: 'In review', tone: 'violet' },
      { title: 'Mobile push notifications', owner: 'SM', hue: 20, status: 'Shipped', tone: 'teal' },
      { title: 'Quarterly roadmap draft', owner: 'JW', hue: 300, status: 'Planned', tone: 'muted' },
      { title: 'Search relevance tuning', owner: 'PN', hue: 120, status: 'In progress', tone: 'accent' },
      { title: 'Invite flow experiments', owner: 'LF', hue: 40, status: 'In review', tone: 'violet' },
      { title: 'SSO for Business plan', owner: 'DO', hue: 170, status: 'Shipped', tone: 'teal' },
    ],
  },
}

export type Content = typeof en

const de: Content = {
  meta: {
    title: `${brandName} — Der ruhige Arbeitsbereich für Teams, die liefern`,
    description:
      'Roadmaps, Arbeit und Gespräche an einem Ort. Weniger Tabs, weniger Meetings und ein Team, das immer weiß, was diese Woche zählt.',
  },
  brand: {
    name: brandName,
    tagline: 'Der ruhige Arbeitsbereich für Teams, die liefern',
  },
  language: {
    label: 'Sprache',
  },
  nav: {
    links: [
      { label: 'Produkt', href: '#features' },
      { label: 'So funktioniert’s', href: '#how' },
      { label: 'Kunden', href: '#customers' },
      { label: 'Preise', href: '#pricing' },
    ],
    cta: { label: 'Loslegen', href: '#cta' },
    menuOpen: 'Menü öffnen',
    menuClose: 'Menü schließen',
  },
  hero: {
    badge: 'Jetzt in der offenen Beta',
    title: ['Planen, bauen und liefern', 'an einem ruhigen Ort'],
    highlight: 'ruhigen',
    description:
      'Bringen Sie Roadmaps, Arbeit und Gespräche an einen Ort. Weniger Tabs, weniger Meetings und ein Team, das immer weiß, was diese Woche zählt.',
    primary: { label: 'Kostenlos starten', href: '#cta' },
    secondary: { label: 'So funktioniert’s', href: '#how' },
    footnote: 'Kostenlos für bis zu 10 Personen. Keine Karte nötig.',
  },
  logosTitle: 'Diese Produktteams vertrauen auf',
  features: {
    eyebrow: 'Alles an einem Ort',
    title: 'Gebaut für die Arbeitsweise moderner Teams',
    description: 'Jeder Baustein ist für sich einfach. Zusammen ersetzen sie einen ganzen Stapel Tools.',
    items: [
      {
        key: 'collab',
        title: 'Gemeinsam in Echtzeit arbeiten',
        description: 'Präsenz, Cursor und Kommentare in jedem Dokument und auf jedem Board.',
        span: 2,
      },
      {
        key: 'automation',
        title: 'Routinearbeit automatisieren',
        description: 'Weiterleiten, zuweisen und benachrichtigen – mit Regeln in klarer Sprache.',
        span: 1,
      },
      {
        key: 'analytics',
        title: 'Fortschritt auf einen Blick',
        description: 'Live-Dashboards, die sich mit der Arbeit aktualisieren.',
        span: 1,
      },
      {
        key: 'integrations',
        title: 'Passt zu Ihrem Stack',
        description: 'GitHub, Slack, Figma, Linear und 60 weitere – mit einem Klick verbunden.',
        span: 2,
      },
    ],
    visuals: {
      collabComment: 'Können wir den Launch auf Donnerstag verschieben? Marketing braucht noch einen Tag.',
      automation: [
        { label: 'Wenn ein Issue geschlossen wird', color: '#ff7a45' },
        { label: 'In #shipped posten', color: '#ff4d6d' },
        { label: 'Zum Changelog hinzufügen', color: '#ffb547' },
      ],
      cycleTime: 'Zykluszeit',
    },
  },
  steps: {
    eyebrow: 'So funktioniert’s',
    title: 'Startklar vor dem Mittagessen',
    items: [
      {
        title: 'Vorhandenes importieren',
        description: 'Holen Sie Projekte aus Jira, Notion oder einer Tabelle. Die Historie bleibt erhalten.',
      },
      {
        title: 'Die Woche planen',
        description: 'Machen Sie aus Zielen einen kurzen, sichtbaren Plan, den alle sehen und mittragen.',
      },
      {
        title: 'Liefern und lernen',
        description: 'Updates entstehen automatisch aus der Arbeit. Prüfen, anpassen, wiederholen.',
      },
    ],
  },
  showcase: {
    eyebrow: 'Ein Arbeitsbereich, viele Ansichten',
    title: 'Dieselbe Arbeit, aus Ihrer Sicht',
    tabs: [
      {
        key: 'inbox',
        title: 'Posteingang',
        description: 'Ein Strom aus allem, was Ihre Aufmerksamkeit braucht – geordnet nach Wichtigkeit.',
      },
      {
        key: 'board',
        title: 'Board',
        description: 'Ziehen Sie Arbeit durch die Phasen. Limits und Zuständige bleiben sichtbar.',
      },
      {
        key: 'report',
        title: 'Berichte',
        description: 'Geschwindigkeit, Durchlaufzeit und Risiken – ohne Tabelle zu bauen.',
      },
    ],
    panels: {
      inbox: [
        { who: 'MC', hue: 250, title: 'Maya hat Sie um Prüfung von Onboarding v3 gebeten', when: 'vor 2 Min.' },
        { who: 'DO', hue: 170, title: 'Billing-Webhooks auf „In Prüfung“ verschoben', when: 'vor 14 Min.' },
        { who: 'SM', hue: 20, title: 'Sofia hat Sie in der Launch-Checkliste erwähnt', when: 'vor 1 Std.' },
        { who: 'JW', hue: 300, title: 'Die Wochenziele sind bereit zur Freigabe', when: 'vor 3 Std.' },
        { who: 'PN', hue: 120, title: 'Mobile Push in die Produktion ausgeliefert', when: 'vor 5 Std.' },
        { who: 'LF', hue: 40, title: 'Lucas hat den Q4-Roadmap-Entwurf mit Ihnen geteilt', when: 'vor 1 Tag' },
        { who: 'MC', hue: 250, title: 'Onboarding v3 wartet auf Ihre Freigabe', when: 'vor 2 Tagen' },
      ],
      board: {
        columns: [
          { title: 'Geplant', cards: ['Pricing-Seite überarbeiten', 'Design-Tokens prüfen'] },
          { title: 'In Arbeit', cards: ['Onboarding v3', 'Relevanz der Suche', 'Einladungs-Flow'] },
          { title: 'Prüfung', cards: ['Billing-Webhooks'] },
          { title: 'Fertig', cards: ['Mobile Push', 'SSO für Business'] },
        ],
      },
      report: {
        range: 'Letzte 7 Wochen',
        velocity: 'Geschwindigkeit',
        cycleTime: 'Durchlaufzeit',
      },
    },
  },
  metrics: [
    { value: 12000, suffix: '+', label: 'Teams auf der Plattform' },
    { value: 4.9, decimals: 1, label: 'Durchschnittliche Bewertung' },
    { value: 38, suffix: '%', label: 'Weniger Status-Meetings' },
    { value: 99.99, decimals: 2, suffix: '%', label: 'Verfügbarkeit in 12 Monaten' },
  ],
  testimonials: {
    eyebrow: 'Kunden',
    title: 'Teams, die gewechselt sind, gehen selten zurück',
    items: [
      {
        quote:
          'Wir haben vier Tools in einer Woche ersetzt. Überraschend war, wie ruhig es danach wurde. Alle wissen jetzt wirklich, woran sie arbeiten sollen.',
        name: 'Maya Chen',
        role: 'Leiterin Operations, Northwind',
        hue: 250,
      },
      {
        quote: 'Allein die Automationen sparen unserem Team jede Woche einen ganzen Tag. Einmal einrichten und vergessen.',
        name: 'Daniel Okafor',
        role: 'Engineering-Manager, Vertex',
        hue: 170,
      },
      {
        quote: 'Ich öffne es, sehe die Woche, schließe es. Das ist das ganze Review. Es ist das erste Planungstool, das mich nicht nervt.',
        name: 'Sofia Marin',
        role: 'Product Lead, Lumen',
        hue: 20,
      },
      {
        quote: 'Berichte haben früher einen halben Freitag gekostet. Heute liest die Führung eine Live-Seite und stellt bessere Fragen.',
        name: 'Jonas Weber',
        role: 'Leiter Delivery, Halcyon',
        hue: 300,
      },
      {
        quote:
          'Neue Kolleginnen und Kollegen brauchten beim Onboarding früher zwei Wochen für den Kontext. Heute sind es zwei Tage. Alles Nötige liegt schon im Arbeitsbereich.',
        name: 'Priya Natarajan',
        role: 'VP Engineering, Fathom',
        hue: 120,
      },
      {
        quote: 'Schnell, fokussiert und durchdacht gestaltet. Es tritt nicht in den Weg – das größte Lob, das ich Software geben kann.',
        name: 'Lucas Ferreira',
        role: 'Gründer, Orbital',
        hue: 40,
      },
    ],
  },
  pricing: {
    eyebrow: 'Preise',
    title: 'Einfache Preise, die mit Ihnen wachsen',
    description: 'Kostenlos starten. Upgrade, wenn Ihr Team wächst.',
    yearlyNote: 'Zwei Monate gratis',
    periods: { monthly: 'Monatlich', yearly: 'Jährlich' },
    popular: 'Beliebt',
    forever: 'für immer',
    perMonth: 'pro Person, pro Monat',
    tiers: [
      {
        name: 'Starter',
        monthly: 0,
        yearly: 0,
        description: 'Für kleine Teams, die sich organisieren.',
        cta: 'Kostenlos starten',
        features: ['Bis zu 10 Personen', 'Unbegrenzte Projekte', 'Boards und Dokumente', 'Community-Support'],
      },
      {
        name: 'Team',
        monthly: 12,
        yearly: 10,
        description: 'Für Teams, die Automationen und Berichte brauchen.',
        cta: '14 Tage kostenlos testen',
        popular: true,
        features: [
          'Alles aus Starter',
          'Automationen und Regeln',
          'Live-Berichte und Ziele',
          'Gäste und Kundenzugang',
          'Bevorzugter Support',
        ],
      },
      {
        name: 'Business',
        monthly: 24,
        yearly: 20,
        description: 'Für Organisationen mit Sicherheitsanforderungen.',
        cta: 'Vertrieb kontaktieren',
        features: [
          'Alles aus Team',
          'SSO und SCIM',
          'Audit-Log und Datenhaltung',
          'Eigene Rollen',
          'Persönlicher Success-Manager',
        ],
      },
    ],
  },
  faq: {
    title: 'Fragen, beantwortet',
    items: [
      {
        q: 'Kann ich aus unseren bestehenden Tools importieren?',
        a: 'Ja. Importeure mit einem Klick decken Jira, Asana, Trello, Notion und Linear ab, CSV-Import deckt alles Weitere ab. Kommentare, Anhänge und Verlauf kommen mit.',
      },
      {
        q: 'Gibt es einen kostenlosen Tarif?',
        a: 'Der Starter-Tarif ist kostenlos für bis zu 10 Personen und unbegrenzte Projekte. Er ist kein Probezeitraum und läuft nicht ab.',
      },
      {
        q: 'Wie wird bei Gästen abgerechnet?',
        a: 'Gäste und Kunden sind in den Tarifen Team und Business kostenlos. Sie zahlen nur für Mitglieder, die bearbeiten dürfen.',
      },
      {
        q: 'Wo werden meine Daten gespeichert?',
        a: 'In der Region, die Sie bei der Anmeldung wählen – verschlüsselt bei Speicherung und Übertragung. Business-Tarife können die Datenhaltung auf die EU oder die USA festlegen.',
      },
      {
        q: 'Kann ich jederzeit kündigen?',
        a: 'Ja. Wechseln Sie den Tarif oder kündigen Sie in den Abrechnungseinstellungen. Ihr Arbeitsbereich bleibt dauerhaft lesbar.',
      },
      {
        q: 'Gibt es Rabatte für Start-ups oder gemeinnützige Organisationen?',
        a: 'Ja. Förderfähige Start-ups erhalten den Team-Tarif ein Jahr kostenlos, gemeinnützige Organisationen erhalten 50 % auf jeden Tarif.',
      },
    ],
  },
  cta: {
    title: 'Schenken Sie Ihrem Team eine ruhigere Woche',
    description: 'Tausende Teams planen und liefern von einem Ort aus.',
    placeholder: 'sie@firma.de',
    emailLabel: 'E-Mail',
    button: 'Frühen Zugang sichern',
    success: 'Demo abgeschlossen. Es wurde kein Abo gespeichert.',
    note: 'Demo-Formular. Adressen werden nicht gespeichert und es wird keine E-Mail gesendet.',
    errors: {
      invalidEmail: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.',
      generic: 'Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut.',
    },
  },
  footer: {
    blurb: 'Ein ruhiger Arbeitsbereich für Teams, die liefern.',
    columns: [
      { title: 'Produkt', links: ['Funktionen', 'Integrationen', 'Changelog', 'Preise', 'Sicherheit'] },
      { title: 'Unternehmen', links: ['Über uns', 'Karriere', 'Blog', 'Presse', 'Kontakt'] },
      { title: 'Ressourcen', links: ['Dokumentation', 'Leitfäden', 'Vorlagen', 'Community', 'Status'] },
      { title: 'Rechtliches', links: ['Datenschutz', 'AGB', 'Cookies', 'Lizenzen'] },
    ],
    legal: `© ${new Date().getFullYear()} Your Company, Inc.`,
  },
  mock: {
    nav: [
      { label: 'Posteingang', count: 4 },
      { label: 'Projekte' },
      { label: 'Board', active: true },
      { label: 'Berichte' },
      { label: 'Ziele' },
    ],
    favoritesLabel: 'Favoriten',
    favorites: [
      { label: 'Onboarding v3', hue: 250 },
      { label: 'Billing', hue: 170 },
      { label: 'Mobile App', hue: 20 },
      { label: 'Q4-Roadmap', hue: 300 },
    ],
    online: '+9 online',
    week: 'Diese Woche',
    dateRange: '20. bis 24. Okt.',
    views: ['Board', 'Liste', 'Zeitleiste'],
    kpis: [
      { label: 'Im Zeitplan', value: '12', delta: '+3', tone: 'text-accent-2' },
      { label: 'Gefährdet', value: '3', delta: '-1', tone: 'text-accent-3' },
      { label: 'Ausgeliefert', value: '27', delta: '+8', tone: 'text-accent' },
    ],
    throughput: 'Durchsatz',
    throughputRange: 'Letzte 30 Tage',
    stats: [
      { label: 'Abgeschlossene Issues', value: '142' },
      { label: 'Median-Zyklus', value: '2,4 Tage' },
      { label: 'Übertrag', value: '6 %' },
    ],
    needsYou: 'Wartet auf Sie',
    rows: [
      { title: 'Onboarding-Flow neu gestalten', owner: 'MC', hue: 250, status: 'In Arbeit', tone: 'accent' },
      { title: 'Billing-Webhooks v2', owner: 'DO', hue: 170, status: 'In Prüfung', tone: 'violet' },
      { title: 'Mobile Push-Benachrichtigungen', owner: 'SM', hue: 20, status: 'Ausgeliefert', tone: 'teal' },
      { title: 'Entwurf der Quartals-Roadmap', owner: 'JW', hue: 300, status: 'Geplant', tone: 'muted' },
      { title: 'Relevanz der Suche optimieren', owner: 'PN', hue: 120, status: 'In Arbeit', tone: 'accent' },
      { title: 'Experimente zum Einladungs-Flow', owner: 'LF', hue: 40, status: 'In Prüfung', tone: 'violet' },
      { title: 'SSO für den Business-Tarif', owner: 'DO', hue: 170, status: 'Ausgeliefert', tone: 'teal' },
    ],
  },
}

export const content: Record<Locale, Content> = { de, en }

// Pages par clientèle. Chaque segment a une adresse propre dans chaque langue.
// Règle de rédaction : rien d'affirmé ici qui ne soit vrai aujourd'hui. Pas de
// témoignage, pas de chiffre de résultat, pas de client cité sans son accord.

export type L10n = { fr: string; en: string };

export type Segment = {
  id: "sme" | "automation" | "francophone" | "employers";
  slug: L10n;
  colour: string;
  nav: L10n;
  metaTitle: L10n;
  metaDesc: L10n;
  eyebrow: L10n;
  h1: L10n;
  lede: L10n;
  painsTitle: L10n;
  pains: { t: L10n; d: L10n }[];
  offerTitle: L10n;
  offers: { t: L10n; d: L10n }[];
  proofTitle: L10n;
  proof: L10n;
  proofLinks: { label: L10n; href: string; external?: boolean }[];
  faq: { q: L10n; a: L10n }[];
  ctaTitle: L10n;
  ctaLede: L10n;
  ctaButton: L10n;
  ctaHref?: L10n; // lien externe ; sinon la page Contact
  serviceType: L10n;
};

export const segments: Segment[] = [
  {
    id: "sme",
    slug: { fr: "sites-applications-pme", en: "websites-apps-small-business" },
    colour: "var(--teal)",
    nav: {
      fr: "PME : sites et applications",
      en: "Small business: websites and apps",
    },
    metaTitle: {
      fr: "Sites web et applications pour PME à Durham et Toronto",
      en: "Websites and apps for small business in Durham, GTA",
    },
    metaDesc: {
      fr: "Sites bilingues et applications sur mesure pour les PME d'Oshawa, de Durham et du Grand Toronto. Vous recevez une estimation écrite et le code vous appartient.",
      en: "We build bilingual websites and custom applications for small businesses in Oshawa, Durham Region and the GTA. You get a written estimate and you own the code.",
    },
    eyebrow: { fr: "Pour les PME", en: "For small business" },
    h1: {
      fr: "Un site ou une application utile à votre entreprise",
      en: "A website or application that is useful to your business",
    },
    lede: {
      fr: "Vous dirigez une PME dans la région de Durham ou le Grand Toronto. Vous cherchez un site qui vous amène des demandes, ou un outil pour remplacer un tableur devenu ingérable. Nous le construisons, nous le mettons en ligne et nous en assurons l'entretien par la suite.",
      en: "You run a small business in Durham Region or the GTA. You are looking for a website that brings in enquiries, or a tool to replace a spreadsheet nobody can manage anymore. We build it, put it online and look after it afterwards.",
    },
    painsTitle: {
      fr: "Les problèmes qu'on nous décrit le plus souvent",
      en: "The problems we hear about most often",
    },
    pains: [
      {
        t: { fr: "Un site que personne ne trouve", en: "A site nobody finds" },
        d: {
          fr: "Le site existe, mais il ne sort pas dans Google et n'amène aucune demande.",
          en: "The site exists, but it does not come up on Google and brings in no enquiries.",
        },
      },
      {
        t: {
          fr: "Un site que vous ne pouvez pas modifier",
          en: "A site you cannot edit",
        },
        d: {
          fr: "Pour changer un texte ou un prix, il faut passer par quelqu'un qui ne répond plus.",
          en: "To change a line of text or a price, you have to go through someone who no longer answers.",
        },
      },
      {
        t: {
          fr: "Des opérations tenues par des tableurs",
          en: "Operations held together by spreadsheets",
        },
        d: {
          fr: "Les réservations, les clients et les factures sont dans des fichiers qu'une seule personne comprend.",
          en: "Bookings, customers and invoices sit in files that only one person understands.",
        },
      },
    ],
    offerTitle: { fr: "Ce que nous construisons", en: "What we build" },
    offers: [
      {
        t: { fr: "Site vitrine bilingue", en: "Bilingual company website" },
        d: {
          fr: "Un site en français et en anglais, rapide sur téléphone et bien lu par Google dès sa mise en ligne. Les demandes du formulaire arrivent dans votre boîte de courriel.",
          en: "A site in French and English that is fast on a phone and read properly by Google from the day it goes live. Enquiries from the form arrive in your inbox.",
        },
      },
      {
        t: { fr: "Application sur mesure", en: "Custom application" },
        d: {
          fr: "Une application avec comptes clients, base de données, tableaux de bord, rapports PDF et courriels automatiques, qui remplace vos fichiers dispersés.",
          en: "An application with customer accounts, a database, dashboards, PDF reports and automatic email, which replaces your scattered files.",
        },
      },
      {
        t: { fr: "Mise en ligne et suivi", en: "Launch and ongoing care" },
        d: {
          fr: "Nous configurons l'hébergement, le nom de domaine, le courriel et les sauvegardes. En cas de panne, vous avez une personne à joindre.",
          en: "We set up the hosting, the domain name, email and backups. When something breaks, you have a person to call.",
        },
      },
    ],
    proofTitle: { fr: "Ce que nous pouvons vous montrer", en: "What we can show you" },
    proof: {
      fr: "North American Technologies and AI Solutions Inc. (NATAIS) est une jeune entreprise et sa liste de mandats clients est encore courte. Nous pouvons vous montrer deux produits que nous exploitons nous-mêmes et quatre annuaires livrés à un client. Tous sont en ligne et vous pouvez les consulter.",
      en: "North American Technologies and AI Solutions Inc. (NATAIS) is a young company and our list of client engagements is still short. We can show you two products we run ourselves and four directories delivered for a client. All of them are online for you to look at.",
    },
    proofLinks: [
      {
        label: { fr: "Voir nos réalisations", en: "See our work" },
        href: "/work",
      },
      {
        label: { fr: "carpoolwork.ca", en: "carpoolwork.ca" },
        href: "https://carpoolwork.ca",
        external: true,
      },
      {
        label: { fr: "franchir.app", en: "franchir.app" },
        href: "https://franchir.app",
        external: true,
      },
    ],
    faq: [
      {
        q: {
          fr: "Combien coûte un site ou une application ?",
          en: "How much does a website or application cost?",
        },
        a: {
          fr: "Le prix dépend de ce qu'il faut construire. Après une première discussion, nous vous envoyons une estimation écrite qui précise ce qui est inclus, ce qui ne l'est pas et le montant. Le travail commence seulement une fois que vous l'avez acceptée.",
          en: "The price depends on what needs to be built. After a first conversation, we send you a written estimate that sets out what is included, what is not, and the amount. Work starts only once you have accepted it.",
        },
      },
      {
        q: { fr: "À qui appartient le code ?", en: "Who owns the code?" },
        a: {
          fr: "Il vous appartient. Le code, le nom de domaine et les comptes d'hébergement sont à votre nom, et vous pouvez changer de fournisseur en les emportant.",
          en: "You do. The code, the domain name and the hosting accounts are in your name, and you can take them with you if you change supplier.",
        },
      },
      {
        q: {
          fr: "Pourrai-je modifier le contenu moi-même ?",
          en: "Will I be able to edit the content myself?",
        },
        a: {
          fr: "Oui. Nous voyons avec vous, dès le début, ce que vous devez pouvoir changer sans nous, par exemple les textes, les prix, les articles ou les photos.",
          en: "Yes. We agree with you at the start on what you need to change without us, such as text, prices, articles or photos.",
        },
      },
      {
        q: {
          fr: "Travaillez-vous en dehors de la région de Durham ?",
          en: "Do you work outside Durham Region?",
        },
        a: {
          fr: "Oui, nous travaillons partout en Ontario. Nous nous déplaçons dans la région de Durham et le Grand Toronto, et nous travaillons à distance ailleurs dans la province.",
          en: "Yes, we work across Ontario. We meet in person in Durham Region and the GTA, and work remotely elsewhere in the province.",
        },
      },
    ],
    ctaTitle: {
      fr: "Parlons de votre projet",
      en: "Let us talk about your project",
    },
    ctaLede: {
      fr: "Décrivez-nous votre besoin en quelques lignes. Le fondateur vous répond en moins de deux jours ouvrables.",
      en: "Describe what you need in a few lines. The founder will reply within two business days.",
    },
    ctaButton: { fr: "Demander une estimation", en: "Request an estimate" },
    serviceType: {
      fr: "Création de sites web et développement d’applications",
      en: "Website design and application development",
    },
  },
  {
    id: "automation",
    slug: { fr: "automatisation-ia-entreprises", en: "business-automation-ai" },
    colour: "var(--gold)",
    nav: { fr: "Automatisation et IA", en: "Automation and AI" },
    metaTitle: {
      fr: "Automatisation et IA pour les entreprises en Ontario",
      en: "Business automation and AI in Ontario",
    },
    metaDesc: {
      fr: "Nous évaluons ce qui vaut la peine d'être automatisé dans votre entreprise, nous installons les outils retenus et nous formons vos équipes. Partout en Ontario.",
      en: "We assess what is worth automating in your business, set up the tools you choose and train your team. Across Ontario.",
    },
    eyebrow: {
      fr: "Pour les entreprises qui veulent automatiser",
      en: "For businesses ready to automate",
    },
    h1: {
      fr: "Savoir quoi automatiser avant d'acheter un outil",
      en: "Know what to automate before you buy a tool",
    },
    lede: {
      fr: "On vous parle d'intelligence artificielle partout et vous ne savez pas par où commencer. Nous regardons d'abord vos opérations : les tâches qui vous prennent du temps chaque semaine, ce qu'une automatisation vous ferait gagner, et ce qu'il vaut mieux laisser comme c'est.",
      en: "You hear about artificial intelligence everywhere and do not know where to begin. We look at your operations first: the tasks that take up your time every week, what automating them would save, and what is better left as it is.",
    },
    painsTitle: {
      fr: "Les situations où l'on fait appel à nous",
      en: "When businesses call us",
    },
    pains: [
      {
        t: {
          fr: "Des heures perdues en ressaisie",
          en: "Hours lost to re-typing",
        },
        d: {
          fr: "Les mêmes renseignements sont recopiés d'un courriel à un tableur, puis du tableur à une facture.",
          en: "The same information is copied from an email into a spreadsheet, then from the spreadsheet into an invoice.",
        },
      },
      {
        t: {
          fr: "Des outils d’IA essayés, puis abandonnés",
          en: "AI tools tried, then dropped",
        },
        d: {
          fr: "L'entreprise paie un abonnement, mais personne ne s'en sert et le travail se fait comme avant.",
          en: "The business pays for a subscription, but nobody uses it and the work is done the same way as before.",
        },
      },
      {
        t: { fr: "Des inquiétudes pour vos données", en: "Concerns about your data" },
        d: {
          fr: "Vous ne savez pas où partent les renseignements de vos clients quand un outil les traite.",
          en: "You do not know where your customers’ information goes when a tool processes it.",
        },
      },
    ],
    offerTitle: {
      fr: "Notre démarche",
      en: "How we work",
    },
    offers: [
      {
        t: { fr: "Diagnostic chiffré", en: "Costed diagnosis" },
        d: {
          fr: "Nous passons vos opérations en revue et nous estimons, pour chaque tâche, le temps que vous pourriez récupérer. Vous recevez la liste de ce qui vaut la peine d'être automatisé et de ce qui ne la vaut pas.",
          en: "We review your operations and estimate, for each task, the time you could get back. You receive the list of what is worth automating and what is not.",
        },
      },
      {
        t: { fr: "Mise en place", en: "Setup" },
        d: {
          fr: "Nous installons les automatisations et les outils d'IA retenus, et nous les relions aux logiciels que vous utilisez déjà.",
          en: "We set up the automations and AI tools you chose and connect them to the software you already use.",
        },
      },
      {
        t: { fr: "Formation et suivi", en: "Training and follow-up" },
        d: {
          fr: "Nous formons vos équipes et nous restons disponibles jusqu'à ce que tout fonctionne sans nous.",
          en: "We train your team and stay available until everything runs without us.",
        },
      },
    ],
    proofTitle: {
      fr: "Où en est cette offre",
      en: "Where this offering stands",
    },
    proof: {
      fr: "Cette offre est récente. Nous n'avons pas encore livré de mandat d'accompagnement payant, et les premiers sont tarifés en conséquence. Nous utilisons déjà ces méthodes sur nos produits : CarpoolWork envoie ses rapports et ses rappels automatiquement.",
      en: "This offering is recent. We have not yet delivered a paid advisory engagement, and the first ones are priced accordingly. We already use these methods on our own products: CarpoolWork sends its reports and reminders automatically.",
    },
    proofLinks: [
      {
        label: { fr: "Tous nos services", en: "All our services" },
        href: "/services",
      },
      {
        label: {
          fr: "Lire : l’IA dans les PME canadiennes",
          en: "Read: AI in Canadian small business",
        },
        href: "/blog/ia-pme-canada",
      },
    ],
    faq: [
      {
        q: {
          fr: "Avez-vous des références pour ce service ?",
          en: "Do you have references for this service?",
        },
        a: {
          fr: "Nous n'avons pas encore livré de mandat payant pour ce service. Vous pouvez en revanche voir notre travail sur les logiciels que nous avons mis en ligne.",
          en: "We have not yet delivered a paid engagement for this service. You can, however, look at our work on the software we have put online.",
        },
      },
      {
        q: {
          fr: "Faut-il forcément de l’intelligence artificielle ?",
          en: "Does it have to involve artificial intelligence?",
        },
        a: {
          fr: "Non. Une bonne partie des gains vient d'automatisations simples, sans IA. Le diagnostic fait la différence entre les deux et recommande la solution la moins coûteuse qui règle le problème.",
          en: "No. A good share of the gains comes from simple automations with no AI. The diagnosis tells the two apart and recommends the least expensive option that solves the problem.",
        },
      },
      {
        q: {
          fr: "Que deviennent les données de mes clients ?",
          en: "What happens to my customers’ data?",
        },
        a: {
          fr: "Avant d'installer quoi que ce soit, nous vous indiquons par écrit quels outils reçoivent vos données et où elles sont hébergées. C'est vous qui décidez ensuite.",
          en: "Before we set anything up, we tell you in writing which tools receive your data and where it is hosted. You then decide.",
        },
      },
      {
        q: {
          fr: "Et si le diagnostic conclut qu’il ne faut rien automatiser ?",
          en: "What if the diagnosis concludes nothing should be automated?",
        },
        a: {
          fr: "Nous vous le dirons. Si votre budget est mieux employé ailleurs, vous le saurez avant de signer.",
          en: "We will tell you. If your budget is better spent elsewhere, you will know before you sign.",
        },
      },
    ],
    ctaTitle: {
      fr: "Commencer par un diagnostic",
      en: "Start with a diagnosis",
    },
    ctaLede: {
      fr: "Dites-nous quelle tâche vous prend le plus de temps. Nous vous dirons si cela vaut la peine de l'automatiser.",
      en: "Tell us which task takes up the most of your time. We will tell you whether it is worth automating.",
    },
    ctaButton: { fr: "Demander un diagnostic", en: "Request a diagnosis" },
    serviceType: {
      fr: "Conseil en automatisation et en intelligence artificielle",
      en: "Automation and artificial intelligence consulting",
    },
  },
  {
    id: "francophone",
    slug: {
      fr: "organismes-francophones-ontario",
      en: "francophone-organizations-ontario",
    },
    colour: "var(--indigo)",
    nav: { fr: "Organismes francophones", en: "Francophone organizations" },
    metaTitle: {
      fr: "Sites web pour organismes francophones de l’Ontario",
      en: "Websites for Ontario’s francophone organizations",
    },
    metaDesc: {
      fr: "Sites bilingues conçus d'abord en français, portails pour vos membres et outils numériques pour les organismes francophones de l'Ontario. Service en français.",
      en: "Bilingual websites designed in French first, member portals and digital tools for francophone organizations in Ontario. Service is in French, from Oshawa.",
    },
    eyebrow: {
      fr: "Pour les organismes francophones",
      en: "For francophone organizations",
    },
    h1: {
      fr: "Des sites et des outils conçus d'abord en français",
      en: "Websites and tools designed in French first",
    },
    lede: {
      fr: "Votre organisme sert la francophonie ontarienne avec peu de moyens et beaucoup de bénévoles. Il vous faut un site à jour, des inscriptions en ligne et des outils simples, expliqués en français par quelqu'un qui connaît votre milieu.",
      en: "Your organization serves Ontario's francophone community with limited means and many volunteers. You need an up-to-date website, online registration and simple tools, explained in French by someone who knows your community.",
    },
    painsTitle: {
      fr: "Les problèmes les plus fréquents",
      en: "The most common problems",
    },
    pains: [
      {
        t: { fr: "Un site traduit à moitié", en: "A half-translated site" },
        d: {
          fr: "La version française est en retard sur la version anglaise, ou l'inverse, et personne n'a le temps de la corriger.",
          en: "The French version is behind the English one, or the other way round, and nobody has time to fix it.",
        },
      },
      {
        t: {
          fr: "Des inscriptions sur papier ou par courriel",
          en: "Registration on paper or by email",
        },
        d: {
          fr: "Pour les activités, les camps et les adhésions, une seule personne ressaisit tout à la main.",
          en: "For activities, camps and memberships, one person re-types everything by hand.",
        },
      },
      {
        t: {
          fr: "Un savoir-faire qui part avec les bénévoles",
          en: "Know-how that leaves with volunteers",
        },
        d: {
          fr: "Quand la personne qui gérait le site s’en va, plus personne ne sait comment le mettre à jour.",
          en: "When the person who ran the site leaves, nobody knows how to update it.",
        },
      },
    ],
    offerTitle: { fr: "Ce que nous construisons", en: "What we build" },
    offers: [
      {
        t: {
          fr: "Un site bilingue, d'abord en français",
          en: "A bilingual site, French first",
        },
        d: {
          fr: "Les textes sont rédigés dans les deux langues plutôt que traduits à la machine, et les deux versions sont mises à jour en même temps.",
          en: "The text is written in both languages instead of being machine-translated, and both versions are updated at the same time.",
        },
      },
      {
        t: {
          fr: "Inscriptions et espace membres",
          en: "Registration and member area",
        },
        d: {
          fr: "Des formulaires en ligne, des listes de participants et des rappels automatiques, pour alléger le travail de vos bénévoles.",
          en: "Online forms, participant lists and automatic reminders, to lighten the load on your volunteers.",
        },
      },
      {
        t: { fr: "Prise en main documentée", en: "Documented handover" },
        d: {
          fr: "Nous remettons un guide en français et nous donnons une formation, pour que la relève puisse reprendre le site sans nous.",
          en: "We hand over a guide in French and give a training session, so the next team can take over the site without us.",
        },
      },
    ],
    proofTitle: { fr: "Pourquoi nous connaissons ce milieu", en: "Why we know this community" },
    proof: {
      fr: "Notre fondateur est francophone et vit à Oshawa. Notre produit Franchir s'adresse à des francophones qui préparent les tests de langue exigés pour l'immigration au Canada. Nous n'avons pas encore de mandat réalisé pour un organisme à présenter ici.",
      en: "Our founder is a francophone and lives in Oshawa. Our product Franchir is for francophones preparing the language tests required for immigration to Canada. We do not yet have a completed engagement for an organization to show here.",
    },
    proofLinks: [
      {
        label: { fr: "franchir.app", en: "franchir.app" },
        href: "https://franchir.app",
        external: true,
      },
      { label: { fr: "À propos de nous", en: "About us" }, href: "/about" },
    ],
    faq: [
      {
        q: {
          fr: "Le service se fait-il vraiment en français ?",
          en: "Is the service really in French?",
        },
        a: {
          fr: "Oui. Les rencontres, les documents, la formation et le soutien se font en français. Nous travaillons aussi en anglais si votre conseil d'administration le préfère.",
          en: "Yes. Meetings, documents, training and support are in French. We also work in English if your board prefers.",
        },
      },
      {
        q: {
          fr: "Pouvez-vous nous aider à préparer une demande de financement ?",
          en: "Can you help us prepare a funding application?",
        },
        a: {
          fr: "Nous fournissons l'estimation écrite et la description technique du projet, que vous pouvez joindre à votre demande. La rédaction de la demande reste à votre charge.",
          en: "We provide the written estimate and the technical description of the project, which you can attach to your application. Writing the application itself remains your responsibility.",
        },
      },
      {
        q: {
          fr: "Nos bénévoles pourront-ils mettre le site à jour ?",
          en: "Will our volunteers be able to update the site?",
        },
        a: {
          fr: "Oui. Nous voyons avec vous ce qui doit pouvoir être modifié sans connaissances techniques, et nous vous remettons un guide en français.",
          en: "Yes. We agree with you on what must be editable without technical knowledge, and we give you a guide in French.",
        },
      },
      {
        q: {
          fr: "Servez-vous seulement la région de Durham ?",
          en: "Do you only serve Durham Region?",
        },
        a: {
          fr: "Non. Nous travaillons avec des organismes francophones de tout l'Ontario. Nous nous déplaçons dans la région de Durham et le Grand Toronto, et nous travaillons à distance ailleurs.",
          en: "No. We work with francophone organizations across Ontario. We meet in person in Durham Region and the GTA, and work remotely elsewhere.",
        },
      },
    ],
    ctaTitle: {
      fr: "Parlons de votre organisme",
      en: "Let us talk about your organization",
    },
    ctaLede: {
      fr: "Écrivez-nous en français. Le fondateur vous répond en moins de deux jours ouvrables.",
      en: "Write to us in French or English. The founder will reply within two business days.",
    },
    ctaButton: { fr: "Nous écrire", en: "Write to us" },
    serviceType: {
      fr: "Services numériques pour organismes francophones",
      en: "Digital services for francophone organizations",
    },
  },
  {
    id: "employers",
    slug: { fr: "covoiturage-employeurs", en: "employer-carpooling" },
    colour: "var(--coral)",
    nav: { fr: "Employeurs : covoiturage", en: "Employers: carpooling" },
    metaTitle: {
      fr: "Covoiturage domicile-travail pour employeurs | CarpoolWork",
      en: "Commuter carpooling for employers | CarpoolWork",
    },
    metaDesc: {
      fr: "CarpoolWork est notre plateforme de covoiturage domicile-travail. L'employeur l'organise et la paie, les employés l'utilisent gratuitement. Durham et est du Grand Toronto.",
      en: "CarpoolWork is our commuter carpooling platform. The employer organises and pays for it, and employees use it free. Durham Region and the eastern GTA.",
    },
    eyebrow: { fr: "Pour les employeurs", en: "For employers" },
    h1: {
      fr: "Vos employés ont du mal à se rendre au travail ? Organisez leur covoiturage.",
      en: "Do your employees have trouble getting to work? Organise their carpooling.",
    },
    lede: {
      fr: "CarpoolWork est un produit de North American Technologies and AI Solutions Inc. (NATAIS). L'employeur l'offre aux employés d'un même lieu de travail, qui forment des groupes de deux à quatre personnes. Le service est gratuit pour eux et aucun argent ne circule entre covoitureurs.",
      en: "CarpoolWork is a product of North American Technologies and AI Solutions Inc. (NATAIS). The employer offers it to the employees of one workplace, who form groups of two to four people. The service is free for them and no money changes hands between carpoolers.",
    },
    painsTitle: {
      fr: "Ce que vivent les employeurs à qui nous nous adressons",
      en: "What the employers we work with are dealing with",
    },
    pains: [
      {
        t: {
          fr: "Des quarts hors des heures de transport en commun",
          en: "Shifts outside transit hours",
        },
        d: {
          fr: "Le premier autobus passe après le début du quart, ou le dernier passe avant la fin.",
          en: "The first bus runs after the shift starts, or the last one runs before it ends.",
        },
      },
      {
        t: { fr: "Un stationnement saturé", en: "A full parking lot" },
        d: {
          fr: "Chaque employé vient seul en voiture et il n'y a plus assez de places.",
          en: "Every employee drives in alone and there are no longer enough spaces.",
        },
      },
      {
        t: {
          fr: "Des candidats qui renoncent faute de transport",
          en: "Candidates who decline for lack of transport",
        },
        d: {
          fr: "Le poste intéresse le candidat, mais il n'a aucun moyen de s'y rendre.",
          en: "The candidate wants the job but has no way of getting there.",
        },
      },
    ],
    offerTitle: {
      fr: "Comment CarpoolWork fonctionne",
      en: "How CarpoolWork works",
    },
    offers: [
      {
        t: {
          fr: "L'employeur inscrit son lieu de travail",
          en: "The employer registers the workplace",
        },
        d: {
          fr: "Les employés reçoivent un code ou un code QR. L'inscription prend quelques minutes.",
          en: "Employees receive a code or a QR code. Signing up takes a few minutes.",
        },
      },
      {
        t: {
          fr: "Les collègues forment leurs groupes",
          en: "Colleagues form their groups",
        },
        d: {
          fr: "La plateforme propose des collègues qui habitent près et dont les horaires concordent. Ce sont eux qui décident de faire le trajet ensemble.",
          en: "The platform suggests colleagues who live nearby and work matching hours. They decide whether to travel together.",
        },
      },
      {
        t: {
          fr: "L’employeur suit la participation",
          en: "The employer tracks participation",
        },
        d: {
          fr: "Un tableau de bord et un rapport montrent la participation et une estimation des émissions évitées. Les hypothèses de calcul sont affichées.",
          en: "A dashboard and a report show participation and an estimate of emissions avoided. The assumptions behind the calculation are displayed.",
        },
      },
    ],
    proofTitle: { fr: "Où en est le produit", en: "Where the product stands" },
    proof: {
      fr: "CarpoolWork est en ligne, en français et en anglais. Nous en sommes aux premiers sites pilotes. L'employeur paie par participant actif, après un essai de trente jours. Les détails et le formulaire de démonstration sont sur carpoolwork.ca.",
      en: "CarpoolWork is online, in English and French. We are at the first pilot sites. The employer pays per active participant, after a thirty-day trial. Details and the demo request form are on carpoolwork.ca.",
    },
    proofLinks: [
      {
        label: {
          fr: "carpoolwork.ca, page Employeurs",
          en: "carpoolwork.ca, Employers page",
        },
        href: "https://carpoolwork.ca",
        external: true,
      },
    ],
    faq: [
      {
        q: { fr: "Qui paie le service ?", en: "Who pays for the service?" },
        a: {
          fr: "C'est l'employeur. Le service est gratuit pour les employés et aucun argent ne circule entre covoitureurs.",
          en: "The employer does. The service is free for employees and no money changes hands between carpoolers.",
        },
      },
      {
        q: {
          fr: "Est-ce un service de transport à la demande ?",
          en: "Is this a ride-hailing service?",
        },
        a: {
          fr: "Non. CarpoolWork ne fait ni transport à la demande ni covoiturage entre villes. Ce sont des collègues d'un même lieu de travail qui partagent leur trajet quotidien.",
          en: "No. CarpoolWork does not do ride-hailing or carpooling between cities. It is for colleagues at the same workplace who share their daily commute.",
        },
      },
      {
        q: {
          fr: "Les émissions évitées sont-elles mesurées ?",
          en: "Are avoided emissions measured?",
        },
        a: {
          fr: "Elles sont estimées. Le rapport affiche les hypothèses de calcul pour que vous puissiez les vérifier.",
          en: "They are estimated. The report shows the assumptions behind the calculation so that you can check them.",
        },
      },
      {
        q: {
          fr: "Dans quelle région le service est-il offert ?",
          en: "Where is the service offered?",
        },
        a: {
          fr: "Nos premiers sites se trouvent dans la région de Durham et l'est du Grand Toronto. Si le vôtre est ailleurs en Ontario, écrivez-nous.",
          en: "Our first sites are in Durham Region and the eastern GTA. If yours is elsewhere in Ontario, write to us.",
        },
      },
    ],
    ctaTitle: { fr: "Voir CarpoolWork", en: "See CarpoolWork" },
    ctaLede: {
      fr: "La démonstration et les conditions du projet pilote sont sur le site du produit.",
      en: "The demo and the terms of the pilot are on the product site.",
    },
    ctaButton: { fr: "Aller sur carpoolwork.ca", en: "Go to carpoolwork.ca" },
    ctaHref: {
      fr: "https://carpoolwork.ca/fr/employers",
      en: "https://carpoolwork.ca/en/employers",
    },
    serviceType: {
      fr: "Plateforme de covoiturage domicile-travail",
      en: "Commuter carpooling platform",
    },
  },
];

export const getSegment = (locale: "fr" | "en", slug: string) =>
  segments.find((s) => s.slug[locale] === slug);

// Pour la bascule de langue : retrouve l'adresse équivalente dans l'autre langue.
export const translateSolutionPath = (rest: string, to: "fr" | "en") => {
  const m = rest.match(/^\/solutions\/([^/]+)\/?$/);
  if (!m) return rest;
  const seg = segments.find((s) => s.slug.fr === m[1] || s.slug.en === m[1]);
  return seg ? `/solutions/${seg.slug[to]}` : "/solutions";
};

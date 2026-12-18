export type Block =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'stat'; big: string; caption: string };

export type Post = {
  slug: string;
  date: string;
  status: 'published' | 'scheduled';
  colour: string;
  gradient: string;
  category: { en: string; fr: string };
  title: { en: string; fr: string };
  excerpt: { en: string; fr: string };
  // Titre et description courts pour les moteurs de recherche.
  seoTitle?: { en: string; fr: string };
  seoDesc?: { en: string; fr: string };
  body?: { en: Block[]; fr: Block[] };
  sources?: { title: { en: string; fr: string }; url: string }[];
};

export const posts: Post[] = [
  {
    slug: 'ia-pme-canada',
    date: '2026-09-09',
    status: 'published',
    seoTitle: {
      fr: "IA et PME au Canada : une entreprise sur cinq l'utilise",
      en: 'AI in Canadian small business: one in five uses it',
    },
    seoDesc: {
      fr: "Statistique Canada situe l'usage de l'IA à 19,2 % des entreprises au deuxième trimestre de 2026. Quelles entreprises restent à l'écart, et pour quelles raisons.",
      en: 'Statistics Canada puts AI use at 19.2% of businesses in the second quarter of 2026. Which businesses are staying out, and why.',
    },
    colour: 'var(--teal)',
    gradient: 'linear-gradient(120deg,var(--teal),var(--indigo))',
    category: { en: "AI & automation", fr: "IA et automatisation" },
    title: {
      en: "One Canadian business in five uses AI. The other four often have good reasons to wait.",
      fr: "Une entreprise canadienne sur cinq utilise l'IA. Les quatre autres ont souvent de bonnes raisons d'attendre.",
    },
    excerpt: {
      en: "Statistics Canada puts the rate at 19.2% in the second quarter of 2026, three times what it was two years earlier. This article looks at which businesses are staying out and why.",
      fr: "Statistique Canada situe ce taux à 19,2 % au deuxième trimestre de 2026, soit le triple d'il y a deux ans. Cet article regarde quelles entreprises restent à l'écart et pour quelles raisons.",
    },
    body: {
      en: [
        { type: 'p', text: "In the second quarter of 2026, 19.2% of Canadian businesses used artificial intelligence to produce goods or deliver services. The figure was 6.1% two years earlier and 12.2% in 2025. The share has tripled in two years and is still rising at the same pace." },
        { type: 'stat', big: '19.2%', caption: "of Canadian businesses used AI in Q2 2026, up from 6.1% in Q2 2024. Statistics Canada, survey of 9,251 respondents, April and May 2026." },
        { type: 'h2', text: "Small businesses are not the furthest behind" },
        { type: 'p', text: "You would expect large businesses to be ahead, and that is partly true: 27.8% of businesses with 100 or more employees use AI. The smallest ones, with one to four employees, are nevertheless at 19.9%, which is above the national average and above the 5-to-19 bracket. The lower rate is found among businesses with 5 to 19 employees." },
        { type: 'p', text: "The widest gap is geographic. The rate is 21.0% for urban businesses and 9.9% for rural ones, more than double, in the same country and under the same rules." },
        { type: 'h2', text: "Three sectors account for most of the adoption" },
        { type: 'p', text: "Information and cultural industries come first at 42.3%, followed by finance and insurance (40.4%) and professional, scientific and technical services (32.4%). Elsewhere the rates drop quickly. If your sector is not one of those three, you are in the same position as most of your competitors." },
        { type: 'h2', text: "What these businesses use AI for" },
        { type: 'p', text: "The most common uses are data analysis (36.6%), text analysis (34.5%) and virtual agents or chatbots (28.2%). In most cases the point is to read and summarize faster. It is rarely about letting a system make decisions or replacing a team." },
        { type: 'h2', text: "Why some businesses are waiting" },
        { type: 'p', text: "The obstacle cited most often is cybersecurity and privacy: 13.4% of businesses mention it, compared with 10.6% for cost. That caution makes sense. A small firm that handles client records and does not know where its data goes is right to wait." },
        { type: 'p', text: "Adopting AI also changes how a business is run: 44.4% of the businesses that use it changed their hiring or training practices, and 32% trained their employees in AI." },
        { type: 'h2', text: "What we take from it" },
        { type: 'p', text: "If you run a small organization outside those three sectors, we do not advise adopting AI as a matter of principle. Start by finding the repetitive reading or writing task that takes up the most hours. Estimate what automating it would save, then what it would cost, including the privacy work. If the gain is not clear, wait. In 2026, 80.8% of Canadian businesses do not use AI, and that is a defensible choice." },
        { type: 'p', text: "This is the calculation we do in our automation and AI diagnosis. It can conclude that nothing should be automated." },
      ],
      fr: [
        { type: 'p', text: "Au deuxième trimestre de 2026, 19,2 % des entreprises canadiennes ont utilisé l'intelligence artificielle pour produire des biens ou fournir des services. Elles étaient 6,1 % deux ans plus tôt et 12,2 % en 2025. La proportion a triplé en deux ans et elle continue d'augmenter au même rythme." },
        { type: 'stat', big: '19,2 %', caption: "des entreprises canadiennes ont utilisé l'IA au 2ᵉ trimestre de 2026, contre 6,1 % au 2ᵉ trimestre de 2024. Statistique Canada, enquête auprès de 9 251 répondants, avril et mai 2026." },
        { type: 'h2', text: "Les petites entreprises ne sont pas les plus en retard" },
        { type: 'p', text: "On s'attend à ce que les grandes entreprises soient en avance, et c'est en partie vrai : 27,8 % des entreprises de 100 employés ou plus utilisent l'IA. Les plus petites, celles d'une à quatre personnes, sont toutefois à 19,9 %, ce qui les place au-dessus de la moyenne nationale et au-dessus de la tranche de 5 à 19 employés. Le taux le plus faible se trouve chez les entreprises de 5 à 19 employés." },
        { type: 'p', text: "L'écart le plus grand est géographique. Le taux est de 21,0 % chez les entreprises urbaines et de 9,9 % chez les entreprises rurales, soit plus du double, dans le même pays et avec les mêmes règles." },
        { type: 'h2', text: "Trois secteurs concentrent l'adoption" },
        { type: 'p', text: "L'industrie de l'information et l'industrie culturelle arrivent en tête avec 42,3 %. Viennent ensuite la finance et les assurances (40,4 %), puis les services professionnels, scientifiques et techniques (32,4 %). Ailleurs, les taux baissent vite. Si votre secteur ne fait pas partie de ces trois, vous êtes dans la même situation que la plupart de vos concurrents." },
        { type: 'h2', text: "À quoi sert l'IA dans ces entreprises" },
        { type: 'p', text: "Les usages les plus fréquents sont l'analyse de données (36,6 %), l'analyse de texte (34,5 %) et les agents virtuels ou robots conversationnels (28,2 %). Dans la plupart des cas, il s'agit de lire et de résumer plus vite. Il est rarement question de laisser un système décider ou de remplacer une équipe." },
        { type: 'h2', text: "Pourquoi certaines entreprises attendent" },
        { type: 'p', text: "L'obstacle cité le plus souvent est la cybersécurité et la protection des renseignements personnels : 13,4 % des entreprises le mentionnent, contre 10,6 % pour le coût. Cette prudence se comprend. Une petite entreprise qui gère des dossiers de clients et qui ne sait pas où vont ses données a raison d'attendre." },
        { type: 'p', text: "Adopter l'IA change aussi le fonctionnement d'une entreprise : 44,4 % de celles qui l'utilisent ont modifié leurs pratiques d'embauche ou de formation, et 32 % ont formé leurs employés à l'IA." },
        { type: 'h2', text: "Ce que nous en retenons" },
        { type: 'p', text: "Si vous dirigez une petite organisation en dehors de ces trois secteurs, nous ne vous conseillons pas d'adopter l'IA par principe. Repérez d'abord la tâche répétitive de lecture ou de rédaction qui vous prend le plus d'heures. Estimez ce que son automatisation vous ferait gagner, puis ce qu'elle coûterait, y compris le travail lié à la confidentialité. Si le gain n'est pas net, attendez. En 2026, 80,8 % des entreprises canadiennes n'utilisent pas l'IA, et ce choix se défend." },
        { type: 'p', text: "C'est le calcul que nous faisons dans notre diagnostic d'automatisation et d'IA. Il peut conclure qu'il ne faut rien automatiser." },
      ],
    },
    sources: [
      {
        title: {
          en: "Statistics Canada: Analysis of the use of artificial intelligence by businesses in Canada, second quarter of 2026",
          fr: "Statistique Canada : Analyse de l'utilisation de l'intelligence artificielle par les entreprises au Canada, deuxième trimestre de 2026",
        },
        url: 'https://www150.statcan.gc.ca/n1/pub/11-621-m/11-621-m2026010-fra.htm',
      },
      {
        title: {
          en: "Statistics Canada: Same series, second quarter of 2025 (comparison point)",
          fr: "Statistique Canada : Même série, deuxième trimestre de 2025 (point de comparaison)",
        },
        url: 'https://www150.statcan.gc.ca/n1/pub/11-621-m/11-621-m2025008-fra.htm',
      },
      {
        title: {
          en: "Statistics Canada: AI adoption and productivity in Canadian businesses",
          fr: "Statistique Canada : Adoption de l'intelligence artificielle et productivité dans les entreprises canadiennes",
        },
        url: 'https://www150.statcan.gc.ca/n1/pub/36-28-0001/2026004/article/00002-fra.htm',
      },
    ],
  },
  {
    slug: 'visibilite-web-pme',
    date: '2026-12-17',
    status: 'published',
    seoTitle: {
      fr: "Page Facebook ou site web : ce qu'une PME y perd",
      en: "Facebook page or website: what a small business loses",
    },
    seoDesc: {
      fr: "En 2021, 78 % des entreprises canadiennes avaient un site Web et 61 % des comptes de médias sociaux. Ce qu'une page Facebook seule ne vous donne pas.",
      en: "In 2021, 78% of Canadian businesses had a website and 61% had social media accounts. What a Facebook page on its own does not give you.",
    },
    colour: 'var(--indigo)',
    gradient: 'linear-gradient(120deg,var(--indigo),var(--coral))',
    category: { en: 'Online visibility', fr: 'Visibilité en ligne' },
    title: {
      en: "Why a Facebook page does not replace a website",
      fr: "Pourquoi une page Facebook ne remplace pas un site web",
    },
    excerpt: {
      en: "What a small business loses when its only address online belongs to someone else, and the simplest site that does the job.",
      fr: "Ce qu'une PME perd quand sa seule adresse en ligne appartient à quelqu'un d'autre, et le site le plus simple qui suffit.",
    },
    body: {
      en: [
        { type: 'p', text: "On October 4, 2021, Facebook, Instagram, WhatsApp and Messenger stopped responding for about six hours, all over the world. The company put the outage down to a configuration change on its backbone routers. A shop whose only online address was its Facebook page spent those six hours with no storefront, no inbox and no way of telling its customers." },
        { type: 'p', text: "An outage that size is rare, and we would not use it to scare anyone. It is simply a reminder of something easy to forget: the page lives at Meta, not at your place." },
        { type: 'h2', text: "The Facebook page earns its keep, so keep it" },
        { type: 'p', text: "It is free, you can set it up in an evening, and your customers already spend time there. For posting holiday hours or showing today's special, nothing is quicker. Canadian businesses know it: in 2021, 61% of them had social media accounts, according to Statistics Canada." },
        { type: 'p', text: "The same survey found that 78% had a business website. So most of them are not choosing one over the other. They have both, and each does a different job." },
        { type: 'stat', big: "78%", caption: "of Canadian businesses had a website in 2021, and 61% had social media accounts. Statistics Canada, Digital Technology and Internet Use, 2021." },
        { type: 'h2', text: "What slips out of your hands on a page" },
        { type: 'p', text: "On a page, the platform decides who sees each of your posts. It also sets the layout, and it can change that layout overnight. If your account is suspended by mistake or hacked, you fill in a form and you wait." },
        { type: 'p', text: "Your followers are not a customer list either. You cannot leave with their email addresses. The day you walk away from the platform, or the day it walks away from you, you start again from nothing." },
        { type: 'p', text: "Then there are the people with no account. They often hit a prompt to log in before they have read your phone number, and some of them turn back." },
        { type: 'h2', text: "What customers say about it" },
        { type: 'p', text: "The Canadian Internet Registration Authority (CIRA) has Canadians surveyed every year. In its 2026 report, 61% say a website makes a business more credible and 59% say they are more likely to deal with a company that has one. One in three, 34%, say they do not trust a business without one." },
        { type: 'p', text: "One caveat, to be fair: CIRA runs the .CA domain and so has a stake in businesses opening websites. The article we read does not give the sample size either. We take the order of magnitude from it, not the decimal point." },
        { type: 'h2', text: "The simplest site that does the job" },
        { type: 'p', text: "You do not need forty pages. You need a domain name of your own and a few pages that answer the questions people ask you on the phone: what you do, for whom, in which area, at what price when you can say, and how to reach you. Add an email address on the same name. In our view it looks more serious than a free one." },
        { type: 'p', text: "Above all, check that it reads well on a phone. In 2021, only 59% of Canadian businesses with a website had adapted it for mobile devices. Yet a phone is often where people look up an address or a number." },
        { type: 'p', text: "After that, the Facebook page carries on with the day-to-day. It points to the site for everything that has to stay put: your services, your contact details, your prices." },
        { type: 'h2', text: "What we take from it" },
        { type: 'p', text: "If customers find you by word of mouth and the page is enough for you today, there is no rush. A site is then an insurance policy, and you buy insurance before the accident, calmly. If you are after customers who do not know you yet, it is the first job to start, because those people come through a search engine and not through your news feed." },
        { type: 'p', text: "North American Technologies and AI Solutions Inc. (NATAIS) is based in Oshawa and builds this kind of site. So we have a stake in telling you all this. The figures come from Statistics Canada and CIRA, and the links are below so you can check them." },
      ],
      fr: [
        { type: 'p', text: "Le 4 octobre 2021, Facebook, Instagram, WhatsApp et Messenger ont cessé de répondre pendant environ six heures, partout dans le monde. L'entreprise a expliqué la panne par une modification de configuration sur ses routeurs dorsaux. Un commerce qui n'avait que sa page Facebook comme adresse en ligne a passé ces six heures sans vitrine, sans messagerie et sans moyen de prévenir ses clients." },
        { type: 'p', text: "Une panne de cette taille est rare et nous ne nous en servirions pas pour faire peur. Elle rappelle simplement une chose qu'on oublie vite : la page est chez Meta, elle n'est pas chez vous." },
        { type: 'h2', text: "La page Facebook rend service, gardez-la" },
        { type: 'p', text: "Elle est gratuite, elle se crée en une soirée et vos clients y passent déjà du temps. Pour annoncer un horaire des Fêtes ou montrer le plat du jour, on ne fait pas plus rapide. Les entreprises canadiennes l'ont bien compris : en 2021, 61 % d'entre elles avaient des comptes de médias sociaux, selon Statistique Canada." },
        { type: 'p', text: "La même enquête indique que 78 % avaient un site Web d'entreprise. La plupart ne choisissent donc pas entre les deux. Elles ont les deux, et chacun fait un travail différent." },
        { type: 'stat', big: "78 %", caption: "des entreprises canadiennes avaient un site Web en 2021, et 61 % des comptes de médias sociaux. Statistique Canada, Technologie numérique et utilisation d'Internet, 2021." },
        { type: 'h2', text: "Ce qui vous échappe sur une page" },
        { type: 'p', text: "Sur une page, c'est la plateforme qui décide à qui elle montre chacune de vos publications. C'est elle aussi qui fixe la présentation, et elle peut la changer du jour au lendemain. Si votre compte est suspendu par erreur ou piraté, vous remplissez un formulaire et vous attendez." },
        { type: 'p', text: "Vos abonnés, eux, ne forment pas une liste de clients. Vous ne pouvez pas repartir avec leurs adresses courriel. Le jour où vous quittez la plateforme, ou le jour où elle vous quitte, vous recommencez à zéro." },
        { type: 'p', text: "Il y a aussi les gens qui n'ont pas de compte. Ils tombent souvent sur une invitation à se connecter avant d'avoir lu votre numéro de téléphone, et une partie d'entre eux rebrousse chemin." },
        { type: 'h2', text: "Ce qu'en disent les clients" },
        { type: 'p', text: "L'Autorité canadienne pour les enregistrements Internet (CIRA) fait sonder les Canadiens chaque année. Dans son rapport de 2026, 61 % disent qu'un site Web rend une entreprise plus crédible et 59 % se disent plus enclins à faire affaire avec une entreprise qui en a un. Un sur trois, 34 %, dit ne pas faire confiance à une entreprise qui n'en a pas." },
        { type: 'p', text: "Un bémol, par honnêteté : CIRA gère les noms de domaine en .CA et a donc intérêt à ce que les entreprises ouvrent des sites. L'article que nous avons lu ne précise pas non plus la taille de l'échantillon. Nous en retenons l'ordre de grandeur, pas la décimale." },
        { type: 'h2', text: "Le site le plus simple qui suffit" },
        { type: 'p', text: "Vous n'avez pas besoin de quarante pages. Il faut un nom de domaine à votre nom et quelques pages qui répondent aux questions qu'on vous pose au téléphone : ce que vous faites, pour qui, dans quel secteur, à quel prix quand c'est possible, et comment vous joindre. Ajoutez une adresse courriel au même nom. À notre avis, elle fait plus sérieux qu'une adresse gratuite." },
        { type: 'p', text: "Vérifiez surtout que le tout se lit bien sur un téléphone. En 2021, 59 % seulement des entreprises canadiennes qui avaient un site l'avaient adapté aux appareils mobiles. C'est pourtant souvent sur un téléphone qu'on cherche une adresse ou un numéro." },
        { type: 'p', text: "La page Facebook continue ensuite son travail d'animation. Elle renvoie vers le site pour tout ce qui doit rester : vos services, vos coordonnées, vos tarifs." },
        { type: 'h2', text: "Ce que nous en retenons" },
        { type: 'p', text: "Si vos clients vous trouvent par le bouche-à-oreille et que la page vous suffit aujourd'hui, rien ne presse. Un site est alors une assurance, et une assurance se prend avant le sinistre, sans panique. Si au contraire vous cherchez des clients qui ne vous connaissent pas encore, c'est le premier chantier à ouvrir, parce que ces gens-là passent par un moteur de recherche et non par votre fil d'actualité." },
        { type: 'p', text: "North American Technologies and AI Solutions Inc. (NATAIS) est établie à Oshawa et construit ce genre de site. Nous avons donc un intérêt à vous dire tout cela. Les chiffres, eux, viennent de Statistique Canada et de CIRA, et les liens sont plus bas pour que vous puissiez les vérifier." },
      ],
    },
    sources: [
      {
        title: {
          en: "Statistics Canada: The Daily, Digital Technology and Internet Use, 2021",
          fr: "Statistique Canada : Le Quotidien, Technologie numérique et utilisation d'Internet, 2021",
        },
        url: 'https://www150.statcan.gc.ca/n1/daily-quotidien/220913/dq220913b-fra.htm',
      },
      {
        title: {
          en: "CIRA: Buy Canadian movement alive and well online (2026 Canadian Internet Trends)",
          fr: "CIRA : Buy Canadian movement alive and well online (rapport Canadian Internet Trends 2026, en anglais)",
        },
        url: 'https://www.cira.ca/en/resources/news/state-of-internet/buy-canadian-movement-alive-and-well-online/',
      },
      {
        title: {
          en: "Meta Engineering: Update about the October 4th outage",
          fr: "Meta Engineering : Update about the October 4th outage (en anglais)",
        },
        url: 'https://engineering.fb.com/2021/10/04/networking-traffic/outage/',
      },
      {
        title: {
          en: "NetBlocks: Facebook, WhatsApp, Instagram and Messenger down globally in extended service outage",
          fr: "NetBlocks : panne mondiale prolongée de Facebook, WhatsApp, Instagram et Messenger (en anglais)",
        },
        url: 'https://netblocks.org/reports/facebook-whatsapp-instagram-messenger-down-globally-in-extended-service-outage-JA6pPkyQ',
      },
    ],
  },
  {
    slug: 'automatiser-quoi-dabord',
    date: '2026-09-12',
    status: 'scheduled',
    colour: 'var(--teal)',
    gradient: 'linear-gradient(120deg,var(--teal),var(--gold))',
    category: { en: 'AI & automation', fr: 'IA et automatisation' },
    title: {
      en: 'The four tasks worth automating first in a small organization',
      fr: 'Les quatre tâches à automatiser en premier dans une petite organisation',
    },
    excerpt: {
      en: "We also cover three tasks that look easy to automate and are not, and a way to estimate the gain before you decide.",
      fr: "Nous parlons aussi de trois tâches qui semblent faciles à automatiser et ne le sont pas, et d'une façon d'estimer le gain avant de décider.",
    },
  },
  {
    slug: 'donnees-de-trajet',
    date: '2026-09-13',
    status: 'scheduled',
    colour: 'var(--coral)',
    gradient: 'linear-gradient(120deg,var(--coral),var(--indigo))',
    category: { en: 'Privacy', fr: 'Confidentialité' },
    title: {
      en: 'What an employer may and may not know about how staff get to work',
      fr: "Ce qu'un employeur peut et ne peut pas savoir des trajets de son personnel",
    },
    excerpt: {
      en: "Commuting data is personal information. How to design a product that helps the employer without exposing the employee.",
      fr: "Les données de trajet sont des renseignements personnels. Comment concevoir un produit utile à l'employeur sans exposer l'employé.",
    },
  },
  {
    slug: 'cout-reel-application',
    date: '2026-09-14',
    status: 'scheduled',
    colour: 'var(--indigo)',
    gradient: 'linear-gradient(120deg,var(--indigo),var(--teal))',
    category: { en: 'Building software', fr: 'Construire un logiciel' },
    title: {
      en: "What a custom application costs, line by line",
      fr: "Ce que coûte une application sur mesure, ligne par ligne",
    },
    excerpt: {
      en: "Hosting, database, email, user accounts, domain name and maintenance: the recurring costs that are rarely quoted at the start.",
      fr: "Hébergement, base de données, courriel, comptes d'utilisateurs, nom de domaine et maintenance : les frais récurrents qu'on chiffre rarement au départ.",
    },
  },
  {
    slug: 'francophonie-numerique-ontario',
    date: '2026-09-15',
    status: 'scheduled',
    colour: 'var(--gold)',
    gradient: 'linear-gradient(120deg,var(--gold),var(--teal))',
    category: { en: 'Ontario', fr: 'Ontario' },
    title: {
      en: "Serving Ontario's francophone minority online takes more than translation",
      fr: "Servir la minorité francophone de l'Ontario en ligne demande plus qu'une traduction",
    },
    excerpt: {
      en: "What bilingual means for a product, and why a half-translated interface loses the users it was built for.",
      fr: "Ce que « bilingue » veut dire pour un produit, et pourquoi une interface à moitié traduite perd les utilisateurs qu'elle visait.",
    },
  },
];

export const publishedPosts = () => posts.filter((p) => p.status === 'published');
const byDateDesc = (a: Post, b: Post) => (a.date < b.date ? 1 : -1);
export const publishedPostsSorted = () => publishedPosts().sort(byDateDesc);
// Articles publiés d'abord, du plus récent au plus ancien ; les articles à paraître ensuite.
export const allPostsSorted = () => [
  ...publishedPostsSorted(),
  ...posts.filter((p) => p.status !== 'published').sort(byDateDesc),
];
export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

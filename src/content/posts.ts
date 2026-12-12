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
    date: '2026-09-10',
    status: 'scheduled',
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

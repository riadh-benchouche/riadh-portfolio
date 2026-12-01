import type { Dictionary } from './types'

/**
 * French translation of the existing copy. This is a translation, not a
 * rewrite: the message is the same, only the language changes.
 */
export const fr: Dictionary = {
  nav: {
    home: 'Accueil',
    about: 'À propos',
    resume: 'CV',
    projects: 'Projets',
    blog: 'Blog',
    openMenu: 'Ouvrir le menu principal',
    switchLocale: 'English',
  },

  home: {
    metaTitle: 'Développeur Web Full Stack',
    metaDescription:
      'Développeur web full stack spécialisé en Next.js, Node.js et Laravel. Je crée des applications performantes et évolutives. Découvrez mon expertise pour transformer vos idées en solutions robustes.',
    heroTitle: 'Construire chaque solution.',
    heroLede:
      'Spécialisé dans les technologies modernes comme Next.js, Node.js et Laravel, pour créer des applications évolutives et performantes.',
    heroAction: 'Découvrir mon travail',
    workSubheading: 'Expérience professionnelle',
    workHeading: 'Mon parcours dans le développement web et la technologie.',
    cards: [
      {
        eyebrow: 'Parcours professionnel',
        title: 'Les entreprises avec lesquelles j’ai travaillé',
        description:
          'Tout au long de mon parcours, j’ai eu la chance de travailler avec des entreprises remarquables qui ont façonné mon expertise en développement web et en technologie. Chaque expérience a contribué à ma progression en tant que développeur.',
      },
      {
        eyebrow: 'Apprentissage',
        title: 'Apprendre en continu',
        description:
          'Chaque étape de mon parcours a consisté à élargir mes compétences et mes connaissances dans un paysage technologique en perpétuelle évolution.',
      },
      {
        eyebrow: 'Passion du code',
        title: 'Le code au cœur',
        description:
          'Derrière chaque frappe au clavier se cache une passion pour la construction de solutions numériques. Mon goût du code est le moteur de chacun de mes projets, là où l’innovation et la précision se rejoignent.',
      },
      {
        eyebrow: 'Outils de développement',
        title: 'Les outils du métier',
        description:
          'Un développeur ne vaut que par ses outils. Je travaille avec un ensemble de technologies robuste et polyvalent pour concevoir des applications performantes, des frameworks back-end aux bibliothèques front-end.',
      },
      {
        eyebrow: 'Portée internationale',
        title: 'Atteindre de nouveaux horizons',
        description:
          'Comme la technologie dépasse les frontières, mon travail aussi. Mes projets ont touché différents coins du monde, reflétant la capacité du web à relier les gens partout.',
      },
    ],
  },

  featured: {
    subheading: 'Explorer',
    heading: 'Découvrez les articles à la une.',
    lede: 'Rejoignez une communauté de développeurs qui construisent l’avenir avec Next.js et les technologies modernes.',
    action: 'Voir plus d’articles',
    scrollTo: 'Aller à l’article {slug}',
  },

  footer: {
    ctaSubheading: 'Travaillons ensemble',
    ctaTitleLine1: 'Prêt à donner vie à vos idées ?',
    ctaTitleLine2: 'Construisons quelque chose de remarquable.',
    ctaLede:
      'Que vous ayez un projet en tête ou simplement envie d’échanger, n’hésitez pas à me contacter.',
    ctaAction: 'Me contacter',
    github: 'Voir mon profil GitHub',
    linkedin: 'Voir mon profil LinkedIn',
    rights: 'Tous droits réservés.',
  },
}

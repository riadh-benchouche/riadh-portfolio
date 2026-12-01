export interface BentoCardCopy {
  eyebrow: string
  title: string
  description: string
}

export interface Dictionary {
  nav: {
    home: string
    about: string
    resume: string
    projects: string
    blog: string
    openMenu: string
    /** Label of the link that switches to the other locale. */
    switchLocale: string
  }

  home: {
    metaTitle: string
    metaDescription: string
    heroTitle: string
    heroLede: string
    heroAction: string
    workSubheading: string
    workHeading: string
    cards: BentoCardCopy[]
  }

  featured: {
    subheading: string
    heading: string
    lede: string
    action: string
    /** `{slug}` is replaced with the post slug. */
    scrollTo: string
  }

  footer: {
    ctaSubheading: string
    ctaTitleLine1: string
    ctaTitleLine2: string
    ctaLede: string
    ctaAction: string
    github: string
    linkedin: string
    rights: string
  }
}

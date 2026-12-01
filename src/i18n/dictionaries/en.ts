import type { Dictionary } from './types'

/** The existing site copy, unchanged. This file is the translation source. */
export const en: Dictionary = {
  nav: {
    home: 'Home',
    about: 'About',
    resume: 'Resume',
    projects: 'Projects',
    blog: 'Blog',
    openMenu: 'Open main menu',
    switchLocale: 'Français',
  },

  home: {
    metaTitle: 'Fullstack Web Developer',
    metaDescription:
      'Full Stack web developer specializing in Next.js, Node.js, and Laravel. I create high-performance, scalable applications. Discover my expertise in development to turn your ideas into robust solutions.',
    heroTitle: 'Build Every Solution.',
    heroLede:
      'Specializing in modern technologies like Next.js, Node.js, and Laravel to create scalable, high-performance applications.',
    heroAction: 'Discover My Work',
    workSubheading: 'Work Experience',
    workHeading: 'My journey in web development and technology.',
    cards: [
      {
        eyebrow: 'Professional Journey',
        title: "Companies I've Worked With",
        description:
          'Throughout my career, I’ve had the opportunity to work with amazing companies that helped shape my expertise in web development and technology. Each experience has contributed to my growth as a developer.',
      },
      {
        eyebrow: 'Learning Journey',
        title: 'Continuous Learning',
        description:
          'Every step of my journey has been about expanding my skills and knowledge in the ever-evolving tech landscape.',
      },
      {
        eyebrow: 'Passion for Coding',
        title: 'Code at the Core',
        description:
          'Behind every keystroke lies a passion for building digital solutions. My love for coding is the driving force behind every project I undertake, where innovation and precision come together.',
      },
      {
        eyebrow: 'Development Tools',
        title: 'Tools of the Trade',
        description:
          'A developer is only as strong as their tools. I work with a robust and versatile set of technologies to craft high-performance applications, from backend frameworks to frontend libraries.',
      },
      {
        eyebrow: 'Global Impact',
        title: 'Reaching New Horizons',
        description:
          'As technology transcends borders, so does my work. My projects have touched various corners of the world, reflecting the power of the web to connect people globally.',
      },
    ],
  },

  featured: {
    subheading: 'Explore',
    heading: 'Discover featured articles.',
    lede: 'Join a community of developers shaping the future with Next.js and modern technologies.',
    action: 'Explore More Articles',
    scrollTo: 'Scroll to post {slug}',
  },

  footer: {
    ctaSubheading: "Let's Work Together",
    ctaTitleLine1: 'Ready to bring your ideas to life?',
    ctaTitleLine2: "Let's build something amazing.",
    ctaLede:
      'Whether you have a project in mind or just want to chat, feel free to reach out.',
    ctaAction: 'Contact Me',
    github: 'Visit my GitHub profile',
    linkedin: 'Visit my LinkedIn profile',
    rights: 'All Rights Reserved.',
  },
}

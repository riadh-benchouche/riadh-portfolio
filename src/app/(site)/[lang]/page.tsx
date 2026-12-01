import { BackgroundGradientAnimation } from '@/components/background-gradient-animation'
import { BentoCard } from '@/components/bento-card'
import { Button } from '@/components/button'
import { Container } from '@/components/container'
import { FeaturedPosts } from '@/components/featured-posts'
import { Footer } from '@/components/footer'
import { GlowingStarsBackgroundCard } from '@/components/glowing-stars'
import { Keyboard } from '@/components/keyboard'
import { LogoCluster } from '@/components/logo-cluster'
import { LogoTimeline } from '@/components/logo-timeline'
import { Map } from '@/components/map'
import { Navbar } from '@/components/navbar'
import { Heading, Subheading } from '@/components/text'
import { siteUrl, toLocale, type Locale } from '@/i18n/config'
import { getDictionary, type Dictionary } from '@/i18n/get-dictionary'
import type { Metadata } from 'next'

export async function generateMetadata({
  params,
}: {
  params: { lang: string }
}): Promise<Metadata> {
  const locale = toLocale(params.lang)
  const t = getDictionary(locale)

  return {
    title: t.home.metaTitle,
    description: t.home.metaDescription,
    alternates: { canonical: `${siteUrl}/${locale}` },
  }
}

function Hero({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <div className="relative">
      <BackgroundGradientAnimation />
      <Container className="relative">
        <Navbar />
        <div className="pb-28 pt-20 sm:pb-28 sm:pt-24 lg:pb-48 lg:pt-28">
          <h1 className="text-balance text-5xl/[0.9] font-medium tracking-tight text-gray-950 sm:text-7xl/[0.8] md:text-8xl/[0.8]">
            {t.home.heroTitle}
          </h1>
          <p className="mt-8 max-w-lg text-xl/7 font-medium text-gray-950/75 sm:text-2xl/8">
            {t.home.heroLede}
          </p>
          <div className="mt-12 flex flex-col gap-x-6 gap-y-4 sm:flex-row">
            <Button href={`/${locale}/projects`}>{t.home.heroAction}</Button>
          </div>
        </div>
      </Container>
    </div>
  )
}

function BentoSection({ t }: { t: Dictionary }) {
  // Layout stays in the component; only the words come from the
  // dictionary, in the same order as the cards below.
  const graphics = [
    {
      graphic: <LogoCluster />,
      className: 'z-10 max-lg:rounded-t-4xl lg:col-span-3 lg:rounded-tl-4xl',
    },
    {
      graphic: (
        <div className="flex items-center justify-center antialiased">
          <GlowingStarsBackgroundCard />
        </div>
      ),
      className: 'lg:col-span-3 lg:rounded-tr-4xl',
    },
    {
      graphic: (
        <div className="flex size-full pl-10 pt-10">
          <Keyboard highlighted={['LeftCommand', 'LeftShift', 'D']} />
        </div>
      ),
      className: 'lg:col-span-2 lg:rounded-bl-4xl',
    },
    {
      graphic: <LogoTimeline />,
      className: '!overflow-visible lg:col-span-2',
    },
    {
      graphic: <Map />,
      className: 'max-lg:rounded-b-4xl lg:col-span-2 lg:rounded-br-4xl',
    },
  ]

  return (
    <Container>
      <Subheading>{t.home.workSubheading}</Subheading>
      <Heading as="h3" className="mt-2 max-w-3xl">
        {t.home.workHeading}
      </Heading>

      <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-16 lg:grid-cols-6 lg:grid-rows-2">
        {t.home.cards.map((card, index) => (
          <BentoCard
            key={card.title}
            eyebrow={card.eyebrow}
            title={card.title}
            description={card.description}
            graphic={graphics[index].graphic}
            className={graphics[index].className}
          />
        ))}
      </div>
    </Container>
  )
}

export default function Home({ params }: { params: { lang: string } }) {
  const locale = toLocale(params.lang)
  const t = getDictionary(locale)

  return (
    <div className="overflow-hidden">
      <Hero locale={locale} t={t} />
      <main>
        <div className="bg-gradient-to-b from-white from-50% to-gray-100 py-32">
          <BentoSection t={t} />
        </div>
      </main>
      <FeaturedPosts />
      <Footer />
    </div>
  )
}

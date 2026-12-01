import ChatBot from '@/components/chat-bot'
import { htmlLang, locales, siteUrl, toLocale } from '@/i18n/config'
import '@/styles/tailwind.css'
import type { Metadata } from 'next'
import React from 'react'

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }))
}

const description =
  'I am Riadh Benchouche, a Full Stack web developer specializing in Next.js, Node.js, and Laravel. I create high-performance, scalable applications. Discover my expertise in development to turn your ideas into robust solutions.'

export async function generateMetadata({
  params,
}: {
  params: { lang: string }
}): Promise<Metadata> {
  const locale = toLocale(params.lang)

  return {
    metadataBase: new URL(siteUrl),
    title: {
      template: '%s | Riadh Benchouche',
      default: 'Fullstack Web Developer',
    },
    applicationName: 'Riadh Benchouche',
    authors: [{ name: 'Riadh Benchouche', url: 'https://www.riadhben.com' }],
    robots: 'follow, index',
    description,
    alternates: {
      canonical: `${siteUrl}/${locale}`,
      languages: {
        fr: `${siteUrl}/fr`,
        en: `${siteUrl}/en`,
        'x-default': `${siteUrl}/fr`,
      },
    },
    openGraph: {
      url: `${siteUrl}/${locale}`,
      siteName: 'Riadh Benchouche',
      locale: htmlLang[locale],
      title: 'Riadh Benchouche - Fullstack Web Developer',
      description,
      images: [
        {
          url: 'https://www.riadhben.com/_next/image?url=%2Fprofile.jpeg&w=828&q=75',
          width: 600,
          height: 315,
          alt: 'Riadh Benchouche - Fullstack Web Developer',
        },
      ],
    },
  }
}

export default function SiteLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: { lang: string }
}) {
  const locale = toLocale(params.lang)

  return (
    <html lang={htmlLang[locale]} suppressHydrationWarning={true}>
      <head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no"
        />
        <link
          rel="icon"
          type="image/png"
          href="/favicon/favicon-96x96.png"
          sizes="96x96"
        />
        <link rel="icon" type="image/svg+xml" href="/favicon/favicon.svg" />
        <link rel="shortcut icon" href="/favicon/favicon.ico" />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/favicon/apple-touch-icon.png"
        />
        <meta name="apple-mobile-web-app-title" content="Riadh Ben" />
        <link rel="manifest" href="/favicon/site.webmanifest" />
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/css?f%5B%5D=switzer@400,500,600,700&amp;display=swap"
        />
        <link
          rel="alternate"
          type="application/rss+xml"
          title="RSS Feed for Riadh Benchouche"
          href="/blog/feed.xml"
        />
      </head>
      <body suppressHydrationWarning={true} className="text-gray-950 antialiased">
        {children}
        <ChatBot />
      </body>
    </html>
  )
}

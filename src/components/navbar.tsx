'use client'

import { getDictionary } from '@/i18n/get-dictionary'
import { swapLocale, useLocale } from '@/i18n/use-locale'
import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
} from '@headlessui/react'
import { Bars2Icon } from '@heroicons/react/24/solid'
import { motion } from 'framer-motion'
import { usePathname } from 'next/navigation'
import React from 'react'
import { Link } from './link'
import { Logo } from './logo'
import { PlusGrid, PlusGridItem, PlusGridRow } from './plus-grid'

function useLinks() {
  const locale = useLocale()
  const t = getDictionary(locale)

  return [
    { href: `/${locale}/about`, label: t.nav.about },
    { href: `/${locale}/resume`, label: t.nav.resume },
    { href: `/${locale}/projects`, label: t.nav.projects },
    { href: `/${locale}/blog`, label: t.nav.blog },
  ]
}

function LocaleSwitch({ className = '' }: { className?: string }) {
  const locale = useLocale()
  const pathname = usePathname() ?? `/${locale}`
  const t = getDictionary(locale)
  const other = locale === 'fr' ? 'en' : 'fr'

  return (
    <Link
      href={swapLocale(pathname, other)}
      hrefLang={other}
      className={className}
    >
      {t.nav.switchLocale}
    </Link>
  )
}

function DesktopNav() {
  const links = useLinks()

  return (
    <nav className="relative hidden lg:flex">
      {links.map(({ href, label }) => (
        <PlusGridItem key={href} className="relative flex">
          <Link
            href={href}
            className="flex items-center px-4 py-3 text-base font-medium text-gray-950 bg-blend-multiply data-[hover]:bg-black/[2.5%]"
          >
            {label}
          </Link>
        </PlusGridItem>
      ))}
      <PlusGridItem className="relative flex">
        <LocaleSwitch className="flex items-center px-4 py-3 text-base font-medium text-gray-950/60 bg-blend-multiply data-[hover]:bg-black/[2.5%] data-[hover]:text-gray-950" />
      </PlusGridItem>
    </nav>
  )
}

function MobileNavButton() {
  const t = getDictionary(useLocale())

  return (
    <DisclosureButton
      className="flex size-12 items-center justify-center self-center rounded-lg data-[hover]:bg-black/5 lg:hidden"
      aria-label={t.nav.openMenu}
    >
      <Bars2Icon className="size-6" />
    </DisclosureButton>
  )
}

function MobileNav() {
  const links = useLinks()

  return (
    <DisclosurePanel className="lg:hidden">
      <div className="flex flex-col gap-6 py-4">
        {links.map(({ href, label }, linkIndex) => (
          <motion.div
            initial={{ opacity: 0, rotateX: -90 }}
            animate={{ opacity: 1, rotateX: 0 }}
            transition={{
              duration: 0.15,
              ease: 'easeInOut',
              rotateX: { duration: 0.3, delay: linkIndex * 0.1 },
            }}
            key={href}
          >
            <Link href={href} className="text-base font-medium text-gray-950">
              {label}
            </Link>
          </motion.div>
        ))}
        <LocaleSwitch className="text-base font-medium text-gray-950/60" />
      </div>
      <div className="absolute left-1/2 w-screen -translate-x-1/2">
        <div className="absolute inset-x-0 top-0 border-t border-black/5" />
        <div className="absolute inset-x-0 top-2 border-t border-black/5" />
      </div>
    </DisclosurePanel>
  )
}

export function Navbar({ banner }: { banner?: React.ReactNode }) {
  const locale = useLocale()
  const t = getDictionary(locale)

  return (
    <Disclosure as="header" className="pt-12 sm:pt-16">
      <PlusGrid>
        <PlusGridRow className="relative flex justify-between">
          <div className="relative flex gap-6">
            <PlusGridItem className="py-3">
              <Link href={`/${locale}`} title={t.nav.home}>
                <Logo />
              </Link>
            </PlusGridItem>
            {banner && (
              <div className="relative hidden items-center py-3 lg:flex">
                {banner}
              </div>
            )}
          </div>
          <DesktopNav />
          <MobileNavButton />
        </PlusGridRow>
      </PlusGrid>
      <MobileNav />
    </Disclosure>
  )
}

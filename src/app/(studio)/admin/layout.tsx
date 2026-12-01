import type { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
  robots: { index: false, follow: false },
}

/**
 * The Studio has its own document root: it ships Sanity's styling and
 * must not inherit the site's fonts, stylesheet or chat widget.
 */
export default function StudioLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  )
}

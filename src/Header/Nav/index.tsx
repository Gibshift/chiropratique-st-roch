'use client'

import React from 'react'

import type { Header as HeaderType } from '@/payload-types'

import { CMSLink } from '@/components/Link'

export const HeaderNav: React.FC<{ data: HeaderType }> = ({ data }) => {
  const navItems = data?.navItems || []

  return (
    <nav aria-label="Navigation principale" className="flex items-center gap-6 xl:gap-8">
      {navItems.map(({ link }, i) => (
        <CMSLink
          key={i}
          {...link}
          appearance="link"
          className="relative font-[var(--font-barlow-condensed)] text-[13px] font-medium uppercase leading-none tracking-[0.1em] transition text-zinc-950 hover:text-red-600 hover:no-underline focus-visible:text-red-600 after:pointer-events-none after:absolute after:inset-x-0 after:-bottom-[7px] after:h-px after:origin-left after:scale-x-0 after:bg-red-600 after:transition-transform after:duration-300 after:ease-[cubic-bezier(0.22,1,0.36,1)] hover:after:scale-x-100 focus-visible:after:scale-x-100 motion-reduce:after:transition-none"
        />
      ))}
    </nav>
  )
}
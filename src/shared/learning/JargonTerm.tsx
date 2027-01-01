import type { ReactNode } from 'react'
import { glossary, type GlossaryTerm } from './glossary'
import { useLearningMode } from './useLearningMode'

interface JargonTermProps {
  term: GlossaryTerm
  children: ReactNode
  /** Edge of the term the tooltip lines up with. Use "right" near the right side of a clipping container. */
  tooltipAlign?: 'left' | 'right'
}

export function JargonTerm({ term, children, tooltipAlign = 'left' }: JargonTermProps) {
  const { isLearningMode } = useLearningMode()
  if (!isLearningMode) return <>{children}</>
  const alignment = tooltipAlign === 'right' ? 'right-0 left-auto' : 'left-0'
  return (
    <span className="group relative cursor-help border-b border-dotted border-muted" tabIndex={0}>
      {children}
      <span
        role="tooltip"
        className={`pointer-events-none absolute ${alignment} top-[130%] z-20 hidden w-60 rounded-md border border-border bg-black p-2 text-xs normal-case leading-snug tracking-normal text-text group-hover:block group-focus:block max-sm:fixed max-sm:inset-x-4 max-sm:bottom-4 max-sm:top-auto max-sm:w-auto`}
      >
        {glossary[term]}
      </span>
    </span>
  )
}

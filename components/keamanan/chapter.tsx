import { Check, Plus } from 'lucide-react'
import type { ReactNode } from 'react'
import { Reveal } from '@/components/reveal'
import { cn } from '@/lib/utils'

type ChapterHeadingProps = {
  id: string
  eyebrow: string
  title: ReactNode
  lead?: string
  align?: 'center' | 'left'
}

export function ChapterHeading({ id, eyebrow, title, lead, align = 'center' }: ChapterHeadingProps) {
  return (
    <Reveal
      className={cn(
        'flex flex-col gap-5',
        align === 'center' ? 'items-center text-center' : 'items-start text-left',
      )}
    >
      <p className="text-base font-semibold text-link md:text-lg">{eyebrow}</p>
      <h2
        id={id}
        className="max-w-4xl font-display text-4xl font-semibold leading-[1.05] tracking-[-0.035em] text-balance md:text-7xl"
      >
        {title}
      </h2>
      {lead ? (
        <p className="max-w-2xl text-lg leading-relaxed text-silver text-pretty md:text-xl">{lead}</p>
      ) : null}
    </Reveal>
  )
}

export function CheckList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn('flex flex-col gap-3', className)}>
      {items.map((item) => (
        <li key={item} className="flex gap-3 leading-relaxed text-foreground/85">
          <Check className="mt-1 size-4 shrink-0 text-link" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export function Benefit({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('flex flex-col gap-1.5 border-t border-border pt-5', className)}>
      <p className="text-xs font-semibold tracking-wide text-link uppercase">Manfaat bagi pengguna</p>
      <p className="leading-relaxed text-foreground text-pretty">{children}</p>
    </div>
  )
}

export function Details({
  summary,
  children,
  className,
}: {
  summary: string
  children: ReactNode
  className?: string
}) {
  return (
    <details className={cn('group/details border-t border-border', className)}>
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-sm font-semibold text-foreground transition-colors hover:text-link [&::-webkit-details-marker]:hidden">
        {summary}
        <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-foreground/10 transition-transform duration-500 group-open/details:rotate-45">
          <Plus className="size-4" aria-hidden="true" />
        </span>
      </summary>
      <div className="animate-rise pb-2 text-sm">{children}</div>
    </details>
  )
}

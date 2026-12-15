import { cn } from '@/lib/utils'

type FlagProps = {
  code: string
  className?: string
  label?: string
}

export function Flag({ code, className, label }: FlagProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`https://flagcdn.com/${code.toLowerCase()}.svg`}
      alt={label ? `Bendera ${label}` : ''}
      aria-hidden={label ? undefined : true}
      width={24}
      height={18}
      loading="lazy"
      decoding="async"
      className={cn(
        'inline-block aspect-[4/3] shrink-0 rounded-[3px] object-cover ring-1 ring-border',
        className,
      )}
    />
  )
}

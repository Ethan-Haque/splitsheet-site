import { Table2 } from 'lucide-react'
import type { ChartColor, Person } from '@/lib/expense-data'
import { cn } from '@/lib/utils'

type ButtonVariant = 'primary' | 'outline' | 'ghost'
type ButtonSize = 'md' | 'lg'

const VARIANTS: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-primary-foreground hover:bg-primary/90',
  outline: 'border-foreground/80 bg-transparent hover:bg-foreground hover:text-background',
  ghost: 'hover:bg-muted',
}

const SIZES: Record<ButtonSize, string> = {
  md: 'h-9 gap-1.5 px-3 text-sm',
  lg: 'h-12 gap-2 px-6 text-[0.95rem]',
}

/** Button look for links and buttons alike; the page's CTAs are all links. */
export function buttonClass(variant: ButtonVariant = 'primary', size: ButtonSize = 'md') {
  return cn(
    'inline-flex shrink-0 select-none items-center justify-center whitespace-nowrap rounded-md border border-transparent font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0',
    VARIANTS[variant],
    SIZES[size],
  )
}

/** Same mark as the app's sign-in screen. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2', className)}>
      <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <Table2 className="size-[18px]" aria-hidden />
      </span>
      <span className="text-lg font-semibold tracking-tight">Splitsheet</span>
    </span>
  )
}

export const CHART_BG: Record<ChartColor, string> = {
  1: 'bg-chart-1',
  2: 'bg-chart-2',
  3: 'bg-chart-3',
  4: 'bg-chart-4',
  5: 'bg-chart-5',
}

const AVATAR_SIZES = {
  sm: 'size-5 text-[10px]',
  md: 'size-7 text-xs',
} as const

/** The app's member avatar: an initial on the member's palette color. */
export function Avatar({
  person,
  size = 'md',
  faded = false,
  className,
}: {
  person: Pick<Person, 'name' | 'color'>
  size?: keyof typeof AVATAR_SIZES
  faded?: boolean
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-full font-semibold text-white transition-opacity',
        CHART_BG[person.color],
        AVATAR_SIZES[size],
        faded && 'opacity-25',
        className,
      )}
      aria-hidden
    >
      {person.name.slice(0, 1).toUpperCase()}
    </span>
  )
}

/**
 * A section opens like a chapter of a ledger book: its number and label sit in
 * the left margin, where a spreadsheet keeps its row numbers, and the title
 * takes the body columns. On phones the margin folds up above the title.
 */
export function SectionHead({
  n,
  label,
  title,
  titleId,
  children,
}: {
  n: number
  label: string
  title: React.ReactNode
  titleId: string
  children?: React.ReactNode
}) {
  return (
    <div className="grid grid-cols-1 gap-x-8 gap-y-4 lg:grid-cols-12" data-reveal>
      <p className="flex items-baseline gap-3 font-mono text-xs tracking-widest text-muted-foreground uppercase lg:col-span-2 lg:flex-col lg:gap-1.5 lg:pt-3">
        <span className="text-primary">§ {String(n).padStart(2, '0')}</span>
        <span>{label}</span>
      </p>
      <div className="lg:col-span-10">
        <h2
          id={titleId}
          className="max-w-4xl text-4xl font-semibold tracking-[-0.035em] text-balance sm:text-5xl lg:text-6xl"
        >
          {title}
        </h2>
        {children && (
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">
            {children}
          </p>
        )}
      </div>
    </div>
  )
}

/**
 * One line of a ledger: a row number in the margin, then a heading and its
 * body. Layout only; any figure passed in was computed elsewhere.
 */
export function LedgerRow({
  n,
  title,
  children,
  aside,
  className,
}: {
  n: number
  title: React.ReactNode
  children: React.ReactNode
  aside?: React.ReactNode
  className?: string
}) {
  return (
    <li
      className={cn('grid grid-cols-[2.5rem_1fr_auto] gap-x-4 border-t border-border py-6', className)}
      data-reveal
    >
      <span className="pt-1 font-mono text-xs text-muted-foreground tabular-nums">
        {String(n).padStart(2, '0')}
      </span>
      <div className="min-w-0">
        <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
        <div className="mt-2 text-[0.95rem] leading-relaxed text-pretty text-muted-foreground">
          {children}
        </div>
      </div>
      {aside && <div className="pt-1 font-mono text-sm tabular-nums">{aside}</div>}
    </li>
  )
}

/** A quoted figure, set large in mono with its caption under a hairline. */
export function Figure({ value, caption }: { value: React.ReactNode; caption: React.ReactNode }) {
  return (
    <div>
      <p className="font-mono text-4xl font-medium tracking-tight tabular-nums sm:text-5xl">{value}</p>
      <p className="mt-3 border-t border-border pt-3 text-sm leading-relaxed text-muted-foreground">
        {caption}
      </p>
    </div>
  )
}

/** Window chrome around an app screenshot, so it reads as the product, not a picture. */
export function BrowserFrame({
  url,
  children,
  className,
}: {
  url: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        'overflow-hidden rounded-lg border border-foreground/15 bg-card',
        className,
      )}
    >
      <div className="flex items-center gap-3 border-b border-foreground/15 px-3 py-1.5">
        <span className="flex gap-1" aria-hidden>
          <span className="size-2 rounded-full border border-foreground/25" />
          <span className="size-2 rounded-full border border-foreground/25" />
          <span className="size-2 rounded-full border border-foreground/25" />
        </span>
        <span className="min-w-0 flex-1 truncate font-mono text-[11px] text-muted-foreground">{url}</span>
      </div>
      {children}
    </div>
  )
}

export function Container({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn('mx-auto w-full max-w-7xl px-5 sm:px-8', className)}>{children}</div>
}

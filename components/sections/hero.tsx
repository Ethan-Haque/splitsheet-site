import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { LiveSplitter } from '@/components/demo/live-splitter'
import { Container, buttonClass } from '@/components/ui/primitives'
import { APP_URL } from '@/lib/site'
import { cn } from '@/lib/utils'

const SPLIT_MODES = ['Evenly', 'By shares', 'By percentage', 'To the exact cent']

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden">
      <div
        className="ledger-lines absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
        aria-hidden
      />
      <Container className="grid grid-cols-1 gap-12 pt-12 pb-20 sm:pt-16 lg:grid-cols-12 lg:gap-10 lg:pt-20 lg:pb-28">
        <div className="lg:col-span-6 lg:pt-4">
          <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
            <span className="text-primary">§ 01</span>
            <span className="ml-3">The trip</span>
          </p>
          <h1
            id="hero-title"
            className="mt-6 text-5xl leading-[0.95] font-semibold tracking-[-0.045em] text-balance sm:text-6xl xl:text-7xl"
          >
            Every trip expense, in one shared sheet.
          </h1>

          <p className="mt-8 max-w-lg text-lg leading-relaxed text-pretty text-muted-foreground">
            Log who paid. Everyone sees the same live balances, and when the trip ends Splitsheet
            works out who pays whom in as few payments as it can.
          </p>

          <dl className="mt-10 max-w-lg border-b border-border text-sm">
            <div className="flex items-baseline gap-4 border-t border-foreground/80 py-2">
              <dt className="w-20 shrink-0 font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
                Split
              </dt>
              <dd className="flex flex-wrap gap-x-4 gap-y-1">
                {SPLIT_MODES.map((m) => (
                  <span key={m}>{m}</span>
                ))}
              </dd>
            </div>
          </dl>

          <div className="mt-10 flex flex-wrap gap-3 max-sm:flex-col">
            <a href={APP_URL} className={cn(buttonClass('primary', 'lg'), 'max-sm:w-full')}>
              Open the app
              <ArrowUpRight aria-hidden />
            </a>
            <a href="#journey" className={cn(buttonClass('outline', 'lg'), 'max-sm:w-full')}>
              See how it works
              <ArrowDown aria-hidden />
            </a>
          </div>
        </div>

        <div className="mx-auto w-full max-w-lg lg:col-span-6 lg:max-w-none">
          <LiveSplitter />
          <p className="mt-4 flex gap-3 font-mono text-xs leading-relaxed text-muted-foreground">
            <span className="text-primary" aria-hidden>
              ↳
            </span>
            <span>
              Try it: switch the taxi to <span className="text-foreground">Equal</span>, or take Casey
              off the hotel. The numbers come from the app&apos;s own code, running in your browser.
            </span>
          </p>
        </div>
      </Container>
    </section>
  )
}

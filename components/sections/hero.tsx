import { ArrowRight } from 'lucide-react'
import { LiveSplitter } from '@/components/demo/live-splitter'
import { Container, buttonClass } from '@/components/ui/primitives'
import { SIGNUP_URL } from '@/lib/site'
import { cn } from '@/lib/utils'

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden">
      <div
        className="sheet-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]"
        aria-hidden
      />
      <Container className="grid grid-cols-1 items-center gap-14 pt-14 pb-20 sm:pt-20 lg:grid-cols-[1fr_minmax(0,30rem)] lg:gap-12 lg:pt-24 lg:pb-28">
        <div className="max-lg:text-center">
          <h1
            id="hero-title"
            className="text-5xl leading-[1.02] font-semibold tracking-[-0.04em] text-balance sm:text-6xl xl:text-7xl"
          >
            Group trips, <span className="text-primary">without the money math.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground max-lg:mx-auto sm:text-xl">
            Log expenses as you go, in one sheet the whole group shares. Everyone’s balance stays
            up to date, and when the trip ends Splitsheet tells each person exactly who to pay.
          </p>

          <div className="mt-9 flex flex-wrap gap-3 max-lg:justify-center max-sm:flex-col">
            <a href={SIGNUP_URL} className={cn(buttonClass('primary', 'lg'), 'max-sm:w-full')}>
              Start a trip
              <ArrowRight aria-hidden />
            </a>
            <a href="#how-it-works" className={cn(buttonClass('outline', 'lg'), 'max-sm:w-full')}>
              See how it works
            </a>
          </div>
        </div>

        <div className="mx-auto w-full max-w-md lg:max-w-none">
          <LiveSplitter />
          <p className="mt-4 text-center text-sm text-muted-foreground">
            Change an amount or who paid. The numbers come from the app’s own code, running in your browser.
          </p>
        </div>
      </Container>
    </section>
  )
}

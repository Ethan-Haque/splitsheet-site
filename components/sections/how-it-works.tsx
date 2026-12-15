import Image from 'next/image'
import { BrowserFrame, Container, SectionHeading } from '@/components/ui/primitives'
import { cn } from '@/lib/utils'

const STEPS = [
  {
    title: 'Start a trip and invite the group',
    body: 'Name it, pick a currency, and add people by name. Share one link to invite them. Anyone you added before they signed up can claim their spot later, with everything already logged against them.',
    shot: {
      src: '/screenshots/dashboard.webp',
      alt: 'The trips dashboard: what you are owed and owe across every trip, trip cards for Amalfi Coast and Kyoto in Spring, a friends panel, and recent activity.',
      url: 'trip.ethanhaque.ca',
    },
  },
  {
    title: 'Add expenses as they happen',
    body: 'One row per expense: what it was, who paid, and who it’s for. Split it evenly, by shares, by percentage, or to the exact cent. Attach a receipt photo, or import a card statement after the fact.',
    shot: {
      src: '/screenshots/ledger.webp',
      alt: 'The Amalfi Coast trip ledger: twelve expenses from an airport transfer to a farewell dinner, each with category, payer, the people it is split between, and the amount.',
      url: 'trip.ethanhaque.ca/trips/amalfi-coast',
    },
  },
  {
    title: 'Settle up in a few payments',
    body: 'Splitsheet turns everyone’s balance into a short list of who pays whom. Add your e-Transfer address so people know where to send it, then mark each payment as it lands.',
    shot: {
      src: '/screenshots/settle-up.webp',
      alt: 'The trip overview: a balance card per traveler, spending by category, and the settle-up plan listing three payments, each with a Mark paid button.',
      url: 'trip.ethanhaque.ca/trips/amalfi-coast',
    },
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-title" className="py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow="How it works" title="From the first expense to settled up." titleId="how-title" />

        <ol className="mt-16 space-y-20 lg:mt-20 lg:space-y-28">
          {STEPS.map((s, i) => (
            <li
              key={s.title}
              className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
            >
              <div
                className={cn('lg:col-span-4', i % 2 === 1 && 'lg:order-last')}
                data-reveal
              >
                <span className="flex size-10 items-center justify-center rounded-full bg-primary text-base font-semibold text-primary-foreground">
                  {i + 1}
                </span>
                <h3 className="mt-5 text-2xl font-semibold tracking-tight text-balance sm:text-3xl">{s.title}</h3>
                <p className="mt-4 text-lg leading-relaxed text-pretty text-muted-foreground">{s.body}</p>
              </div>
              <div className="lg:col-span-8" data-reveal>
                <BrowserFrame url={s.shot.url}>
                  <Image
                    src={s.shot.src}
                    width={1600}
                    height={1000}
                    alt={s.shot.alt}
                    sizes="(min-width: 1152px) 720px, (min-width: 1024px) 62vw, 100vw"
                    className="h-auto w-full"
                  />
                </BrowserFrame>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}

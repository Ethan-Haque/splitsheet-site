import Image from 'next/image'
import { BrowserFrame, Container, LedgerRow, SectionHead } from '@/components/ui/primitives'

type Step = { title: string; body: string }

// Two chapters, each beside the screen it happens on: the ledger while the
// trip runs, then the overview when it ends. Grouping them lets each screenshot
// stick beside its own steps without any script.
const CHAPTERS: {
  steps: Step[]
  shot: { src: string; alt: string; url: string; caption: string }
}[] = [
  {
    steps: [
      {
        title: 'Start a trip',
        body: 'Name it, set the dates and currency, and optionally a budget. Add people by name; they do not need an account yet.',
      },
      {
        title: 'Invite the group',
        body: 'Send a join link. Someone added by name can claim their spot later, and every expense already logged against them comes along.',
      },
      {
        title: 'Log as you go, or import',
        body: 'One row per expense: date, category, who paid, who it covers. Attach a receipt photo, or drop in a card statement CSV; categories are guessed and duplicates flagged before anything is added.',
      },
    ],
    shot: {
      src: '/screenshots/ledger.webp',
      alt: 'The Amalfi Coast trip ledger: twelve expenses from an airport transfer to a farewell dinner, each with category, payer, the people it is split between, and the amount, totalling €5,336.75.',
      url: 'trip.ethanhaque.ca/trips/amalfi-coast',
      caption: 'The ledger. Every traveler also gets a tab of their own, with a running balance.',
    },
  },
  {
    steps: [
      {
        title: 'Balances update live',
        body: 'Edits show up for everyone viewing the trip right away, with avatars for who else has it open.',
      },
      {
        title: 'Settle up',
        body: 'Splitsheet proposes the fewest payments it can find to clear everyone. Mark each one paid as money changes hands, until everyone is squared up.',
      },
    ],
    shot: {
      src: '/screenshots/settle-up.webp',
      alt: 'The trip overview below the ledger: a balance card per traveler, spending by category, and the settle-up plan listing three payments, each with a Mark paid button.',
      url: 'trip.ethanhaque.ca/trips/amalfi-coast',
      caption: 'The overview: balances, spending by category, and the settle-up plan.',
    },
  },
]

// Step numbers run on across chapters: 01–03, then 04–05.
const FIRST_STEP = CHAPTERS.map((_, i) =>
  CHAPTERS.slice(0, i).reduce((count, c) => count + c.steps.length, 1),
)

export function Journey() {
  return (
    <section id="journey" aria-labelledby="journey-title" className="border-t border-foreground/15 py-20 sm:py-28">
      <Container>
        <SectionHead n={2} label="How it works" title="From the first expense to settling up." titleId="journey-title">
          The trip is the sheet. Add a row, pick who it covers, and every balance on every screen
          updates, including on your friends&apos; phones.
        </SectionHead>

        <div className="mt-16 space-y-20 lg:mt-20 lg:space-y-28">
          {CHAPTERS.map((chapter, i) => (
            <div key={chapter.shot.src} className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-x-8">
              <ol className="border-b border-border lg:col-span-4 lg:col-start-3" start={FIRST_STEP[i]}>
                {chapter.steps.map((step, j) => (
                  <LedgerRow key={step.title} n={FIRST_STEP[i] + j} title={step.title}>
                    {step.body}
                  </LedgerRow>
                ))}
              </ol>
              <figure className="lg:sticky lg:top-24 lg:col-span-6 lg:self-start" data-reveal>
                <BrowserFrame url={chapter.shot.url}>
                  <Image
                    src={chapter.shot.src}
                    width={1600}
                    height={1000}
                    alt={chapter.shot.alt}
                    className="h-auto w-full"
                    priority={i === 0}
                  />
                </BrowserFrame>
                <figcaption className="mt-3 flex gap-3 font-mono text-xs leading-relaxed text-muted-foreground">
                  <span className="text-primary" aria-hidden>
                    Fig. {i + 1}
                  </span>
                  {chapter.shot.caption}
                </figcaption>
              </figure>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

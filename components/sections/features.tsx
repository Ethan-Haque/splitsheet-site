import {
  ArrowLeftRight,
  BellRing,
  Camera,
  Divide,
  FileUp,
  Globe,
  History,
  Link2,
  Radio,
  ReceiptText,
  ShieldCheck,
  Wallet,
  type LucideIcon,
} from 'lucide-react'
import { Container, SectionHeading } from '@/components/ui/primitives'
import { CURRENCY_COUNT } from '@/lib/site'

type Feature = { icon: LucideIcon; title: string; body: string }

// Grouped by the job a traveler is doing, not by screen, so a visitor can find
// the one thing they were worried about.
const GROUPS: { name: string; features: Feature[] }[] = [
  {
    name: 'Split it fairly',
    features: [
      {
        icon: Divide,
        title: 'Four ways to split',
        body: 'Evenly, by shares, by percentage, or exact amounts, rounded to the cent the same way on every device.',
      },
      {
        icon: ReceiptText,
        title: 'Itemized bills',
        body: 'Give each line to whoever had it. Tax and tip are spread by what each person ordered.',
      },
      {
        icon: ArrowLeftRight,
        title: 'One-off charges',
        body: 'Log a charge directly from one person to another, outside the shared expenses.',
      },
    ],
  },
  {
    name: 'Currencies and receipts',
    features: [
      {
        icon: Globe,
        title: `${CURRENCY_COUNT} currencies`,
        body: 'An expense paid in another currency converts at that day’s ECB rate, and the original amount stays on the row.',
      },
      {
        icon: Camera,
        title: 'Receipt photos',
        body: 'Attach a photo of the receipt to any expense, so there’s no arguing about what it was.',
      },
      {
        icon: FileUp,
        title: 'Statement import',
        body: 'Upload a card statement CSV. Categories are guessed and duplicates flagged before anything is added.',
      },
    ],
  },
  {
    name: 'Better together',
    features: [
      {
        icon: Radio,
        title: 'Live for everyone',
        body: 'Changes show up for everyone with the trip open, and you can see who else is viewing.',
      },
      {
        icon: Link2,
        title: 'Add people before they sign up',
        body: 'Add friends by name. When they join, a claim link hands them everything already logged against them.',
      },
      {
        icon: ShieldCheck,
        title: 'Owners, editors, viewers',
        body: 'Each trip has owner, editor, and viewer roles.',
      },
    ],
  },
  {
    name: 'Getting paid back',
    features: [
      {
        icon: Wallet,
        title: 'Pay details',
        body: 'Add an e-Transfer address to settle-up rows so people know where to send money.',
      },
      {
        icon: BellRing,
        title: 'Email reminders',
        body: 'Once-a-day email reminders to people who still owe you.',
      },
      {
        icon: History,
        title: 'History and undo',
        body: 'Every change is kept in the trip’s history. Undo a mistake or restore an earlier version.',
      },
    ],
  },
]

const ALSO = [
  'Trip and category budgets',
  'Spending by category and person',
  'Comments on expenses',
  'CSV export',
  'Works offline',
  'Install it like an app',
  'Light and dark themes',
]

export function Features() {
  return (
    <section id="features" aria-labelledby="features-title" className="border-t border-border bg-muted/50 py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow="Features" title="What’s in it." titleId="features-title" />

        <div className="mt-16 grid gap-x-8 gap-y-14 md:grid-cols-2">
          {GROUPS.map((g) => (
            <div key={g.name} data-reveal>
              <h3 className="text-sm font-semibold tracking-wide text-muted-foreground uppercase">{g.name}</h3>
              <ul className="mt-5 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
                {g.features.map((f) => (
                  <li key={f.title} className="flex gap-4 p-5">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                      <f.icon className="size-5" aria-hidden />
                    </span>
                    <div>
                      <h4 className="font-semibold tracking-tight">{f.title}</h4>
                      <p className="mt-1 text-[0.95rem] leading-relaxed text-pretty text-muted-foreground">{f.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 text-center" data-reveal>
          <h3 className="text-sm font-semibold tracking-wide text-muted-foreground uppercase">And also</h3>
          <ul className="mx-auto mt-4 flex max-w-3xl flex-wrap justify-center gap-2">
            {ALSO.map((a) => (
              <li key={a} className="rounded-full border border-border bg-card px-3.5 py-1.5 text-sm">
                {a}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}

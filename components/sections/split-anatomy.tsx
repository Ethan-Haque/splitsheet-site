import { ArrowRight } from 'lucide-react'
import { Avatar, Container, SectionHead } from '@/components/ui/primitives'
import { DEMO_SEED, GREEDY_CASE, GREEDY_OPTIMAL, splitAnatomy } from '@/lib/demo'
import { computeSettlements, formatMoney, personById } from '@/lib/expense-data'
import { cn } from '@/lib/utils'

// Everything on this section is computed at build time by the vendored math,
// so the static HTML ships numbers the app itself produced.

const taxi = DEMO_SEED.expenses.find((e) => e.splitMode === 'shares')!
const rows = splitAnatomy(taxi)

const greedy = computeSettlements(GREEDY_CASE)

const COLUMNS = ['Person', 'Exact ¢', 'Floor', 'Leftover', 'Charged']

const cell = 'px-2 py-3 text-right sm:px-3'

export function SplitAnatomy() {
  return (
    <section id="math" aria-labelledby="math-title" className="border-t border-foreground/15 bg-card py-20 sm:py-28">
      <Container>
        <SectionHead n={3} label="The math" title="Where does the odd cent go?" titleId="math-title">
          Split $100 three ways and a naive app shows $33.33 × 3, which is $99.99. Somebody has to
          carry the extra cent, and every phone in the group has to agree on who.
        </SectionHead>

        <div className="mt-16 grid grid-cols-1 gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-x-8">
          <figure className="lg:col-span-7 lg:col-start-3" data-reveal>
            <figcaption className="flex flex-wrap items-baseline justify-between gap-2 pb-3">
              <span className="text-lg font-semibold tracking-tight">{taxi.description}</span>
              <span className="font-mono text-sm text-muted-foreground">
                {formatMoney(taxi.amount)} · shares{' '}
                {rows.map((r) => r.weight).join(' : ')}
              </span>
            </figcaption>
            <div className="overflow-x-auto border-t border-foreground/80">
              <table className="w-full min-w-[20rem] text-xs sm:min-w-[30rem] sm:text-sm">
                <thead>
                  {/* Spreadsheet column letters over the real headers: decoration,
                      so hidden from assistive tech, which reads the row below. */}
                  <tr className="font-mono text-[10px] text-muted-foreground/70" aria-hidden>
                    {COLUMNS.map((c, i) => (
                      <td key={c} className={cn('pt-2', i === 0 ? 'px-3 text-left sm:px-4' : 'px-2 text-right sm:px-3')}>
                        {String.fromCharCode(65 + i)}
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-border text-left font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
                    {COLUMNS.map((c, i) => (
                      <th
                        key={c}
                        scope="col"
                        className={cn('pt-1 pb-2.5 font-normal', i === 0 ? 'px-3 sm:px-4' : 'px-2 text-right sm:px-3')}
                      >
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="font-mono tabular-nums">
                  {rows.map((r) => {
                    const p = personById(DEMO_SEED, r.personId)!
                    return (
                      <tr key={r.personId} className={cn('border-b border-border last:border-0', r.bonusCents && 'bg-accent/50')}>
                        <th scope="row" className="px-3 py-3 text-left font-sans font-medium sm:px-4">
                          <span className="flex items-center gap-2">
                            <Avatar person={p} size="sm" />
                            {p.name}
                            <span className="font-mono text-xs font-normal text-muted-foreground">×{r.weight}</span>
                          </span>
                        </th>
                        <td className={cn(cell, 'text-muted-foreground')}>{r.exactCents.toFixed(2)}</td>
                        <td className={cell}>{r.flooredCents}</td>
                        <td className={cn(cell, r.bonusCents ? 'font-semibold text-primary' : 'text-muted-foreground')}>
                          {r.bonusCents ? '+1' : '0'}
                        </td>
                        <td className={cn(cell, 'font-semibold')}>{formatMoney(r.share)}</td>
                      </tr>
                    )
                  })}
                </tbody>
                <tfoot>
                  <tr className="rule-double font-mono tabular-nums">
                    <th scope="row" className="px-3 py-3 text-left font-sans font-medium sm:px-4">Total</th>
                    <td className={cn(cell, 'text-muted-foreground')}>
                      {rows.reduce((s, r) => s + r.exactCents, 0).toFixed(2)}
                    </td>
                    <td className={cell}>{rows.reduce((s, r) => s + r.flooredCents, 0)}</td>
                    <td className={cell}>+{rows.reduce((s, r) => s + r.bonusCents, 0)}</td>
                    <td className={cn(cell, 'font-semibold')}>
                      {formatMoney(rows.reduce((s, r) => s + r.share, 0))}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </figure>

          {/* The steps read as margin notes against the worksheet. */}
          <ol className="space-y-6 text-sm leading-relaxed lg:col-span-3 lg:border-l lg:border-border lg:pl-6" data-reveal>
            <Step n={1} title="Work in whole cents">
              {`${formatMoney(taxi.amount)} becomes ${Math.round(taxi.amount * 100)} cents. Each person’s exact share of that, by weight, is almost never a whole number.`}
            </Step>
            <Step n={2} title="Round everyone down">
              Flooring every share guarantees nobody is overcharged, and leaves a few cents unassigned.
              Here, {rows.reduce((s, r) => s + r.bonusCents, 0)}.
            </Step>
            <Step n={3} title="Hand out the leftovers by largest remainder">
              The people who lost the most to rounding get one cent each. Ties go to the lowest member
              id, so every device lands on the same cent.
            </Step>
          </ol>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-10 border-t border-border pt-14 lg:mt-28 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-4 lg:col-start-3" data-reveal>
            <h3 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
              Settling up in as few payments as it can
            </h3>
            <p className="mt-4 leading-relaxed text-pretty text-muted-foreground">
              Finding the true minimum gets slow as a group grows, so Splitsheet uses a quick rule:
              whoever owes the most pays whoever is owed the most, and repeat. It never takes more
              payments than one fewer than the number of people, but now and then it takes one more
              than strictly needed. Here is a case where it does.
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-6" data-reveal>
            <PlanCard title="Greedy plan (what ships)" count={greedy.length} transfers={greedy} />
            <PlanCard title="Optimal plan" count={GREEDY_OPTIMAL.length} transfers={GREEDY_OPTIMAL} muted />
            <p className="font-mono text-xs leading-relaxed text-muted-foreground sm:col-span-2">
              <span className="text-primary">*</span> Finding the true minimum is NP-hard. Both plans
              clear every balance; the tests check it.
            </p>
          </div>
        </div>
      </Container>
    </section>
  )
}

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <li className="flex gap-4">
      <span className="pt-0.5 font-mono text-xs text-primary tabular-nums">{String(n).padStart(2, '0')}</span>
      <div>
        <h3 className="font-semibold">{title}</h3>
        <p className="mt-1 text-muted-foreground">{children}</p>
      </div>
    </li>
  )
}

function PlanCard({
  title,
  count,
  transfers,
  muted = false,
}: {
  title: string
  count: number
  transfers: { from: string; to: string; amount: number }[]
  muted?: boolean
}) {
  return (
    <div>
      <p className="flex items-center justify-between gap-2 border-b border-foreground/80 pb-2 font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
        {title}
        <span className={cn('rounded-sm px-1.5 py-px tracking-normal normal-case', muted ? 'bg-muted' : 'bg-accent text-accent-foreground')}>
          {count} payments
        </span>
      </p>
      <ul className="divide-y divide-border border-b border-border">
        {transfers.map((t) => {
          const from = personById(GREEDY_CASE, t.from)!
          const to = personById(GREEDY_CASE, t.to)!
          return (
            <li key={`${t.from}-${t.to}`} className="flex items-center gap-2 py-2.5 text-sm">
              <Avatar person={from} size="sm" />
              <span className="flex min-w-0 flex-1 items-center gap-1">
                {from.name}
                <ArrowRight className="size-3 shrink-0 text-muted-foreground" aria-hidden />
                <span className="sr-only">pays</span>
                {to.name}
              </span>
              <span className="font-mono tabular-nums">{formatMoney(t.amount)}</span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

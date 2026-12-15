import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { ArrowUpRight } from 'lucide-react'
import { Container, Figure, SectionHead } from '@/components/ui/primitives'
import { DEMO_SEED } from '@/lib/demo'
import { balanceDirection, computeBalances, formatMoney } from '@/lib/expense-data'
import { REPOS, VENDOR_ADR_URL } from '@/lib/site'

// Read at build time, so the digest shown is the one CI actually checks the
// vendored math against, not a copy that could go stale.
const pinned = readFileSync(join(process.cwd(), 'tools/vendor.sha256'), 'utf8')
  .split('\n')
  .map((line) => line.trim().split(/\s+/))
  .find(([, file]) => file === 'lib/expense-data.ts')?.[0]

const balances = computeBalances(DEMO_SEED)

function signed(net: number) {
  const dir = balanceDirection(net)
  return `${dir === 'up' ? '+' : dir === 'down' ? '−' : ''}${formatMoney(Math.abs(net))}`
}

const [first, ...rest] = DEMO_SEED.people

export function Colophon() {
  return (
    <section id="colophon" aria-labelledby="colophon-title" className="border-t border-foreground/15 bg-card py-20 sm:py-28">
      <Container>
        <SectionHead n={5} label="Colophon" title="How this page is built." titleId="colophon-title">
          The demo at the top isn&apos;t a mock-up. It runs the same split and settle-up code as the
          app, and the build checks that it stays the same.
        </SectionHead>

        <div className="mt-16 grid grid-cols-1 gap-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-3 lg:col-start-3" data-reveal>
            <Figure
              value={pinned ? pinned.slice(0, 8) : 'sha256'}
              caption={
                <>
                  The start of the SHA-256 digest that pins{' '}
                  <code className="font-mono text-foreground">expense-data.ts</code>. The money math is
                  copied unedited from the app, and CI fails if the copy is touched.
                </>
              }
            />
          </div>
          <div className="lg:col-span-3" data-reveal>
            <Figure
              value={signed(balances[first.id] ?? 0)}
              caption={
                <>
                  {first.name}&apos;s opening balance in the demo. It, and{' '}
                  {rest.map((p) => `${p.name}'s ${signed(balances[p.id] ?? 0)}`).join(' and ')}, are
                  asserted here and against the deployed app by its smoke test.
                </>
              }
            />
          </div>
          <div className="sm:col-span-2 lg:col-span-3" data-reveal>
            <Figure
              value="3"
              caption="Pieces of the page ship JavaScript: the demo, the sheet tabs, and the reveal on scroll. Everything else, this section included, is HTML rendered at build time."
            />
          </div>
        </div>

        <div className="mt-14 grid lg:grid-cols-12 lg:gap-x-8">
          <ul className="flex flex-wrap gap-x-8 gap-y-3 font-mono text-sm lg:col-span-10 lg:col-start-3" data-reveal>
            {[
              { href: VENDOR_ADR_URL, label: 'Why the math is vendored' },
              ...[REPOS.web, REPOS.api, REPOS.site].map((r) => ({ href: r.url, label: r.name })),
            ].map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="inline-flex items-center gap-1 border-b border-foreground/30 pb-0.5 hover:border-primary hover:text-primary"
                >
                  {l.label}
                  <ArrowUpRight className="size-3.5" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}

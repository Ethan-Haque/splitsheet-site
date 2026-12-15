import { ImageResponse } from 'next/og'
import { DEMO_SEED } from '@/lib/demo'
import { computeSettlements, formatMoney, personById } from '@/lib/expense-data'

export const dynamic = 'force-static'
export const alt = 'Splitsheet: group trips, without the money math.'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

const COLORS = { 1: '#0f766e', 2: '#2563eb', 3: '#c2410c', 4: '#7c3aed', 5: '#db2777' } as const

/**
 * The share card, set like the page: the headline on warm paper, and the demo
 * trip's settle-up plan on a card beside it, computed by the vendored math.
 */
export default function OpengraphImage() {
  const transfers = computeSettlements(DEMO_SEED)
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          gap: 64,
          padding: 80,
          background: '#fbfaf7',
          // The hero's faint cell grid.
          backgroundImage:
            'linear-gradient(to right, #ece8e1 1px, transparent 1px), linear-gradient(to bottom, #ece8e1 1px, transparent 1px)',
          backgroundSize: '120px 44px',
          color: '#1c1917',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 34, fontWeight: 600 }}>
            <LogoMark />
            Splitsheet
          </div>
          <div style={{ marginTop: 40, fontSize: 68, fontWeight: 700, lineHeight: 1.05, letterSpacing: -3, display: 'flex', flexWrap: 'wrap' }}>
            Group trips, <span style={{ color: '#15803d', marginLeft: 18 }}>without the money math.</span>
          </div>
          <div style={{ marginTop: 28, fontSize: 28, color: '#68625b' }}>
            One shared sheet. Live balances. A few payments to settle up.
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            width: 420,
            padding: 28,
            borderRadius: 32,
            background: '#ffffff',
            border: '2px solid #e7e3dc',
            boxShadow: '0 24px 48px rgba(28, 25, 23, 0.10)',
          }}
        >
          <div
            style={{
              fontSize: 22,
              fontWeight: 600,
              color: '#68625b',
              paddingBottom: 8,
              display: 'flex',
            }}
          >
            To settle up
          </div>
          {transfers.map((t) => {
            const from = personById(DEMO_SEED, t.from)!
            const to = personById(DEMO_SEED, t.to)!
            return (
              <div
                key={t.from}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  fontSize: 28,
                  padding: '14px 0',
                  borderTop: '1px solid #e7e3dc',
                }}
              >
                <Dot color={COLORS[from.color]} letter={from.name[0]} />
                <span style={{ color: '#a1a1aa' }}>→</span>
                <Dot color={COLORS[to.color]} letter={to.name[0]} />
                <span style={{ flex: 1 }} />
                <span style={{ color: '#15803d', fontWeight: 600 }}>{formatMoney(t.amount)}</span>
              </div>
            )
          })}
        </div>
      </div>
    ),
    size,
  )
}

function Dot({ color, letter }: { color: string; letter: string }) {
  return (
    <div
      style={{
        width: 44,
        height: 44,
        borderRadius: 22,
        background: color,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 22,
        fontWeight: 700,
        color: 'white',
      }}
    >
      {letter}
    </div>
  )
}

/** app/icon.svg redrawn in boxes: Satori has no inline <svg> children. */
function LogoMark() {
  const line = '3px solid white'
  return (
    <div
      style={{
        width: 52,
        height: 52,
        borderRadius: 10,
        background: '#15803d',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div style={{ width: 30, height: 30, border: line, borderRadius: 4, display: 'flex', flexDirection: 'column' }}>
        <div style={{ height: 8, borderBottom: line, display: 'flex' }} />
        <div style={{ width: 8, flex: 1, borderRight: line, display: 'flex' }} />
      </div>
    </div>
  )
}

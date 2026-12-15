'use client'

import { useMemo, useReducer, useState } from 'react'
import { ArrowRight, Minus, Plus, RotateCcw, X } from 'lucide-react'
import { Avatar } from '@/components/ui/primitives'
import { DEMO_SEED, MAX_EXPENSES, MAX_WEIGHT, demoReducer, type DemoAction } from '@/lib/demo'
import {
  balanceDirection,
  computeBalances,
  computeSettlements,
  formatMoney,
  personById,
  tripTotal,
  type Expense,
  type Person,
  type TripData,
} from '@/lib/expense-data'
import { cn } from '@/lib/utils'

const heading = 'text-xs font-semibold text-muted-foreground'

/**
 * A three-person trip you can edit, with balances and the settle-up plan
 * recomputed on every change. Nothing here does arithmetic: the numbers come
 * from the app's own `computeBalances` / `computeSettlements`, vendored
 * unchanged (see tools/verify-vendor.mjs).
 */
export function LiveSplitter() {
  const [trip, dispatch] = useReducer(demoReducer, DEMO_SEED)
  const balances = useMemo(() => computeBalances(trip), [trip])
  const transfers = useMemo(() => computeSettlements(trip, balances), [trip, balances])
  const edited = trip !== DEMO_SEED

  return (
    <section
      aria-labelledby="demo-title"
      className="overflow-hidden rounded-3xl border border-border bg-card shadow-2xl shadow-stone-900/10 dark:shadow-black/50"
    >
      <header className="flex items-center gap-3 px-5 pt-5 pb-4">
        <div className="min-w-0 flex-1">
          <h2 id="demo-title" className="truncate text-lg font-semibold tracking-tight">
            {trip.name}
          </h2>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {formatMoney(tripTotal(trip))} across {trip.expenses.length}{' '}
            {trip.expenses.length === 1 ? 'expense' : 'expenses'}
          </p>
        </div>
        <div className="flex -space-x-1.5" aria-hidden>
          {trip.people.map((p) => (
            <Avatar key={p.id} person={p} className="ring-2 ring-card" />
          ))}
        </div>
      </header>

      <ul className="space-y-2 px-3" aria-label="Expenses">
        {trip.expenses.map((e) => (
          <ExpenseRow key={e.id} expense={e} trip={trip} dispatch={dispatch} />
        ))}
      </ul>

      <div className="flex items-center gap-2 px-3 pt-2 pb-3">
        <button
          type="button"
          onClick={() => dispatch({ type: 'add' })}
          disabled={trip.expenses.length >= MAX_EXPENSES}
          className="inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-sm font-medium text-primary hover:bg-accent disabled:pointer-events-none disabled:opacity-40"
        >
          <Plus className="size-4" aria-hidden />
          Add expense
        </button>
        <button
          type="button"
          onClick={() => dispatch({ type: 'reset' })}
          disabled={!edited}
          className="ml-auto inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-sm text-muted-foreground hover:bg-muted hover:text-foreground disabled:pointer-events-none disabled:opacity-0"
        >
          <RotateCcw className="size-3.5" aria-hidden />
          Reset
        </button>
      </div>

      <div className="grid gap-5 border-t border-border bg-muted/50 px-5 py-5 sm:grid-cols-2">
        <Balances trip={trip} balances={balances} />
        <SettleUp trip={trip} transfers={transfers} />
      </div>
    </section>
  )
}

function ExpenseRow({
  expense: e,
  trip,
  dispatch,
}: {
  expense: Expense
  trip: TripData
  dispatch: React.Dispatch<DemoAction>
}) {
  const payerSelectId = `${e.id}-payer`

  return (
    <li className="group rounded-2xl border border-border p-3">
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium">{e.description}</p>
          <p className="mt-0.5 flex flex-wrap items-center gap-x-1 text-xs text-muted-foreground">
            <label htmlFor={payerSelectId}>Paid by</label>
            <select
              id={payerSelectId}
              value={e.paidBy}
              onChange={(ev) => dispatch({ type: 'setPaidBy', id: e.id, personId: ev.target.value })}
              // iOS Safari zooms the page on focus for any field under 16px.
              className="rounded-md bg-transparent py-0.5 pr-1 font-semibold text-foreground outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring/60 max-sm:text-base"
            >
              {trip.people.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </p>
        </div>
        <AmountInput
          amount={e.amount}
          label={`${e.description} amount`}
          onCommit={(amount) => dispatch({ type: 'setAmount', id: e.id, amount })}
        />
        <button
          type="button"
          onClick={() => dispatch({ type: 'remove', id: e.id })}
          aria-label={`Remove ${e.description}`}
          className="-mr-1 rounded-full p-1.5 text-muted-foreground hover:bg-muted hover:text-destructive sm:opacity-0 sm:group-focus-within:opacity-100 sm:group-hover:opacity-100"
        >
          <X className="size-3.5" aria-hidden />
        </button>
      </div>

      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2">
        <div role="group" aria-label={`Who ${e.description} is split between`} className="flex items-center gap-0.5">
          {trip.people.map((p) => {
            const on = e.participants.includes(p.id)
            return (
              <button
                key={p.id}
                type="button"
                aria-pressed={on}
                aria-label={`Split with ${p.name}`}
                title={on ? `Take ${p.name} off this expense` : `Add ${p.name} to this expense`}
                onClick={() => dispatch({ type: 'toggleParticipant', id: e.id, personId: p.id })}
                className="rounded-full p-0.5 outline-none focus-visible:ring-2 focus-visible:ring-ring/60"
              >
                <Avatar person={p} faded={!on} />
              </button>
            )
          })}
        </div>

        <div role="group" aria-label={`${e.description} split mode`} className="ml-auto flex rounded-full bg-muted p-0.5 text-xs">
          {(['equal', 'shares'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              aria-pressed={e.splitMode === mode}
              onClick={() => dispatch({ type: 'setMode', id: e.id, mode })}
              className={cn(
                'rounded-full px-2.5 py-1 font-medium text-muted-foreground capitalize transition-colors',
                e.splitMode === mode && 'bg-card text-foreground shadow-sm',
              )}
            >
              {mode === 'equal' ? 'Evenly' : 'By shares'}
            </button>
          ))}
        </div>
      </div>

      {e.splitMode === 'shares' && (
        <div className="mt-2 flex flex-wrap gap-1.5">
          {e.participants.map((id) => {
            const p = personById(trip, id)
            if (!p) return null
            return (
              <WeightStepper
                key={id}
                person={p}
                weight={e.splits?.[id] ?? 1}
                onChange={(weight) => dispatch({ type: 'setWeight', id: e.id, personId: id, weight })}
              />
            )
          })}
        </div>
      )}
    </li>
  )
}

function parseAmount(text: string): number | null {
  const n = Number(text.replace(/[$,\s]/g, ''))
  return text.trim() !== '' && Number.isFinite(n) && n >= 0 ? n : null
}

/**
 * Commits on every keystroke that parses, so balances move as you type, but
 * keeps its own text so a half-typed "12." is not reformatted out from under
 * the cursor. The text is resynced when the amount changes from outside (Reset).
 */
function AmountInput({
  amount,
  label,
  onCommit,
}: {
  amount: number
  label: string
  onCommit: (amount: number) => void
}) {
  const [text, setText] = useState(amount.toFixed(2))
  const [seen, setSeen] = useState(amount)
  if (amount !== seen) {
    setSeen(amount)
    if (parseAmount(text) !== amount) setText(amount.toFixed(2))
  }

  return (
    <label className="flex h-9 w-[6.75rem] shrink-0 items-center rounded-xl bg-muted px-2.5 text-sm font-semibold tabular-nums focus-within:ring-2 focus-within:ring-ring/50 max-sm:text-base">
      <span className="text-muted-foreground" aria-hidden>
        $
      </span>
      <span className="sr-only">{label}</span>
      <input
        inputMode="decimal"
        value={text}
        onChange={(ev) => {
          setText(ev.target.value)
          const n = parseAmount(ev.target.value)
          if (n !== null) onCommit(n)
        }}
        onBlur={() => setText(amount.toFixed(2))}
        className="w-full min-w-0 bg-transparent text-right outline-none"
      />
    </label>
  )
}

function WeightStepper({
  person,
  weight,
  onChange,
}: {
  person: Person
  weight: number
  onChange: (weight: number) => void
}) {
  const btn =
    'flex size-6 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground disabled:pointer-events-none disabled:opacity-30'
  return (
    <div
      role="group"
      aria-label={`${person.name}'s shares`}
      className="flex items-center gap-1 rounded-full border border-border py-0.5 pr-0.5 pl-1"
    >
      <Avatar person={person} size="sm" />
      <button type="button" className={btn} onClick={() => onChange(weight - 1)} disabled={weight <= 1} aria-label={`Fewer shares for ${person.name}`}>
        <Minus className="size-3" aria-hidden />
      </button>
      <span className="w-3 text-center text-xs font-semibold tabular-nums" aria-live="polite">
        {weight}
      </span>
      <button type="button" className={btn} onClick={() => onChange(weight + 1)} disabled={weight >= MAX_WEIGHT} aria-label={`More shares for ${person.name}`}>
        <Plus className="size-3" aria-hidden />
      </button>
    </div>
  )
}

function Balances({ trip, balances }: { trip: TripData; balances: Record<string, number> }) {
  return (
    <div>
      <h3 className={heading}>Balances</h3>
      <ul className="mt-2.5 space-y-2">
        {trip.people.map((p) => {
          const net = balances[p.id] ?? 0
          const dir = balanceDirection(net)
          return (
            <li key={p.id} className="flex items-center gap-2">
              <Avatar person={p} size="sm" />
              <span className="flex-1 text-sm">{p.name}</span>
              <span
                className={cn(
                  'text-sm font-semibold tabular-nums',
                  dir === 'up' && 'text-primary',
                  dir === 'down' && 'text-destructive',
                  dir === 'even' && 'text-muted-foreground',
                )}
              >
                <span className="sr-only">
                  {dir === 'up' ? 'gets back ' : dir === 'down' ? 'owes ' : 'even, '}
                </span>
                <span aria-hidden>{dir === 'up' ? '+' : dir === 'down' ? '−' : ''}</span>
                {formatMoney(Math.abs(net))}
              </span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

function SettleUp({
  trip,
  transfers,
}: {
  trip: TripData
  transfers: ReturnType<typeof computeSettlements>
}) {
  return (
    <div className="max-sm:border-t max-sm:border-border max-sm:pt-5">
      <h3 className={heading}>
        To settle up{' '}
        <span className="ml-1 rounded-full bg-accent px-2 py-0.5 text-accent-foreground">
          {transfers.length} {transfers.length === 1 ? 'payment' : 'payments'}
        </span>
      </h3>
      <div aria-live="polite">
        {transfers.length === 0 ? (
          <p className="mt-2.5 text-sm text-muted-foreground">Everyone’s square. Nothing to pay.</p>
        ) : (
          <ul className="mt-2.5 space-y-2">
            {transfers.map((t) => {
              const from = personById(trip, t.from)
              const to = personById(trip, t.to)
              if (!from || !to) return null
              return (
                <li
                  key={`${t.from}-${t.to}`}
                  className="flex items-center gap-1.5 rounded-xl bg-card px-2.5 py-1.5 text-sm shadow-sm"
                >
                  <span className="truncate font-medium">{from.name}</span>
                  <ArrowRight className="size-3.5 shrink-0 text-muted-foreground" aria-hidden />
                  <span className="sr-only">pays</span>
                  <span className="min-w-0 flex-1 truncate">{to.name}</span>
                  <span className="font-semibold tabular-nums">{formatMoney(t.amount)}</span>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </div>
  )
}

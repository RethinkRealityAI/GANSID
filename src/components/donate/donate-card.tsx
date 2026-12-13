'use client';

import { useState } from 'react';

const AMOUNTS = [10, 50, 250] as const;

/**
 * Amount picker. Payment itself still happens on GANSID's current secure
 * donation form; the chosen amount is carried over for the visitor to confirm.
 */
export function DonateCard({ payUrl }: { payUrl: string }) {
  const [amount, setAmount] = useState<number | 'other'>(50);
  const [other, setOther] = useState('');
  const value = amount === 'other' ? Number(other) || 0 : amount;

  return (
    <div className="relative isolate">
      <span aria-hidden="true" className="absolute -top-10 -left-10 -z-10 size-64 rounded-full bg-red/35 blur-3xl" />
      <span aria-hidden="true" className="absolute -right-8 -bottom-10 -z-10 size-56 rounded-full bg-coral/35 blur-3xl" />
      <div className="glass rounded-[2rem] p-6 md:p-8">
        <p className="eyebrow text-red">Give once</p>
        <fieldset className="mt-5">
          <legend className="font-bold">Choose an amount (USD)</legend>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {AMOUNTS.map((a) => (
              <label
                key={a}
                className={`cursor-pointer rounded-2xl px-4 py-4 text-center text-2xl font-bold ring-1 transition [font-family:var(--font-display)] has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-teal ${
                  amount === a ? 'bg-red text-white ring-red' : 'bg-white ring-ink/10 hover:ring-ink/30'
                }`}
              >
                <input type="radio" name="amount" className="sr-only" checked={amount === a} onChange={() => setAmount(a)} />${a}
              </label>
            ))}
            <label
              className={`cursor-pointer rounded-2xl px-4 py-4 text-center text-lg font-bold ring-1 transition has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-teal ${
                amount === 'other' ? 'bg-ink text-white ring-ink' : 'bg-white ring-ink/10 hover:ring-ink/30'
              }`}
            >
              <input type="radio" name="amount" className="sr-only" checked={amount === 'other'} onChange={() => setAmount('other')} />
              Other
            </label>
          </div>
        </fieldset>
        {amount === 'other' && (
          <div className="pick-in mt-4">
            <label htmlFor="other-amount" className="text-sm font-semibold text-ink-soft">
              Your amount
            </label>
            <div className="mt-2 flex items-center rounded-2xl bg-white ring-1 ring-ink/10 focus-within:ring-2 focus-within:ring-teal">
              <span className="pl-5 text-xl font-bold text-ink-soft">$</span>
              <input
                id="other-amount"
                inputMode="decimal"
                autoFocus
                value={other}
                onChange={(e) => setOther(e.target.value.replace(/[^\d.]/g, ''))}
                className="h-14 w-full rounded-2xl bg-transparent px-2 text-xl font-bold focus:outline-none"
                placeholder="25"
              />
            </div>
          </div>
        )}
        <a
          href={payUrl}
          aria-disabled={value <= 0}
          className={`mt-6 flex h-14 items-center justify-center gap-2 rounded-full text-lg font-bold text-white transition ${
            value > 0 ? 'bg-red hover:bg-crimson' : 'pointer-events-none bg-ink/30'
          }`}
        >
          {value > 0 ? `Donate $${value.toLocaleString('en-US')}` : 'Enter an amount'}
          <span aria-hidden="true">→</span>
        </a>
        <p className="mt-4 flex items-center justify-center gap-2 text-center text-sm text-ink-soft">
          <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <rect x="4" y="10" width="16" height="11" rx="2" />
            <path d="M8 10V7a4 4 0 0 1 8 0v3" />
          </svg>
          Card payments by MasterCard or Visa on GANSID’s secure form.
        </p>
      </div>
    </div>
  );
}

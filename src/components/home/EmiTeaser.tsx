"use client";

import { useId, useMemo, useState } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PillButton } from "@/components/ui/PillButton";
import { Reveal } from "@/components/motion/Reveal";

const inr = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });

function money(v: number) {
  if (v >= 1e7) return `₹${(v / 1e7).toFixed(2).replace(/\.?0+$/, "")} Cr`;
  return `₹${(v / 1e5).toFixed(0)} L`;
}

function Slider({
  label,
  value,
  min,
  max,
  step,
  display,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  display: string;
  onChange: (v: number) => void;
}) {
  const id = useId();
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <label htmlFor={id} className="text-xs font-semibold uppercase tracking-[0.18em] text-cream-300">
          {label}
        </label>
        <output htmlFor={id} className="font-head text-lg font-bold text-cream-50">
          {display}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="emi-range mt-3 w-full"
        style={{ ["--pct" as string]: `${pct}%` }}
      />
    </div>
  );
}

export function EmiTeaser() {
  const [amount, setAmount] = useState(7500000);
  const [years, setYears] = useState(20);
  const [rate, setRate] = useState(8.5);

  const { emi, interestShare } = useMemo(() => {
    const r = rate / 12 / 100;
    const n = years * 12;
    const e = (amount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const total = e * n;
    return { emi: e, interestShare: (total - amount) / total };
  }, [amount, years, rate]);

  const C = 2 * Math.PI * 54;

  return (
    <section aria-labelledby="emi-heading" className="bg-cream-100 px-3 pb-6 sm:px-5">
      <div className="mx-auto max-w-[87.5rem] overflow-hidden rounded-[2.5rem] bg-ink-800 px-6 py-16 text-cream-50 sm:px-12 lg:rounded-[3.5rem] lg:px-20 lg:py-24">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-24">
          <Reveal>
            <Eyebrow tone="light">Plan your budget</Eyebrow>
            <h2
              id="emi-heading"
              className="mt-5 font-head text-[clamp(2rem,4.2vw,3.6rem)] font-extrabold leading-[1.06] tracking-[-0.03em]"
            >
              Know your monthly number
              <br />
              <span className="text-glow">before you visit.</span>
            </h2>
            <div className="mt-10 space-y-8">
              <Slider
                label="Loan amount"
                value={amount}
                min={1000000}
                max={30000000}
                step={500000}
                display={money(amount)}
                onChange={setAmount}
              />
              <Slider
                label="Tenure"
                value={years}
                min={5}
                max={30}
                step={1}
                display={`${years} yrs`}
                onChange={setYears}
              />
              <Slider
                label="Interest rate"
                value={rate}
                min={6.5}
                max={13}
                step={0.1}
                display={`${rate.toFixed(1)}%`}
                onChange={setRate}
              />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative mx-auto flex max-w-md flex-col items-center rounded-[2.5rem] bg-cream-50 p-8 text-ink-900 shadow-2xl sm:p-10">
              <div className="relative grid size-56 place-items-center sm:size-64">
                <svg viewBox="0 0 140 140" className="size-full -rotate-90" aria-hidden="true">
                  <circle cx="70" cy="70" r="54" fill="none" stroke="#f1eee9" strokeWidth="13" />
                  <circle
                    cx="70"
                    cy="70"
                    r="54"
                    fill="none"
                    stroke="#ea580c"
                    strokeWidth="13"
                    strokeLinecap="round"
                    strokeDasharray={`${C * interestShare} ${C}`}
                    className="transition-[stroke-dasharray] duration-500 ease-out"
                  />
                </svg>
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-ink-500">
                    Monthly EMI
                  </p>
                  <p
                    className="mt-1 font-head text-3xl font-extrabold tracking-tight text-ink-950 sm:text-[2.4rem]"
                    aria-live="polite"
                  >
                    ₹{inr.format(Math.round(emi))}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-2 rounded-full border border-cream-300/80 bg-cream-100/90 px-4 py-1.5 text-xs text-ink-700">
                <span className="size-2 rounded-full bg-bronze-500" aria-hidden="true" />
                <span>
                  <strong className="font-semibold text-ink-900">{Math.round(interestShare * 100)}%</strong> of total payable is interest
                </span>
              </div>

              <div className="mt-8 w-full">
                <PillButton href="/tools/emi-calculator" className="w-full justify-between">
                  Open full calculator
                </PillButton>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

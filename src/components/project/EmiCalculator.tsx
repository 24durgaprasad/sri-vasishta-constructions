"use client";

import { useState } from "react";
import type { Project } from "@/data/types";
import { emiFor, formatNumber } from "@/lib/format";

const inr = (value: number): string => `₹${formatNumber(Math.round(value))}`;

const genericMin = 1000000;
const genericMax = 30000000;

const RING = 2 * Math.PI * 54;

function SliderField({
  id,
  label,
  display,
  min,
  max,
  step,
  value,
  onChange,
}: {
  id: string;
  label: string;
  display: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (value: number) => void;
}) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label
          htmlFor={id}
          className="text-xs font-semibold uppercase tracking-[0.18em] text-cream-300"
        >
          {label}
        </label>
        <output htmlFor={id} className="font-head text-lg font-bold text-white">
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
        onChange={(event) => onChange(Number(event.target.value))}
        className="emi-range mt-4 w-full"
        style={{ ["--pct" as string]: `${Math.min(Math.max(pct, 0), 100)}%` }}
      />
    </div>
  );
}

export function EmiCalculator({ project }: { project?: Project }) {
  const priceMin = project?.priceMin ?? genericMin;
  const priceMax = project?.priceMax ?? genericMax;

  const [principal, setPrincipal] = useState(() =>
    project
      ? Math.round((project.priceMin * 0.8) / 100000) * 100000
      : Math.round((priceMax * 0.4) / 100000) * 100000,
  );
  const [rate, setRate] = useState(8.5);
  const [tenure, setTenure] = useState(20);

  const loanMax = Math.max(priceMax, 1000000);
  const loanValue = Math.min(principal, loanMax);

  const { emi, totalPayable, totalInterest } = emiFor(principal, rate, tenure);
  const interestShare = totalPayable > 0 ? totalInterest / totalPayable : 0;

  return (
    <div className="overflow-hidden rounded-[2.5rem] bg-ink-800 p-6 text-white sm:p-10 lg:rounded-[3rem] lg:p-14">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
        <div className="space-y-8">
          <SliderField
            id="emi-principal"
            label="Loan amount"
            display={inr(principal)}
            min={500000}
            max={loanMax}
            step={100000}
            value={loanValue}
            onChange={setPrincipal}
          />
          <SliderField
            id="emi-rate"
            label="Interest rate (p.a.)"
            display={`${rate.toFixed(1)}%`}
            min={6}
            max={15}
            step={0.1}
            value={rate}
            onChange={setRate}
          />
          <SliderField
            id="emi-tenure"
            label="Tenure"
            display={`${tenure} years`}
            min={5}
            max={30}
            step={1}
            value={tenure}
            onChange={setTenure}
          />
          <p className="text-xs leading-relaxed text-white/60">
            Indicative only. Actual EMI depends on the lender&apos;s rate, fees and
            your eligibility.
          </p>
        </div>

        <div className="mx-auto w-full max-w-md rounded-[2.5rem] bg-white p-7 text-ink-900 shadow-2xl sm:p-9">
          <div className="relative mx-auto grid size-52 place-items-center sm:size-60">
            <svg viewBox="0 0 140 140" className="size-full -rotate-90" aria-hidden="true">
              <circle cx="70" cy="70" r="54" fill="none" stroke="#f1eee9" strokeWidth="14" />
              <circle
                cx="70"
                cy="70"
                r="54"
                fill="none"
                stroke="#ea580c"
                strokeWidth="14"
                strokeLinecap="round"
                strokeDasharray={`${RING * interestShare} ${RING}`}
                className="transition-[stroke-dasharray] duration-500 ease-out"
              />
            </svg>
            <div className="pointer-events-none absolute inset-0 grid place-items-center text-center">
              <div>
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-ink-500">
                  Monthly EMI
                </p>
                <p
                  aria-live="polite"
                  className="mt-1 font-head text-3xl font-extrabold tracking-tight sm:text-4xl"
                >
                  {inr(emi)}
                </p>
                <p className="mt-1.5 text-xs text-ink-600">
                  {Math.round(interestShare * 100)}% is interest
                </p>
              </div>
            </div>
          </div>

          <dl className="mt-7 space-y-3 border-t border-ink-800/10 pt-6 text-sm">
            <div className="flex items-baseline justify-between gap-3">
              <dt className="text-ink-600">Principal</dt>
              <dd className="font-head font-bold">{inr(principal)}</dd>
            </div>
            <div className="flex items-baseline justify-between gap-3">
              <dt className="flex items-center gap-2 text-ink-600">
                <span aria-hidden="true" className="size-2 rounded-full bg-bronze-500" />
                Total interest
              </dt>
              <dd className="font-head font-bold text-bronze-600">{inr(totalInterest)}</dd>
            </div>
            <div className="flex items-baseline justify-between gap-3">
              <dt className="text-ink-600">Total payable</dt>
              <dd className="font-head font-bold">{inr(totalPayable)}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}

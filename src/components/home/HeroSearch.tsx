"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, MapPin, Search, Wallet, Home } from "lucide-react";
import { localities } from "@/data/localities";
import { cn } from "@/lib/cn";

type Tab = "buy" | "rent" | "plots";

const tabs: { id: Tab; label: string }[] = [
  { id: "buy", label: "Buy" },
  { id: "rent", label: "Rent" },
  { id: "plots", label: "Plots & Commercial" },
];

const propertyTypes = [
  ["2 BHK", "2 BHK Apartments"],
  ["3 BHK", "3 BHK Apartments"],
  ["4 BHK+", "4 BHK+ Luxury Homes"],
  ["Ready to move", "Ready to Move"],
  ["Under construction", "Under Construction"],
  ["Residential plot", "Approved Plots"],
] as const;

const budgets = ["Under ₹1 Cr", "₹1 Cr - ₹1.5 Cr", "₹1.5 Cr - ₹2.5 Cr", "Above ₹2.5 Cr"] as const;

function Field({
  icon: Icon,
  label,
  value,
  onChange,
  placeholder,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  children: React.ReactNode;
}) {
  return (
    <label className="group relative flex cursor-pointer items-center gap-3 rounded-2xl px-4 py-3 transition-colors hover:bg-cream-100 focus-within:bg-cream-100">
      <Icon className="size-5 shrink-0 text-bronze-500" aria-hidden="true" />
      <span className="min-w-0 flex-1">
        <span className="block text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-ink-500">
          {label}
        </span>
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="mt-0.5 w-full cursor-pointer appearance-none truncate bg-transparent pr-6 text-sm font-semibold text-ink-900 outline-none"
        >
          <option value="">{placeholder}</option>
          {children}
        </select>
      </span>
      <ChevronDown
        className="pointer-events-none absolute right-4 size-4 text-ink-500"
        aria-hidden="true"
      />
    </label>
  );
}

export function HeroSearch() {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("buy");
  const [locality, setLocality] = useState("");
  const [type, setType] = useState("");
  const [budget, setBudget] = useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    params.set("intent", tab);
    if (locality) params.set("q", locality);
    if (type) params.append("chip", type);
    if (budget) params.append("chip", budget);
    router.push(`/search?${params.toString()}`);
  };

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <div
      onPointerMove={onMove}
      className="group/dock relative mx-auto max-w-[1040px] overflow-hidden rounded-[2rem] border border-ink-800/10 bg-cream-50 p-3 shadow-[0_30px_80px_-30px_rgba(36,35,26,0.45)]"
    >
      {/* cursor-following glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/dock:opacity-100"
        style={{
          background:
            "radial-gradient(420px circle at var(--mx,50%) var(--my,50%), rgba(253,186,116,0.35), transparent 60%)",
        }}
      />

      <form onSubmit={onSubmit} className="relative">
        <div role="tablist" aria-label="Search intent" className="flex gap-1 px-2 pb-2 pt-1">
          {tabs.map((t) => (
            <button
              key={t.id}
              role="tab"
              type="button"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={cn(
                "rounded-full px-4 py-1.5 text-xs font-semibold transition-colors duration-300",
                tab === t.id
                  ? "bg-bronze-500 text-white"
                  : "text-ink-600 hover:bg-cream-200 hover:text-ink-900",
              )}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="grid gap-1 md:grid-cols-[1fr_1fr_1fr_auto] md:items-center">
          <Field
            icon={MapPin}
            label="Location"
            value={locality}
            onChange={setLocality}
            placeholder="All of Visakhapatnam"
          >
            {localities.map((l) => (
              <option key={l.id} value={l.name}>
                {l.name}
              </option>
            ))}
          </Field>

          <Field
            icon={Home}
            label="Property type"
            value={type}
            onChange={setType}
            placeholder="Any type"
          >
            {propertyTypes.map(([v, l]) => (
              <option key={v} value={v}>
                {l}
              </option>
            ))}
          </Field>

          <Field icon={Wallet} label="Budget" value={budget} onChange={setBudget} placeholder="Any budget">
            {budgets.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </Field>

          <button
            type="submit"
            className="mt-2 inline-flex h-14 items-center justify-center gap-2 rounded-full bg-bronze-500 px-7 text-sm font-semibold text-white transition-colors hover:bg-bronze-600 md:mt-0 md:ml-1"
          >
            <Search className="size-4" aria-hidden="true" />
            Search
          </button>
        </div>
      </form>
    </div>
  );
}

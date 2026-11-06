"use client";

import { useState } from "react";
import { formatNumber, priceFromLabel } from "@/lib/format";
import {
  ToolCard,
  ToolResult,
  ToolSlider,
  toolInputClass,
  toolLabelClass,
} from "@/components/tools/ToolParts";

export type RateCard = { name: string; rate: number };

const inr = (value: number): string => `₹${formatNumber(Math.round(value))}`;

export function PriceCalculator({ localities }: { localities: RateCard[] }) {
  const initial = localities[0];
  const [locality, setLocality] = useState(initial?.name ?? "");
  const [area, setArea] = useState(1200);
  const [negotiation, setNegotiation] = useState(0);

  const selected =
    localities.find((item) => item.name === locality) ?? initial;
  const rate = selected?.rate ?? 0;
  const base = rate * area;
  const value = base * (1 - negotiation / 100);

  const average =
    localities.length > 0
      ? Math.round(
          localities.reduce((sum, item) => sum + item.rate, 0) / localities.length,
        )
      : 0;

  if (!initial) {
    return null;
  }

  return (
    <ToolCard>
      <div className="space-y-4">
        <div>
          <label htmlFor="price-locality" className={toolLabelClass}>
            Locality
          </label>
          <select
            id="price-locality"
            value={locality}
            onChange={(event) => setLocality(event.target.value)}
            className={`${toolInputClass} min-h-12`}
          >
            {localities.map((item) => (
              <option key={item.name} value={item.name}>
                {item.name} — {inr(item.rate)}/sq.ft
              </option>
            ))}
          </select>
        </div>

        <ToolSlider
          id="price-area"
          label="Built-up area (sq.ft)"
          value={area}
          min={300}
          max={5000}
          step={50}
          display={`${formatNumber(area)} sq.ft`}
          onChange={setArea}
        />

        <ToolSlider
          id="price-discount"
          label="Negotiation or discount"
          value={negotiation}
          min={0}
          max={20}
          step={1}
          display={`${negotiation}%`}
          onChange={setNegotiation}
        />

        <p className="rounded-2xl bg-cream-200 px-4 py-3 text-xs leading-relaxed text-ink-600">
          Rates are the average for {selected?.name} as published on our project
          pages. The average across the {localities.length} localities we track is{" "}
          {inr(average)}/sq.ft.
        </p>
      </div>

      <ToolResult
        label="Estimated value"
        value={priceFromLabel(value)}
        rows={[
          { label: "Rate applied", value: `${inr(rate)}/sq.ft` },
          { label: "Value before discount", value: priceFromLabel(base) },
          { label: "Exact figure", value: inr(value) },
        ]}
        note="Indicative only. Floor, facing, age and approvals move the actual price; government charges are additional."
      />
    </ToolCard>
  );
}

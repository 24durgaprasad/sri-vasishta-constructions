"use client";

import { useState } from "react";
import { formatNumber, emiFor } from "@/lib/format";
import { ToolCard, ToolResult, ToolSlider, toolInputClass } from "@/components/tools/ToolParts";

const inr = (value: number): string => `₹${formatNumber(Math.round(value))}`;

export function EligibilityCalculator() {
  const [income, setIncome] = useState(120000);
  const [obligations, setObligations] = useState(15000);
  const [rate, setRate] = useState(8.5);
  const [tenure, setTenure] = useState(20);

  // Standard FOIR approach: up to 50% of monthly income can go to EMIs.
  const foir = 0.5;
  const available = Math.max(income * foir - obligations, 0);
  const monthlyRate = rate / 1200;
  const months = tenure * 12;
  const factor = (1 + monthlyRate) ** months;
  const eligible =
    monthlyRate > 0 ? (available * (factor - 1)) / factor : available * months;

  const { emi } = emiFor(eligible, rate, tenure);

  return (
    <ToolCard>
      <div className="space-y-4">
        <div>
          <ToolSlider
            id="elig-income"
            label="Net monthly income"
            value={income}
            min={25000}
            max={1000000}
            step={5000}
            display={inr(income)}
            onChange={setIncome}
          />
          <input
            type="number"
            aria-label="Net monthly income in rupees"
            value={income}
            min={0}
            onChange={(event) => setIncome(Math.max(0, Number(event.target.value)))}
            className={toolInputClass}
          />
        </div>
        <ToolSlider
          id="elig-obligations"
          label="Existing monthly EMIs"
          value={obligations}
          min={0}
          max={300000}
          step={1000}
          display={inr(obligations)}
          onChange={setObligations}
        />
        <ToolSlider
          id="elig-rate"
          label="Interest rate (p.a.)"
          value={rate}
          min={6}
          max={15}
          step={0.1}
          display={`${rate.toFixed(1)}%`}
          onChange={setRate}
        />
        <ToolSlider
          id="elig-tenure"
          label="Tenure"
          value={tenure}
          min={5}
          max={30}
          step={1}
          display={`${tenure} years`}
          onChange={setTenure}
        />
      </div>

      <ToolResult
        label="Indicative eligible loan"
        value={inr(eligible)}
        rows={[
          { label: "Available for EMI (50% of income)", value: inr(available) },
          { label: "EMI on this loan", value: inr(emi) },
          { label: "Tenure", value: `${tenure} years` },
        ]}
        note="Indicative only. Lenders also weigh credit score, employer, age and property valuation, so the sanctioned amount can differ."
      />
    </ToolCard>
  );
}

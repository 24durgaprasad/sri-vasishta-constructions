"use client";

import { useState } from "react";
import { formatNumber } from "@/lib/format";
import { ToolCard, ToolResult, ToolSlider } from "@/components/tools/ToolParts";

const inr = (value: number): string => `₹${formatNumber(Math.round(value))}`;

export function AffordabilityCalculator() {
  const [income, setIncome] = useState(120000);
  const [expenses, setExpenses] = useState(45000);
  const [obligations, setObligations] = useState(10000);
  const [savings, setSavings] = useState(2000000);
  const [rate, setRate] = useState(8.5);
  const [tenure, setTenure] = useState(20);

  const surplus = Math.max(income - expenses - obligations, 0);
  // Keep a third of the surplus as a buffer before committing to an EMI.
  const emiBudget = surplus * 0.66;

  const monthlyRate = rate / 1200;
  const months = tenure * 12;
  const factor = (1 + monthlyRate) ** months;
  const loan =
    monthlyRate > 0
      ? (emiBudget * (factor - 1)) / factor
      : emiBudget * months;

  const budget = loan + savings;

  return (
    <ToolCard>
      <div className="space-y-4">
        <ToolSlider
          id="aff-income"
          label="Net monthly income"
          value={income}
          min={25000}
          max={1000000}
          step={5000}
          display={inr(income)}
          onChange={setIncome}
        />
        <ToolSlider
          id="aff-expenses"
          label="Monthly household expenses"
          value={expenses}
          min={0}
          max={400000}
          step={1000}
          display={inr(expenses)}
          onChange={setExpenses}
        />
        <ToolSlider
          id="aff-obligations"
          label="Existing EMIs"
          value={obligations}
          min={0}
          max={300000}
          step={1000}
          display={inr(obligations)}
          onChange={setObligations}
        />
        <ToolSlider
          id="aff-savings"
          label="Savings for down payment"
          value={savings}
          min={0}
          max={30000000}
          step={100000}
          display={inr(savings)}
          onChange={setSavings}
        />
        <ToolSlider
          id="aff-rate"
          label="Interest rate (p.a.)"
          value={rate}
          min={6}
          max={15}
          step={0.1}
          display={`${rate.toFixed(1)}%`}
          onChange={setRate}
        />
        <ToolSlider
          id="aff-tenure"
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
        label="Affordable property budget"
        value={inr(budget)}
        rows={[
          { label: "Loan you can carry", value: inr(loan) },
          { label: "Down payment from savings", value: inr(savings) },
          { label: "EMI within budget", value: inr(emiBudget) },
        ]}
        note="Leaves about a third of your free cash as a buffer. Government charges, registration and furnishing are extra — treat this as a starting range."
      />
    </ToolCard>
  );
}

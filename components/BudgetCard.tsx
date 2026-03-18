"use client";

import { useEffect, useState } from "react";
import { Card, Label } from "@/components/ui";
import { formatCurrency } from "@/lib/utils";

type BudgetCardProps = {
  monthlyBudget: number;
  monthlySpending: number;
  remainingBudget: number;
  budgetProgress: number;
  onUpdateBudget: (budget: number) => void;
};

export const BudgetCard = ({
  monthlyBudget,
  monthlySpending,
  remainingBudget,
  budgetProgress,
  onUpdateBudget
}: BudgetCardProps) => {
  const [draftBudget, setDraftBudget] = useState(String(monthlyBudget));

  useEffect(() => {
    setDraftBudget(String(monthlyBudget));
  }, [monthlyBudget]);

  const handleSave = () => {
    const nextBudget = Number(draftBudget);

    if (Number.isFinite(nextBudget) && nextBudget > 0) {
      onUpdateBudget(nextBudget);
    }
  };

  return (
    <Card title="Monthly Budget" className="bg-gradient-to-br from-white via-cyan-50 to-sky-100">
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <p className="text-sm text-slate-600">Budget</p>
            <p className="mt-1 text-xl font-semibold text-slate-900">{formatCurrency(monthlyBudget)}</p>
          </div>
          <div>
            <p className="text-sm text-slate-600">Spent</p>
            <p className="mt-1 text-xl font-semibold text-slate-900">{formatCurrency(monthlySpending)}</p>
          </div>
          <div>
            <p className="text-sm text-slate-600">Remaining</p>
            <p className="mt-1 text-xl font-semibold text-slate-900">{formatCurrency(remainingBudget)}</p>
          </div>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between text-sm text-slate-600">
            <span>Budget utilization</span>
            <span>{budgetProgress.toFixed(0)}%</span>
          </div>
          <div className="h-3 rounded-full bg-white/70">
            <div
              className="h-3 rounded-full bg-brand-600 transition-all"
              style={{ width: `${Math.min(budgetProgress, 100)}%` }}
            />
          </div>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-end">
          <div className="sm:min-w-[220px]">
            <Label htmlFor="monthly-budget" text="Update Budget" />
            <input
              id="monthly-budget"
              type="number"
              min="1"
              step="1"
              value={draftBudget}
              onChange={(event) => setDraftBudget(event.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
            />
          </div>
          <button
            type="button"
            onClick={handleSave}
            className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800"
          >
            Save Budget
          </button>
        </div>
      </div>
    </Card>
  );
};

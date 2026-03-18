"use client";

import { useState } from "react";
import { BudgetCard } from "@/components/BudgetCard";
import { CloudExportHub } from "@/components/CloudExportHub";
import { ExpenseCharts } from "@/components/ExpenseCharts";
import { ExpenseFiltersPanel } from "@/components/ExpenseFilters";
import { ExpenseForm } from "@/components/ExpenseForm";
import { ExpenseList } from "@/components/ExpenseList";
import { SummaryCards } from "@/components/SummaryCards";
import { TopBar } from "@/components/TopBar";
import { useExpenses } from "@/hooks/useExpenses";
import { Expense } from "@/lib/types";

export default function HomePage() {
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [isCloudExportOpen, setIsCloudExportOpen] = useState(false);

  const {
    expenses,
    filteredExpenses,
    filters,
    setFilters,
    monthlyBudget,
    setMonthlyBudget,
    summary,
    loading,
    error,
    upsertExpense,
    deleteExpense,
    duplicateExpense,
    clearExpenses,
    seedSampleExpenses
  } = useExpenses();

  const handleSubmit = (input: { date: string; amount: string; category: Expense["category"]; description: string }, editingId?: string) => {
    upsertExpense(input, editingId);
    if (editingId) {
      setEditingExpense(null);
    }
  };

  const handleDelete = (expenseId: string) => {
    deleteExpense(expenseId);
    if (editingExpense?.id === expenseId) {
      setEditingExpense(null);
    }
  };

  const handleSeedSampleExpenses = () => {
    setEditingExpense(null);
    seedSampleExpenses();
  };

  const handleClearExpenses = () => {
    setEditingExpense(null);
    clearExpenses();
  };

  return (
    <main className="min-h-screen bg-slate-100">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <TopBar
          allExpensesCount={expenses.length}
          onSeedSampleExpenses={handleSeedSampleExpenses}
          onClearExpenses={handleClearExpenses}
          onOpenCloudExport={() => setIsCloudExportOpen(true)}
        />

        {loading ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
            <p className="text-sm text-slate-600">Loading expenses...</p>
          </div>
        ) : null}

        {error ? (
          <div className="mb-4 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">{error}</div>
        ) : null}

        {!loading ? (
          <div className="space-y-4">
            <SummaryCards
              totalSpending={summary.totalSpending}
              monthlySpending={summary.monthlySpending}
              topCategory={summary.topCategory}
              expenseCount={summary.expenseCount}
              averageExpense={summary.averageExpense}
              largestExpense={summary.largestExpense}
            />

            <BudgetCard
              monthlyBudget={monthlyBudget}
              monthlySpending={summary.monthlySpending}
              remainingBudget={summary.remainingBudget}
              budgetProgress={summary.budgetProgress}
              onUpdateBudget={setMonthlyBudget}
            />

            <ExpenseCharts expenses={filteredExpenses} />

            <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
              <div className="xl:col-span-1">
                <ExpenseForm
                  onSubmit={handleSubmit}
                  editingExpense={editingExpense}
                  onCancelEdit={() => setEditingExpense(null)}
                />
              </div>
              <div className="xl:col-span-2">
                <ExpenseFiltersPanel filters={filters} onChange={setFilters} />
              </div>
            </div>

            <ExpenseList
              expenses={filteredExpenses}
              onEdit={setEditingExpense}
              onDelete={handleDelete}
              onDuplicate={duplicateExpense}
            />
          </div>
        ) : null}
      </div>

      <CloudExportHub
        expenses={expenses}
        isOpen={isCloudExportOpen}
        onClose={() => setIsCloudExportOpen(false)}
      />
    </main>
  );
}

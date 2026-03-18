"use client";

import { useMemo, useState } from "react";
import { ExpenseCharts } from "@/components/ExpenseCharts";
import { ExpenseFiltersPanel } from "@/components/ExpenseFilters";
import { ExpenseForm } from "@/components/ExpenseForm";
import { ExpenseList } from "@/components/ExpenseList";
import { SummaryCards } from "@/components/SummaryCards";
import { TopBar } from "@/components/TopBar";
import { useExpenses } from "@/hooks/useExpenses";
import { Expense } from "@/lib/types";
import { downloadCsv } from "@/lib/utils";

export default function HomePage() {
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);

  const {
    filteredExpenses,
    filters,
    setFilters,
    summary,
    loading,
    error,
    upsertExpense,
    deleteExpense
  } = useExpenses();

  const filteredWithMemo = useMemo(() => filteredExpenses, [filteredExpenses]);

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

  return (
    <main className="min-h-screen bg-slate-100">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <TopBar onExport={downloadCsv} expenses={filteredWithMemo} />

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
            />

            <ExpenseCharts expenses={filteredWithMemo} />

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

            <ExpenseList expenses={filteredWithMemo} onEdit={setEditingExpense} onDelete={handleDelete} />
          </div>
        ) : null}
      </div>
    </main>
  );
}

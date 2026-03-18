"use client";

import { useEffect, useMemo, useState } from "react";
import { Expense, ExpenseCategory, ExpenseFilters, ExpenseInput } from "@/lib/types";
import { getStoredBudget, getStoredExpenses, setStoredBudget, setStoredExpenses } from "@/lib/storage";
import { generateSampleExpenses, getMonthKey, sortExpenses } from "@/lib/utils";

const defaultFilters: ExpenseFilters = {
  query: "",
  category: "All",
  startDate: "",
  endDate: "",
  sortBy: "date",
  sortOrder: "desc"
};

export const useExpenses = () => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [filters, setFilters] = useState<ExpenseFilters>(defaultFilters);
  const [monthlyBudget, setMonthlyBudget] = useState(2000);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      setExpenses(getStoredExpenses());
      setMonthlyBudget(getStoredBudget());
      setError(null);
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : "Failed to load expenses.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!loading) {
      setStoredExpenses(expenses);
    }
  }, [expenses, loading]);

  useEffect(() => {
    if (!loading) {
      setStoredBudget(monthlyBudget);
    }
  }, [loading, monthlyBudget]);

  const upsertExpense = (input: ExpenseInput, editingId?: string) => {
    const timestamp = new Date().toISOString();

    if (editingId) {
      setExpenses((previous) =>
        previous.map((expense) =>
          expense.id === editingId
            ? {
                ...expense,
                date: input.date,
                amount: Number(input.amount),
                category: input.category,
                description: input.description,
                updatedAt: timestamp
              }
            : expense
        )
      );
      return;
    }

    const nextExpense: Expense = {
      id: crypto.randomUUID(),
      date: input.date,
      amount: Number(input.amount),
      category: input.category,
      description: input.description,
      createdAt: timestamp,
      updatedAt: timestamp
    };

    setExpenses((previous) => [nextExpense, ...previous]);
  };

  const deleteExpense = (expenseId: string) => {
    setExpenses((previous) => previous.filter((expense) => expense.id !== expenseId));
  };

  const duplicateExpense = (expenseId: string) => {
    setExpenses((previous) => {
      const targetExpense = previous.find((expense) => expense.id === expenseId);

      if (!targetExpense) {
        return previous;
      }

      const timestamp = new Date().toISOString();
      const duplicate: Expense = {
        ...targetExpense,
        id: crypto.randomUUID(),
        date: new Date().toISOString().slice(0, 10),
        createdAt: timestamp,
        updatedAt: timestamp
      };

      return [duplicate, ...previous];
    });
  };

  const clearExpenses = () => {
    setExpenses([]);
  };

  const seedSampleExpenses = () => {
    setExpenses(generateSampleExpenses());
  };

  const filteredExpenses = useMemo(() => {
    const query = filters.query.trim().toLowerCase();

    return sortExpenses(
      expenses
        .filter((expense) => {
          if (filters.category !== "All" && expense.category !== filters.category) {
            return false;
          }

          if (filters.startDate && expense.date < filters.startDate) {
            return false;
          }

          if (filters.endDate && expense.date > filters.endDate) {
            return false;
          }

          if (query && !`${expense.description} ${expense.category}`.toLowerCase().includes(query)) {
            return false;
          }

          return true;
        }),
      filters.sortBy,
      filters.sortOrder
    );
  }, [expenses, filters]);

  const summary = useMemo(() => {
    const now = new Date();
    const currentMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;

    const totalSpending = filteredExpenses.reduce((acc, expense) => acc + expense.amount, 0);
    const monthlySpending = filteredExpenses
      .filter((expense) => getMonthKey(expense.date) === currentMonth)
      .reduce((acc, expense) => acc + expense.amount, 0);

    const categoryTotals = filteredExpenses.reduce<Record<ExpenseCategory, number>>(
      (acc, expense) => {
        acc[expense.category] += expense.amount;
        return acc;
      },
      {
        Food: 0,
        Transportation: 0,
        Entertainment: 0,
        Shopping: 0,
        Bills: 0,
        Other: 0
      }
    );

    const topCategory = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])[0];
    const largestExpense = [...filteredExpenses].sort((a, b) => b.amount - a.amount)[0] ?? null;
    const averageExpense = filteredExpenses.length ? totalSpending / filteredExpenses.length : 0;
    const remainingBudget = monthlyBudget - monthlySpending;
    const budgetProgress = monthlyBudget > 0 ? Math.min((monthlySpending / monthlyBudget) * 100, 100) : 0;

    return {
      totalSpending,
      monthlySpending,
      categoryTotals,
      topCategory: topCategory && topCategory[1] > 0 ? topCategory : null,
      expenseCount: filteredExpenses.length,
      largestExpense,
      averageExpense,
      remainingBudget,
      budgetProgress
    };
  }, [filteredExpenses, monthlyBudget]);

  return {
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
  };
};

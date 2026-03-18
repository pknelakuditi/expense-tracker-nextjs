"use client";

import { useEffect, useMemo, useState } from "react";
import { Expense, ExpenseCategory, ExpenseFilters, ExpenseInput } from "@/lib/types";
import { getStoredExpenses, setStoredExpenses } from "@/lib/storage";
import { getMonthKey } from "@/lib/utils";

const defaultFilters: ExpenseFilters = {
  query: "",
  category: "All",
  startDate: "",
  endDate: ""
};

export const useExpenses = () => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [filters, setFilters] = useState<ExpenseFilters>(defaultFilters);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      setExpenses(getStoredExpenses());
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

  const filteredExpenses = useMemo(() => {
    const query = filters.query.trim().toLowerCase();

    return expenses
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

        if (query && !expense.description.toLowerCase().includes(query)) {
          return false;
        }

        return true;
      })
      .sort((a, b) => b.date.localeCompare(a.date));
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

    return {
      totalSpending,
      monthlySpending,
      categoryTotals,
      topCategory: topCategory && topCategory[1] > 0 ? topCategory : null,
      expenseCount: filteredExpenses.length
    };
  }, [filteredExpenses]);

  return {
    expenses,
    filteredExpenses,
    filters,
    setFilters,
    summary,
    loading,
    error,
    upsertExpense,
    deleteExpense
  };
};

import { Expense } from "@/lib/types";

const STORAGE_KEY = "expense-tracker-records-v1";

export const getStoredExpenses = (): Expense[] => {
  if (typeof window === "undefined") {
    return [];
  }

  const raw = localStorage.getItem(STORAGE_KEY);

  if (!raw) {
    return [];
  }

  try {
    const parsed = JSON.parse(raw) as Expense[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    throw new Error("Unable to parse stored expenses. Storage may be corrupted.");
  }
};

export const setStoredExpenses = (expenses: Expense[]): void => {
  if (typeof window === "undefined") {
    return;
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
};

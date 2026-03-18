import { Expense, ExpenseCategory, ExpenseSortField, SortOrder } from "@/lib/types";

export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2
  }).format(value);
};

export const formatDate = (date: string): string => {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric"
  }).format(new Date(date));
};

export const getMonthKey = (date: string): string => {
  const parsed = new Date(date);
  return `${parsed.getFullYear()}-${String(parsed.getMonth() + 1).padStart(2, "0")}`;
};

export const sortExpenses = (
  expenses: Expense[],
  sortBy: ExpenseSortField,
  sortOrder: SortOrder
): Expense[] => {
  const direction = sortOrder === "asc" ? 1 : -1;

  return [...expenses].sort((left, right) => {
    switch (sortBy) {
      case "amount":
        return (left.amount - right.amount) * direction;
      case "category":
        return left.category.localeCompare(right.category) * direction;
      case "description":
        return left.description.localeCompare(right.description) * direction;
      case "date":
      default:
        return left.date.localeCompare(right.date) * direction;
    }
  });
};

export const generateSampleExpenses = (): Expense[] => {
  const now = new Date();
  const buildDate = (offset: number) => {
    const date = new Date(now);
    date.setDate(now.getDate() - offset);
    return date.toISOString().slice(0, 10);
  };

  const samples: Array<{
    category: ExpenseCategory;
    description: string;
    amount: number;
    date: string;
  }> = [
    { category: "Food", description: "Groceries at Whole Foods", amount: 84.25, date: buildDate(1) },
    { category: "Transportation", description: "Monthly subway card", amount: 132, date: buildDate(3) },
    { category: "Bills", description: "Internet bill", amount: 69.99, date: buildDate(5) },
    { category: "Entertainment", description: "Movie tickets", amount: 28, date: buildDate(7) },
    { category: "Shopping", description: "Household supplies", amount: 46.5, date: buildDate(10) },
    { category: "Other", description: "Pharmacy essentials", amount: 19.75, date: buildDate(12) }
  ];

  return samples.map((expense, index) => {
    const timestamp = new Date(now.getTime() - index * 60_000).toISOString();

    return {
      ...expense,
      id: crypto.randomUUID(),
      createdAt: timestamp,
      updatedAt: timestamp
    };
  });
};

export const downloadCsv = (expenses: Expense[]): void => {
  const header = ["Date", "Amount", "Category", "Description"];
  const rows = expenses.map((expense) => [
    expense.date,
    expense.amount.toFixed(2),
    expense.category,
    expense.description.replace(/"/g, '""')
  ]);

  const csvContent = [header, ...rows]
    .map((row) => row.map((cell) => `"${cell}"`).join(","))
    .join("\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `expenses-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

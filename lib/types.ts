export const EXPENSE_CATEGORIES = [
  "Food",
  "Transportation",
  "Entertainment",
  "Shopping",
  "Bills",
  "Other"
] as const;

export type ExpenseCategory = (typeof EXPENSE_CATEGORIES)[number];

export type Expense = {
  id: string;
  date: string;
  amount: number;
  category: ExpenseCategory;
  description: string;
  createdAt: string;
  updatedAt: string;
};

export type ExpenseInput = {
  date: string;
  amount: string;
  category: ExpenseCategory;
  description: string;
};

export type ExpenseFilters = {
  query: string;
  category: ExpenseCategory | "All";
  startDate: string;
  endDate: string;
  sortBy: ExpenseSortField;
  sortOrder: SortOrder;
};

export type ExpenseSortField = "date" | "amount" | "category" | "description";

export type SortOrder = "asc" | "desc";

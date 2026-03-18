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

export type CloudDestination =
  | "email"
  | "google-sheets"
  | "share-link"
  | "dropbox"
  | "onedrive"
  | "notion";

export type ExportTemplateId = "tax-report" | "monthly-summary" | "category-analysis";

export type BackupFrequency = "daily" | "weekly" | "monthly";

export type CloudExportTemplate = {
  id: ExportTemplateId;
  name: string;
  description: string;
  destination: CloudDestination;
  filenamePrefix: string;
};

export type CloudExportSchedule = {
  enabled: boolean;
  frequency: BackupFrequency;
  destination: CloudDestination;
  templateId: ExportTemplateId;
  timeLabel: string;
};

export type CloudExportHistoryEntry = {
  id: string;
  createdAt: string;
  destination: CloudDestination;
  templateId: ExportTemplateId;
  recordCount: number;
  status: "completed" | "queued";
  targetLabel: string;
};

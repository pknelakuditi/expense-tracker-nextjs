import { CloudExportHistoryEntry, CloudExportSchedule, Expense } from "@/lib/types";

const STORAGE_KEY = "expense-tracker-records-v1";
const BUDGET_STORAGE_KEY = "expense-tracker-monthly-budget-v1";
const CLOUD_EXPORT_HISTORY_KEY = "expense-tracker-cloud-export-history-v1";
const CLOUD_EXPORT_SCHEDULE_KEY = "expense-tracker-cloud-export-schedule-v1";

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

export const getStoredBudget = (): number => {
  if (typeof window === "undefined") {
    return 2000;
  }

  const raw = localStorage.getItem(BUDGET_STORAGE_KEY);

  if (!raw) {
    return 2000;
  }

  const parsed = Number(raw);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 2000;
};

export const setStoredBudget = (budget: number): void => {
  if (typeof window === "undefined") {
    return;
  }

  localStorage.setItem(BUDGET_STORAGE_KEY, String(budget));
};

export const getStoredCloudExportHistory = (): CloudExportHistoryEntry[] => {
  if (typeof window === "undefined") {
    return [];
  }

  const raw = localStorage.getItem(CLOUD_EXPORT_HISTORY_KEY);

  if (!raw) {
    return [];
  }

  try {
    const parsed = JSON.parse(raw) as CloudExportHistoryEntry[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const setStoredCloudExportHistory = (entries: CloudExportHistoryEntry[]): void => {
  if (typeof window === "undefined") {
    return;
  }

  localStorage.setItem(CLOUD_EXPORT_HISTORY_KEY, JSON.stringify(entries));
};

export const getStoredCloudExportSchedule = (): CloudExportSchedule => {
  if (typeof window === "undefined") {
    return {
      enabled: false,
      frequency: "weekly",
      destination: "email",
      templateId: "tax-report",
      timeLabel: "Every Friday at 8:00 AM"
    };
  }

  const raw = localStorage.getItem(CLOUD_EXPORT_SCHEDULE_KEY);

  if (!raw) {
    return {
      enabled: false,
      frequency: "weekly",
      destination: "email",
      templateId: "tax-report",
      timeLabel: "Every Friday at 8:00 AM"
    };
  }

  try {
    const parsed = JSON.parse(raw) as CloudExportSchedule;
    return parsed;
  } catch {
    return {
      enabled: false,
      frequency: "weekly",
      destination: "email",
      templateId: "tax-report",
      timeLabel: "Every Friday at 8:00 AM"
    };
  }
};

export const setStoredCloudExportSchedule = (schedule: CloudExportSchedule): void => {
  if (typeof window === "undefined") {
    return;
  }

  localStorage.setItem(CLOUD_EXPORT_SCHEDULE_KEY, JSON.stringify(schedule));
};

import {
  CloudDestination,
  CloudExportHistoryEntry,
  CloudExportSchedule,
  CloudExportTemplate,
  Expense
} from "@/lib/types";

export type CloudExportProcessor = typeof simulateCloudExport;
export type CloudShareLinkFactory = typeof createShareableLink;

export const DEFAULT_CLOUD_EXPORT_SCHEDULE: CloudExportSchedule = {
  enabled: false,
  frequency: "weekly",
  destination: "email",
  templateId: "tax-report",
  timeLabel: "Every Friday at 8:00 AM"
};

export const CLOUD_EXPORT_TEMPLATES: CloudExportTemplate[] = [
  {
    id: "tax-report",
    name: "Tax Report",
    description: "Build a compliance-ready export with deduction-friendly categories.",
    destination: "email",
    filenamePrefix: "tax-report"
  },
  {
    id: "monthly-summary",
    name: "Monthly Summary",
    description: "Publish a recurring cloud backup for monthly finance reviews.",
    destination: "dropbox",
    filenamePrefix: "monthly-summary"
  },
  {
    id: "category-analysis",
    name: "Category Analysis",
    description: "Push category-level spend patterns into collaborative tools.",
    destination: "google-sheets",
    filenamePrefix: "category-analysis"
  }
];

export const CLOUD_DESTINATION_LABELS: Record<CloudDestination, string> = {
  email: "Email Delivery",
  "google-sheets": "Google Sheets",
  "share-link": "Share Link",
  dropbox: "Dropbox",
  onedrive: "OneDrive",
  notion: "Notion"
};

export const CLOUD_CONNECTIVITY_CARDS: Array<{
  name: string;
  status: string;
  tone: "emerald" | "sky" | "amber" | "slate";
}> = [
  { name: "Dropbox", status: "Synced 2m ago", tone: "emerald" },
  { name: "OneDrive", status: "Sync available", tone: "sky" },
  { name: "Google Sheets", status: "Connected", tone: "amber" },
  { name: "Notion", status: "Awaiting sync", tone: "slate" }
];

export const CLOUD_CONNECTIVITY_TONE_CLASSES = {
  emerald: "border-emerald-200 bg-emerald-50 text-emerald-700",
  sky: "border-sky-200 bg-sky-50 text-sky-700",
  amber: "border-amber-200 bg-amber-50 text-amber-700",
  slate: "border-slate-200 bg-slate-100 text-slate-700"
} as const;

export const CLOUD_DESTINATION_ICONS: Record<CloudDestination, string> = {
  email: "Email",
  "google-sheets": "Sheets",
  "share-link": "Share",
  dropbox: "Dropbox",
  onedrive: "OneDrive",
  notion: "Notion"
};

export const createShareableLink = (templateId: string): string => {
  const token = Math.random().toString(36).slice(2, 10);
  return `https://exports.agilefin.app/share/${templateId}/${token}`;
};

export const createQrMatrix = (value: string, size = 17): boolean[][] => {
  const seed = value.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);

  return Array.from({ length: size }, (_, row) =>
    Array.from({ length: size }, (_, column) => ((row * 17 + column * 31 + seed) % 7) < 3)
  );
};

export const buildHistoryEntry = ({
  destination,
  templateId,
  recordCount,
  targetLabel,
  status = "completed"
}: Omit<CloudExportHistoryEntry, "id" | "createdAt" | "status"> & {
  status?: CloudExportHistoryEntry["status"];
}): CloudExportHistoryEntry => {
  return {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    destination,
    templateId,
    recordCount,
    targetLabel,
    status
  };
};

export const formatCloudTimestamp = (value: string) => {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit"
  }).format(new Date(value));
};

export const buildCloudTargetLabel = ({
  destination,
  emailAddress,
  sheetName,
  shareLink
}: {
  destination: CloudDestination;
  emailAddress: string;
  sheetName: string;
  shareLink: string;
}) => {
  if (destination === "email") {
    return emailAddress || "finance@team.example";
  }

  if (destination === "google-sheets") {
    return sheetName || "Expense Sync Board";
  }

  if (destination === "share-link") {
    return shareLink || "Pending link generation";
  }

  return CLOUD_DESTINATION_LABELS[destination];
};

export const applyTemplateToSchedule = (
  schedule: CloudExportSchedule,
  template: CloudExportTemplate
): CloudExportSchedule => {
  return {
    ...schedule,
    destination: template.destination,
    templateId: template.id
  };
};

export const simulateCloudExport = async ({
  destination,
  templateId,
  expenses,
  targetLabel
}: {
  destination: CloudDestination;
  templateId: CloudExportTemplate["id"];
  expenses: Expense[];
  targetLabel: string;
}): Promise<CloudExportHistoryEntry> => {
  await new Promise((resolve) => {
    window.setTimeout(resolve, 900);
  });

  return buildHistoryEntry({
    destination,
    templateId,
    recordCount: expenses.length,
    targetLabel
  });
};

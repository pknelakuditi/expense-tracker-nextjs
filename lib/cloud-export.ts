import {
  CloudDestination,
  CloudExportHistoryEntry,
  CloudExportSchedule,
  CloudExportTemplate,
  Expense
} from "@/lib/types";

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

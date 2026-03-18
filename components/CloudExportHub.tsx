"use client";

import { useEffect, useMemo, useState } from "react";
import {
  applyTemplateToSchedule,
  CLOUD_DESTINATION_LABELS,
  CLOUD_EXPORT_TEMPLATES,
  createQrMatrix,
  createShareableLink,
  simulateCloudExport
} from "@/lib/cloud-export";
import { Card, Label } from "@/components/ui";
import {
  getStoredCloudExportHistory,
  getStoredCloudExportSchedule,
  setStoredCloudExportHistory,
  setStoredCloudExportSchedule
} from "@/lib/storage";
import {
  CloudDestination,
  CloudExportHistoryEntry,
  CloudExportSchedule,
  CloudExportTemplate,
  Expense
} from "@/lib/types";
import { formatCurrency, formatDate } from "@/lib/utils";

type CloudExportHubProps = {
  expenses: Expense[];
  isOpen: boolean;
  onClose: () => void;
  processor?: typeof simulateCloudExport;
  shareLinkFactory?: typeof createShareableLink;
};

const connectivityCards: Array<{
  name: string;
  status: string;
  tone: string;
}> = [
  { name: "Dropbox", status: "Synced 2m ago", tone: "emerald" },
  { name: "OneDrive", status: "Sync available", tone: "sky" },
  { name: "Google Sheets", status: "Connected", tone: "amber" },
  { name: "Notion", status: "Awaiting sync", tone: "slate" }
];

const toneClasses: Record<string, string> = {
  emerald: "border-emerald-200 bg-emerald-50 text-emerald-700",
  sky: "border-sky-200 bg-sky-50 text-sky-700",
  amber: "border-amber-200 bg-amber-50 text-amber-700",
  slate: "border-slate-200 bg-slate-100 text-slate-700"
};

const destinationIcons: Record<CloudDestination, string> = {
  email: "Email",
  "google-sheets": "Sheets",
  "share-link": "Share",
  dropbox: "Dropbox",
  onedrive: "OneDrive",
  notion: "Notion"
};

const formatTimestamp = (value: string) => {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit"
  }).format(new Date(value));
};

const buildTargetLabel = ({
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

export const CloudExportHub = ({
  expenses,
  isOpen,
  onClose,
  processor = simulateCloudExport,
  shareLinkFactory = createShareableLink
}: CloudExportHubProps) => {
  const [selectedTemplate, setSelectedTemplate] = useState<CloudExportTemplate>(CLOUD_EXPORT_TEMPLATES[0]);
  const [selectedDestination, setSelectedDestination] = useState<CloudDestination>(CLOUD_EXPORT_TEMPLATES[0].destination);
  const [emailAddress, setEmailAddress] = useState("finance-team@example.com");
  const [sheetName, setSheetName] = useState("Expense Control Tower");
  const [shareLink, setShareLink] = useState("");
  const [shareNotice, setShareNotice] = useState<string | null>(null);
  const [history, setHistory] = useState<CloudExportHistoryEntry[]>([]);
  const [schedule, setSchedule] = useState<CloudExportSchedule>({
    enabled: false,
    frequency: "weekly",
    destination: "dropbox",
    templateId: "monthly-summary",
    timeLabel: "Every Friday at 8:00 AM"
  });
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    setHistory(getStoredCloudExportHistory());
    setSchedule(getStoredCloudExportSchedule());
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      setStoredCloudExportHistory(history);
    }
  }, [history, isOpen]);

  useEffect(() => {
    if (isOpen) {
      setStoredCloudExportSchedule(schedule);
    }
  }, [isOpen, schedule]);

  const qrMatrix = useMemo(() => (shareLink ? createQrMatrix(shareLink) : []), [shareLink]);
  const totalExportValue = useMemo(
    () => expenses.reduce((sum, expense) => sum + expense.amount, 0),
    [expenses]
  );

  const handleTemplateSelection = (template: CloudExportTemplate) => {
    setSelectedTemplate(template);
    setSelectedDestination(template.destination);
    setSchedule((current) => applyTemplateToSchedule(current, template));
  };

  const handleGenerateShareLink = async () => {
    const link = shareLinkFactory(selectedTemplate.id);
    setShareLink(link);
    setShareNotice("Secure link generated for sharing.");

    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(link);
    }
  };

  const handleLaunchExport = async () => {
    setIsProcessing(true);
    setShareNotice(null);

    try {
      const targetLabel = buildTargetLabel({
        destination: selectedDestination,
        emailAddress,
        sheetName,
        shareLink
      });
      const entry = await processor({
        destination: selectedDestination,
        templateId: selectedTemplate.id,
        expenses,
        targetLabel
      });

      setHistory((current) => [entry, ...current].slice(0, 8));
      setShareNotice(`Cloud export queued for ${CLOUD_DESTINATION_LABELS[selectedDestination]}.`);
    } finally {
      setIsProcessing(false);
    }
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/55 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label="Cloud export hub">
      <div className="min-h-screen px-3 py-3 sm:px-6 sm:py-6">
        <div className="mx-auto max-w-7xl rounded-[2rem] border border-slate-800 bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.16),_transparent_25%),linear-gradient(180deg,_#08111f_0%,_#0f172a_38%,_#111827_100%)] text-slate-100 shadow-2xl">
          <div className="flex flex-col gap-5 border-b border-white/10 px-6 py-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-300">Cloud Export</p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight">Connectivity Studio</h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-300">
                Deliver finance exports into cloud tools, generate secure share flows, and automate recurring backups.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <div className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-sm text-emerald-200">
                Sync health: Stable
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-slate-100 transition hover:bg-white/10"
              >
                Close
              </button>
            </div>
          </div>

          <div className="grid gap-5 px-6 py-6 xl:grid-cols-[1.15fr_0.9fr]">
            <div className="space-y-5">
              <Card className="border-white/10 bg-white/5 text-white shadow-none">
                <div className="grid gap-4 lg:grid-cols-3">
                  {CLOUD_EXPORT_TEMPLATES.map((template) => {
                    const active = template.id === selectedTemplate.id;

                    return (
                      <button
                        key={template.id}
                        type="button"
                        onClick={() => handleTemplateSelection(template)}
                        className={`rounded-3xl border p-4 text-left transition ${
                          active
                            ? "border-cyan-300/60 bg-cyan-400/10"
                            : "border-white/10 bg-slate-900/40 hover:border-white/20"
                        }`}
                      >
                        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-200">
                          {destinationIcons[template.destination]}
                        </p>
                        <h3 className="mt-3 text-lg font-semibold text-white">{template.name}</h3>
                        <p className="mt-2 text-sm text-slate-300">{template.description}</p>
                      </button>
                    );
                  })}
                </div>
              </Card>

              <div className="grid gap-5 lg:grid-cols-[1fr_0.95fr]">
                <Card className="border-white/10 bg-white/5 text-white shadow-none">
                  <h3 className="mb-4 text-lg font-semibold">Delivery Channel</h3>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {(Object.keys(CLOUD_DESTINATION_LABELS) as CloudDestination[]).map((destination) => {
                      const active = selectedDestination === destination;

                      return (
                      <button
                          key={destination}
                          type="button"
                          onClick={() => {
                            setSelectedDestination(destination);
                            setSchedule((current) => ({ ...current, destination }));
                          }}
                          className={`rounded-2xl border px-4 py-3 text-left transition ${
                            active
                              ? "border-cyan-300/60 bg-cyan-400/10"
                              : "border-white/10 bg-slate-900/30 hover:border-white/20"
                          }`}
                        >
                          <p className="text-sm font-semibold text-white">{CLOUD_DESTINATION_LABELS[destination]}</p>
                          <p className="mt-1 text-xs text-slate-300">{destinationIcons[destination]}</p>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-5 space-y-4">
                    {selectedDestination === "email" ? (
                      <div>
                        <Label htmlFor="cloud-email" text="Recipient Email" />
                        <input
                          id="cloud-email"
                          type="email"
                          value={emailAddress}
                          onChange={(event) => setEmailAddress(event.target.value)}
                          className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-300"
                        />
                      </div>
                    ) : null}

                    {selectedDestination === "google-sheets" ? (
                      <div>
                        <Label htmlFor="sheet-name" text="Google Sheet Name" />
                        <input
                          id="sheet-name"
                          type="text"
                          value={sheetName}
                          onChange={(event) => setSheetName(event.target.value)}
                          className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-300"
                        />
                      </div>
                    ) : null}

                    {selectedDestination === "share-link" ? (
                      <div className="rounded-3xl border border-white/10 bg-slate-950/50 p-4">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div>
                            <p className="text-sm font-semibold text-white">Secure Share Link</p>
                            <p className="mt-1 text-xs text-slate-300">Generate a private review link with QR access.</p>
                          </div>
                          <button
                            type="button"
                            onClick={handleGenerateShareLink}
                            className="rounded-full bg-cyan-300 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200"
                          >
                            Generate Link
                          </button>
                        </div>
                        {shareLink ? (
                          <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_120px]">
                            <div className="rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-sm text-cyan-100">
                              {shareLink}
                            </div>
                            <div className="grid h-[120px] grid-cols-[repeat(17,minmax(0,1fr))] gap-[2px] rounded-2xl border border-white/10 bg-white p-3">
                              {qrMatrix.flatMap((row, rowIndex) =>
                                row.map((cell, columnIndex) => (
                                  <div
                                    key={`${rowIndex}-${columnIndex}`}
                                    className={cell ? "bg-slate-950" : "bg-white"}
                                  />
                                ))
                              )}
                            </div>
                          </div>
                        ) : null}
                      </div>
                    ) : null}
                  </div>
                </Card>

                <Card className="border-white/10 bg-white/5 text-white shadow-none">
                  <h3 className="mb-4 text-lg font-semibold">Automation</h3>
                  <div className="space-y-4">
                    <label className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-950/40 px-4 py-3">
                      <div>
                        <p className="text-sm font-semibold text-white">Automatic Backup Scheduling</p>
                        <p className="mt-1 text-xs text-slate-300">Queue recurring exports in the background.</p>
                      </div>
                      <input
                        type="checkbox"
                        checked={schedule.enabled}
                        onChange={(event) => setSchedule((current) => ({ ...current, enabled: event.target.checked }))}
                        className="h-4 w-4 accent-cyan-300"
                      />
                    </label>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <Label htmlFor="backup-frequency" text="Frequency" />
                        <select
                          id="backup-frequency"
                          value={schedule.frequency}
                          onChange={(event) =>
                            setSchedule((current) => ({
                              ...current,
                              frequency: event.target.value as CloudExportSchedule["frequency"]
                            }))
                          }
                          className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-300"
                        >
                          <option value="daily">Daily</option>
                          <option value="weekly">Weekly</option>
                          <option value="monthly">Monthly</option>
                        </select>
                      </div>
                      <div>
                        <Label htmlFor="backup-time" text="Schedule Label" />
                        <input
                          id="backup-time"
                          type="text"
                          value={schedule.timeLabel}
                          onChange={(event) => setSchedule((current) => ({ ...current, timeLabel: event.target.value }))}
                          className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-300"
                        />
                      </div>
                    </div>

                    <div className="rounded-2xl border border-cyan-300/20 bg-cyan-300/10 px-4 py-3 text-sm text-cyan-100">
                      {schedule.enabled
                        ? `Next ${schedule.frequency} backup routes ${selectedTemplate.name} to ${CLOUD_DESTINATION_LABELS[schedule.destination]}.`
                        : "Scheduling is paused. Enable it to keep a background backup cadence."}
                    </div>
                  </div>
                </Card>
              </div>

              <Card className="border-white/10 bg-white/5 text-white shadow-none">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold">Launch Cloud Export</h3>
                    <p className="mt-1 text-sm text-slate-300">
                      Push {expenses.length} records worth {formatCurrency(totalExportValue)} into connected workflows.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleLaunchExport}
                    disabled={!expenses.length || isProcessing}
                    className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-100 disabled:cursor-not-allowed disabled:bg-slate-400"
                  >
                    {isProcessing ? "Processing in Cloud..." : "Launch Export"}
                  </button>
                </div>

                {shareNotice ? (
                  <div className="mt-4 rounded-2xl border border-emerald-300/20 bg-emerald-300/10 px-4 py-3 text-sm text-emerald-100">
                    {shareNotice}
                  </div>
                ) : null}
              </Card>
            </div>

            <div className="space-y-5">
              <Card className="border-white/10 bg-white/5 text-white shadow-none">
                <h3 className="mb-4 text-lg font-semibold">Service Connectivity</h3>
                <div className="space-y-3">
                  {connectivityCards.map((integration) => (
                    <div
                      key={integration.name}
                      className={`rounded-2xl border px-4 py-3 ${toneClasses[integration.tone]}`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-sm font-semibold">{integration.name}</span>
                        <span className="text-xs font-medium">{integration.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="border-white/10 bg-white/5 text-white shadow-none">
                <h3 className="mb-4 text-lg font-semibold">Cloud Preview</h3>
                <div className="space-y-3 text-sm text-slate-200">
                  <div className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3">
                    <p className="text-xs uppercase tracking-[0.25em] text-cyan-200">Template</p>
                    <p className="mt-2 text-base font-semibold text-white">{selectedTemplate.name}</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3">
                    <p className="text-xs uppercase tracking-[0.25em] text-cyan-200">Primary Destination</p>
                    <p className="mt-2 text-base font-semibold text-white">{CLOUD_DESTINATION_LABELS[selectedDestination]}</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3">
                    <p className="text-xs uppercase tracking-[0.25em] text-cyan-200">Latest Expense Date</p>
                    <p className="mt-2 text-base font-semibold text-white">
                      {expenses[0] ? formatDate(expenses[0].date) : "No data"}
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="border-white/10 bg-white/5 text-white shadow-none">
                <h3 className="mb-4 text-lg font-semibold">Export History</h3>
                {history.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-white/15 bg-slate-950/40 px-4 py-6 text-sm text-slate-300">
                    No cloud deliveries yet. Launch one to seed your activity trail.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {history.map((entry) => (
                      <div key={entry.id} className="rounded-2xl border border-white/10 bg-slate-950/45 px-4 py-3">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="text-sm font-semibold text-white">
                              {CLOUD_DESTINATION_LABELS[entry.destination]}
                            </p>
                            <p className="mt-1 text-xs text-slate-400">
                              {entry.targetLabel} • {entry.recordCount} records
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-xs uppercase tracking-[0.25em] text-cyan-200">{entry.status}</p>
                            <p className="mt-1 text-xs text-slate-400">{formatTimestamp(entry.createdAt)}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

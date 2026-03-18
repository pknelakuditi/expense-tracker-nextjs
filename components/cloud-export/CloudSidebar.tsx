import { Card } from "@/components/ui";
import {
  CLOUD_CONNECTIVITY_CARDS,
  CLOUD_CONNECTIVITY_TONE_CLASSES,
  CLOUD_DESTINATION_LABELS,
  formatCloudTimestamp
} from "@/lib/cloud-export";
import { CloudDestination, CloudExportHistoryEntry } from "@/lib/types";
import { formatDate } from "@/lib/utils";

type CloudSidebarProps = {
  selectedTemplateName: string;
  selectedDestination: CloudDestination;
  latestExpenseDate?: string;
  history: CloudExportHistoryEntry[];
};

export const CloudSidebar = ({
  selectedTemplateName,
  selectedDestination,
  latestExpenseDate,
  history
}: CloudSidebarProps) => {
  return (
    <div className="space-y-5">
      <Card className="border-white/10 bg-white/5 text-white shadow-none">
        <h3 className="mb-4 text-lg font-semibold">Service Connectivity</h3>
        <div className="space-y-3">
          {CLOUD_CONNECTIVITY_CARDS.map((integration) => (
            <div
              key={integration.name}
              className={`rounded-2xl border px-4 py-3 ${CLOUD_CONNECTIVITY_TONE_CLASSES[integration.tone]}`}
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
            <p className="mt-2 text-base font-semibold text-white">{selectedTemplateName}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3">
            <p className="text-xs uppercase tracking-[0.25em] text-cyan-200">Primary Destination</p>
            <p className="mt-2 text-base font-semibold text-white">{CLOUD_DESTINATION_LABELS[selectedDestination]}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3">
            <p className="text-xs uppercase tracking-[0.25em] text-cyan-200">Latest Expense Date</p>
            <p className="mt-2 text-base font-semibold text-white">
              {latestExpenseDate ? formatDate(latestExpenseDate) : "No data"}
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
                    <p className="mt-1 text-xs text-slate-400">{formatCloudTimestamp(entry.createdAt)}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
};

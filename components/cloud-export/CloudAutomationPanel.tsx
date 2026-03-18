import { Card, Label } from "@/components/ui";
import { CLOUD_DESTINATION_LABELS } from "@/lib/cloud-export";
import { CloudExportSchedule } from "@/lib/types";

type CloudAutomationPanelProps = {
  schedule: CloudExportSchedule;
  selectedTemplateName: string;
  onScheduleChange: (updater: (current: CloudExportSchedule) => CloudExportSchedule) => void;
};

export const CloudAutomationPanel = ({
  schedule,
  selectedTemplateName,
  onScheduleChange
}: CloudAutomationPanelProps) => {
  return (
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
            onChange={(event) => onScheduleChange((current) => ({ ...current, enabled: event.target.checked }))}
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
                onScheduleChange((current) => ({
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
              onChange={(event) => onScheduleChange((current) => ({ ...current, timeLabel: event.target.value }))}
              className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-300"
            />
          </div>
        </div>

        <div className="rounded-2xl border border-cyan-300/20 bg-cyan-300/10 px-4 py-3 text-sm text-cyan-100">
          {schedule.enabled
            ? `Next ${schedule.frequency} backup routes ${selectedTemplateName} to ${CLOUD_DESTINATION_LABELS[schedule.destination]}.`
            : "Scheduling is paused. Enable it to keep a background backup cadence."}
        </div>
      </div>
    </Card>
  );
};

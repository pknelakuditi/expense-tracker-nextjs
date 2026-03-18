import { Card } from "@/components/ui";
import { formatCurrency } from "@/lib/utils";

type CloudLaunchPanelProps = {
  expenseCount: number;
  totalExportValue: number;
  isProcessing: boolean;
  shareNotice: string | null;
  onLaunchExport: () => Promise<void>;
};

export const CloudLaunchPanel = ({
  expenseCount,
  totalExportValue,
  isProcessing,
  shareNotice,
  onLaunchExport
}: CloudLaunchPanelProps) => {
  return (
    <Card className="border-white/10 bg-white/5 text-white shadow-none">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold">Launch Cloud Export</h3>
          <p className="mt-1 text-sm text-slate-300">
            Push {expenseCount} records worth {formatCurrency(totalExportValue)} into connected workflows.
          </p>
        </div>
        <button
          type="button"
          onClick={onLaunchExport}
          disabled={!expenseCount || isProcessing}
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
  );
};

type CloudExportHeaderProps = {
  onClose: () => void;
};

export const CloudExportHeader = ({ onClose }: CloudExportHeaderProps) => {
  return (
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
  );
};

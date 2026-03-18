import { Expense } from "@/lib/types";

type TopBarProps = {
  onExport: (expenses: Expense[]) => void;
  expenses: Expense[];
};

export const TopBar = ({ onExport, expenses }: TopBarProps) => {
  return (
    <header className="mb-6 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-soft backdrop-blur sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Expense Tracker</h1>
        <p className="mt-1 text-sm text-slate-600">Track, analyze, and export your personal spending.</p>
      </div>
      <button
        type="button"
        onClick={() => onExport(expenses)}
        className="rounded-xl bg-accent-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-accent-500 disabled:cursor-not-allowed disabled:bg-slate-300"
        disabled={!expenses.length}
      >
        Export CSV
      </button>
    </header>
  );
};

import { Expense } from "@/lib/types";

type TopBarProps = {
  onExport: (expenses: Expense[]) => void;
  expenses: Expense[];
  allExpensesCount: number;
  onSeedSampleExpenses: () => void;
  onClearExpenses: () => void;
};

export const TopBar = ({
  onExport,
  expenses,
  allExpensesCount,
  onSeedSampleExpenses,
  onClearExpenses
}: TopBarProps) => {
  const handleClearExpenses = () => {
    if (window.confirm("Delete all saved expenses? This action cannot be undone.")) {
      onClearExpenses();
    }
  };

  return (
    <header className="mb-6 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-soft backdrop-blur sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Expense Tracker</h1>
        <p className="mt-1 text-sm text-slate-600">Track, analyze, and export your personal spending.</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {!allExpensesCount ? (
          <button
            type="button"
            onClick={onSeedSampleExpenses}
            className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            Load Demo Data
          </button>
        ) : null}
        <button
          type="button"
          onClick={() => onExport(expenses)}
          className="rounded-xl bg-accent-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-accent-500 disabled:cursor-not-allowed disabled:bg-slate-300"
          disabled={!expenses.length}
        >
          Export CSV
        </button>
        <button
          type="button"
          onClick={handleClearExpenses}
          className="rounded-xl border border-rose-300 px-4 py-2 text-sm font-medium text-rose-700 transition hover:bg-rose-50 disabled:cursor-not-allowed disabled:border-slate-200 disabled:text-slate-400"
          disabled={!allExpensesCount}
        >
          Clear All
        </button>
      </div>
    </header>
  );
};

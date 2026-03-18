import { Expense } from "@/lib/types";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Card } from "@/components/ui";

type ExpenseListProps = {
  expenses: Expense[];
  onEdit: (expense: Expense) => void;
  onDelete: (expenseId: string) => void;
  onDuplicate: (expenseId: string) => void;
};

export const ExpenseList = ({ expenses, onEdit, onDelete, onDuplicate }: ExpenseListProps) => {
  return (
    <Card title="Expenses">
      {expenses.length === 0 ? (
        <p className="text-sm text-slate-500">No expenses match the selected filters.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-left text-xs uppercase tracking-wide text-slate-500">
                <th className="px-3 py-3 font-semibold">Date</th>
                <th className="px-3 py-3 font-semibold">Description</th>
                <th className="px-3 py-3 font-semibold">Category</th>
                <th className="px-3 py-3 font-semibold">Amount</th>
                <th className="px-3 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {expenses.map((expense) => (
                <tr key={expense.id} className="border-b border-slate-100 text-sm text-slate-700">
                  <td className="px-3 py-3">{formatDate(expense.date)}</td>
                  <td className="px-3 py-3">{expense.description}</td>
                  <td className="px-3 py-3">{expense.category}</td>
                  <td className="px-3 py-3 font-semibold">{formatCurrency(expense.amount)}</td>
                  <td className="px-3 py-3">
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => onEdit(expense)}
                        className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => onDuplicate(expense.id)}
                        className="rounded-lg border border-sky-300 px-3 py-1.5 text-xs font-medium text-sky-700 transition hover:bg-sky-50"
                      >
                        Duplicate
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(expense.id)}
                        className="rounded-lg border border-rose-300 px-3 py-1.5 text-xs font-medium text-rose-700 transition hover:bg-rose-50"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
};

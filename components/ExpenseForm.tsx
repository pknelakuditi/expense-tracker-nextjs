"use client";

import { useEffect, useMemo, useState } from "react";
import { EXPENSE_CATEGORIES, Expense, ExpenseInput } from "@/lib/types";
import { expenseSchema, type ExpenseFormErrors } from "@/lib/validation";
import { Card, ErrorText, Label } from "@/components/ui";

type ExpenseFormProps = {
  onSubmit: (input: ExpenseInput, editingId?: string) => void;
  editingExpense: Expense | null;
  onCancelEdit: () => void;
};

const getDefaultForm = (): ExpenseInput => ({
  date: new Date().toISOString().slice(0, 10),
  amount: "",
  category: "Food",
  description: ""
});

export const ExpenseForm = ({ onSubmit, editingExpense, onCancelEdit }: ExpenseFormProps) => {
  const [form, setForm] = useState<ExpenseInput>(getDefaultForm());
  const [errors, setErrors] = useState<ExpenseFormErrors>({});
  const [status, setStatus] = useState<string | null>(null);

  useEffect(() => {
    if (!editingExpense) {
      return;
    }

    setForm({
      date: editingExpense.date,
      amount: editingExpense.amount.toString(),
      category: editingExpense.category,
      description: editingExpense.description
    });
    setErrors({});
    setStatus(null);
  }, [editingExpense]);

  const buttonText = useMemo(() => (editingExpense ? "Update Expense" : "Add Expense"), [editingExpense]);

  const handleChange = <K extends keyof ExpenseInput>(key: K, value: ExpenseInput[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
    setStatus(null);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const result = expenseSchema.safeParse(form);

    if (!result.success) {
      const formatted = result.error.flatten().fieldErrors;
      setErrors({
        date: formatted.date?.[0],
        amount: formatted.amount?.[0],
        category: formatted.category?.[0],
        description: formatted.description?.[0]
      });
      return;
    }

    onSubmit(result.data, editingExpense?.id);
    setErrors({});
    setStatus(editingExpense ? "Expense updated." : "Expense added.");

    if (editingExpense) {
      return;
    }

    setForm(getDefaultForm());
  };

  const handleCancel = () => {
    setForm(getDefaultForm());
    setErrors({});
    setStatus(null);
    onCancelEdit();
  };

  return (
    <Card title={editingExpense ? "Edit Expense" : "Add Expense"}>
      <form className="space-y-4" onSubmit={handleSubmit} noValidate>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="date" text="Date" />
            <input
              id="date"
              type="date"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
              value={form.date}
              onChange={(event) => handleChange("date", event.target.value)}
            />
            <ErrorText message={errors.date} />
          </div>
          <div>
            <Label htmlFor="amount" text="Amount" />
            <input
              id="amount"
              type="number"
              min="0"
              step="0.01"
              placeholder="0.00"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
              value={form.amount}
              onChange={(event) => handleChange("amount", event.target.value)}
            />
            <ErrorText message={errors.amount} />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="category" text="Category" />
            <select
              id="category"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
              value={form.category}
              onChange={(event) => handleChange("category", event.target.value as ExpenseInput["category"])}
            >
              {EXPENSE_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
            <ErrorText message={errors.category} />
          </div>
          <div>
            <Label htmlFor="description" text="Description" />
            <input
              id="description"
              type="text"
              maxLength={120}
              placeholder="Lunch, fuel, subscription..."
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
              value={form.description}
              onChange={(event) => handleChange("description", event.target.value)}
            />
            <ErrorText message={errors.description} />
          </div>
        </div>

        {status ? <p className="text-sm text-emerald-700">{status}</p> : null}

        <div className="flex flex-wrap gap-2">
          <button
            type="submit"
            className="rounded-xl bg-brand-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-brand-700"
          >
            {buttonText}
          </button>
          {editingExpense ? (
            <button
              type="button"
              className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
              onClick={handleCancel}
            >
              Cancel Edit
            </button>
          ) : null}
        </div>
      </form>
    </Card>
  );
};

"use client";

import { EXPENSE_CATEGORIES, ExpenseFilters } from "@/lib/types";
import { Card, Label } from "@/components/ui";

type ExpenseFiltersProps = {
  filters: ExpenseFilters;
  onChange: (filters: ExpenseFilters) => void;
};

export const ExpenseFiltersPanel = ({ filters, onChange }: ExpenseFiltersProps) => {
  const update = <K extends keyof ExpenseFilters>(key: K, value: ExpenseFilters[K]) => {
    onChange({ ...filters, [key]: value });
  };

  return (
    <Card title="Filters" className="h-full">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Label htmlFor="query" text="Search" />
          <input
            id="query"
            type="text"
            placeholder="Search description"
            value={filters.query}
            onChange={(event) => update("query", event.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
          />
        </div>
        <div>
          <Label htmlFor="filter-category" text="Category" />
          <select
            id="filter-category"
            value={filters.category}
            onChange={(event) => update("category", event.target.value as ExpenseFilters["category"])}
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
          >
            <option value="All">All</option>
            {EXPENSE_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
        <div>
          <Label htmlFor="start-date" text="Start Date" />
          <input
            id="start-date"
            type="date"
            value={filters.startDate}
            onChange={(event) => update("startDate", event.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
          />
        </div>
        <div>
          <Label htmlFor="end-date" text="End Date" />
          <input
            id="end-date"
            type="date"
            value={filters.endDate}
            onChange={(event) => update("endDate", event.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
          />
        </div>
      </div>
    </Card>
  );
};

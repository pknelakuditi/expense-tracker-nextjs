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

  const clearFilters = () => {
    onChange({
      query: "",
      category: "All",
      startDate: "",
      endDate: "",
      sortBy: "date",
      sortOrder: "desc"
    });
  };

  return (
    <Card title="Filters" className="h-full">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <div>
          <Label htmlFor="query" text="Search" />
          <input
            id="query"
            type="text"
            placeholder="Search description or category"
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
        <div>
          <Label htmlFor="sort-by" text="Sort By" />
          <select
            id="sort-by"
            value={filters.sortBy}
            onChange={(event) => update("sortBy", event.target.value as ExpenseFilters["sortBy"])}
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
          >
            <option value="date">Date</option>
            <option value="amount">Amount</option>
            <option value="category">Category</option>
            <option value="description">Description</option>
          </select>
        </div>
        <div>
          <Label htmlFor="sort-order" text="Sort Order" />
          <select
            id="sort-order"
            value={filters.sortOrder}
            onChange={(event) => update("sortOrder", event.target.value as ExpenseFilters["sortOrder"])}
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
          >
            <option value="desc">Descending</option>
            <option value="asc">Ascending</option>
          </select>
        </div>
        <div className="flex items-end">
          <button
            type="button"
            onClick={clearFilters}
            className="w-full rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            Reset Filters
          </button>
        </div>
      </div>
    </Card>
  );
};

"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { Card } from "@/components/ui";
import { Expense } from "@/lib/types";
import { formatCurrency, getMonthKey } from "@/lib/utils";

const CHART_COLORS = ["#2563eb", "#0ea5e9", "#0891b2", "#14b8a6", "#10b981", "#22c55e"];

type ExpenseChartsProps = {
  expenses: Expense[];
};

export const ExpenseCharts = ({ expenses }: ExpenseChartsProps) => {
  const categoryData = Object.values(
    expenses.reduce<Record<string, { name: string; value: number }>>((acc, expense) => {
      if (!acc[expense.category]) {
        acc[expense.category] = { name: expense.category, value: 0 };
      }
      acc[expense.category].value += expense.amount;
      return acc;
    }, {})
  );

  const monthData = Object.values(
    expenses.reduce<Record<string, { month: string; spending: number }>>((acc, expense) => {
      const month = getMonthKey(expense.date);
      if (!acc[month]) {
        acc[month] = { month, spending: 0 };
      }
      acc[month].spending += expense.amount;
      return acc;
    }, {})
  ).sort((a, b) => a.month.localeCompare(b.month));

  return (
    <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
      <Card title="Spending by Category" className="min-h-[320px]">
        {categoryData.length ? (
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={categoryData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={85} label>
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${entry.name}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value: number) => formatCurrency(value)} />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <p className="text-sm text-slate-500">Add expenses to view category trends.</p>
        )}
      </Card>

      <Card title="Monthly Spending" className="min-h-[320px]">
        {monthData.length ? (
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={monthData} margin={{ left: 8, right: 8 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value: number) => formatCurrency(value)} />
              <Bar dataKey="spending" fill="#2563eb" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <p className="text-sm text-slate-500">Add expenses to view monthly patterns.</p>
        )}
      </Card>
    </div>
  );
};

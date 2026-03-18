import { Card } from "@/components/ui";
import { formatCurrency } from "@/lib/utils";

type SummaryCardsProps = {
  totalSpending: number;
  monthlySpending: number;
  topCategory: [string, number] | null;
  expenseCount: number;
};

export const SummaryCards = ({
  totalSpending,
  monthlySpending,
  topCategory,
  expenseCount
}: SummaryCardsProps) => {
  const cards = [
    { label: "Total Spending", value: formatCurrency(totalSpending) },
    { label: "This Month", value: formatCurrency(monthlySpending) },
    {
      label: "Top Category",
      value: topCategory ? `${topCategory[0]} (${formatCurrency(topCategory[1])})` : "No data"
    },
    { label: "Expenses", value: expenseCount.toString() }
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <Card key={card.label} className="bg-gradient-to-br from-white via-slate-50 to-sky-50">
          <p className="text-sm font-medium text-slate-600">{card.label}</p>
          <p className="mt-2 text-2xl font-semibold text-slate-900">{card.value}</p>
        </Card>
      ))}
    </div>
  );
};

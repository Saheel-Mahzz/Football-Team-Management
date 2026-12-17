import type { BudgetSummary } from "@/types/budget";

interface BudgetSummaryCardProps {
  summary: BudgetSummary;
}

function formatNpr(amount: number): string {
  return `Rs. ${amount.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export default function BudgetSummaryCard({
  summary,
}: BudgetSummaryCardProps) {
  return (
    <section className="grid gap-3 sm:grid-cols-3">
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <p className="text-sm text-slate-500">Total income</p>
        <p className="mt-1 text-xl font-bold text-emerald-600">
          {formatNpr(summary.income)}
        </p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <p className="text-sm text-slate-500">Total expenses</p>
        <p className="mt-1 text-xl font-bold text-red-600">
          {formatNpr(summary.expenses)}
        </p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <p className="text-sm text-slate-500">Balance</p>
        <p
          className={
            summary.balance >= 0
              ? "mt-1 text-xl font-bold text-slate-900"
              : "mt-1 text-xl font-bold text-red-600"
          }
        >
          {formatNpr(summary.balance)}
        </p>
      </div>
    </section>
  );
}

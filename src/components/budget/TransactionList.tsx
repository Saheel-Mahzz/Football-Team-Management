import type { Transaction } from "@/types/budget";

interface TransactionListProps {
  transactions: readonly Transaction[];
  onDeleteTransaction: (id: string) => void;
}

function formatNpr(amount: number): string {
  return `Rs. ${amount.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export default function TransactionList({
  transactions,
  onDeleteTransaction,
}: TransactionListProps) {
  if (transactions.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-10 text-center text-sm text-slate-500">
        No transactions match the selected filters.
      </div>
    );
  }

  return (
    <ul className="grid gap-3">
      {transactions.map((transaction) => (
        <li
          key={transaction.id}
          className="grid gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-[1fr_auto_auto] sm:items-center"
        >
          <div className="min-w-0">
            <p className="truncate font-semibold text-slate-900">
              {transaction.title}
            </p>
            <p className="text-sm text-slate-500">
              {transaction.category} · {transaction.date}
            </p>
          </div>

          <p
            className={
              transaction.type === "income"
                ? "font-semibold text-emerald-600"
                : "font-semibold text-red-600"
            }
          >
            {transaction.type === "income" ? "+" : "-"}
            {formatNpr(transaction.amount)}
          </p>

          <button
            type="button"
            onClick={() => onDeleteTransaction(transaction.id)}
            className="rounded-lg border border-red-200 px-3 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50"
            aria-label={`Delete ${transaction.title}`}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}

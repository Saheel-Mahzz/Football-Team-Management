import { useState, type FormEvent } from "react";

import type {
  TransactionCategory,
  TransactionDraft,
  TransactionType,
} from "@/types/budget";

interface TransactionFormProps {
  onAddTransaction: (draft: TransactionDraft) => boolean;
}

const CATEGORIES: readonly TransactionCategory[] = [
  "Salary",
  "Food",
  "Transport",
  "Housing",
  "Utilities",
  "Entertainment",
  "Other",
];

function getToday(): string {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export default function TransactionForm({
  onAddTransaction,
}: TransactionFormProps) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState<TransactionType>("expense");
  const [category, setCategory] = useState<TransactionCategory>("Food");
  const [date, setDate] = useState(getToday);
  const [error, setError] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const parsedAmount = Number(amount);
    if (!title.trim()) {
      setError("Enter a title.");
      return;
    }
    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      setError("Enter an amount greater than 0.");
      return;
    }
    if (!date) {
      setError("Choose a date.");
      return;
    }

    const added = onAddTransaction({
      title: title.trim(),
      amount: parsedAmount,
      type,
      category,
      date,
    });

    if (!added) {
      setError("Could not add the transaction.");
      return;
    }

    setTitle("");
    setAmount("");
    setType("expense");
    setCategory("Food");
    setDate(getToday());
    setError("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6"
    >
      <h2 className="text-lg font-semibold text-slate-900">Add transaction</h2>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1 text-sm font-medium text-slate-700">
          Title
          <input
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-2 font-normal text-slate-900 outline-none focus:border-slate-500"
            placeholder="Groceries"
          />
        </label>

        <label className="grid gap-1 text-sm font-medium text-slate-700">
          Amount (NPR)
          <input
            type="number"
            min="0"
            step="0.01"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-2 font-normal text-slate-900 outline-none focus:border-slate-500"
            placeholder="0.00"
          />
        </label>

        <label className="grid gap-1 text-sm font-medium text-slate-700">
          Type
          <select
            value={type}
            onChange={(event) =>
              setType(event.target.value as TransactionType)
            }
            className="rounded-lg border border-slate-300 px-3 py-2 font-normal text-slate-900 outline-none focus:border-slate-500"
          >
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </label>

        <label className="grid gap-1 text-sm font-medium text-slate-700">
          Category
          <select
            value={category}
            onChange={(event) =>
              setCategory(event.target.value as TransactionCategory)
            }
            className="rounded-lg border border-slate-300 px-3 py-2 font-normal text-slate-900 outline-none focus:border-slate-500"
          >
            {CATEGORIES.map((categoryOption) => (
              <option key={categoryOption} value={categoryOption}>
                {categoryOption}
              </option>
            ))}
          </select>
        </label>

        <label className="grid gap-1 text-sm font-medium text-slate-700 sm:col-span-2">
          Date
          <input
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-2 font-normal text-slate-900 outline-none focus:border-slate-500"
          />
        </label>
      </div>

      {error && (
        <p role="alert" className="text-sm font-medium text-red-600">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
      >
        Add transaction
      </button>
    </form>
  );
}

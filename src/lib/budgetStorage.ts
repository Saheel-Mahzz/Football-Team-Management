import type { Transaction, TransactionCategory, TransactionType } from "@/types/budget";

export const BUDGET_STORAGE_KEY = "personal-budget-transactions";

const TRANSACTION_TYPES: readonly TransactionType[] = ["income", "expense"];

const TRANSACTION_CATEGORIES: readonly TransactionCategory[] = [
  "Salary",
  "Food",
  "Transport",
  "Housing",
  "Utilities",
  "Entertainment",
  "Other",
];

function isValidDate(date: string): boolean {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);

  if (!match) {
    return false;
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const parsed = new Date(Date.UTC(year, month - 1, day));

  return (
    parsed.getUTCFullYear() === year &&
    parsed.getUTCMonth() === month - 1 &&
    parsed.getUTCDate() === day
  );
}

function isTransaction(value: unknown): value is Transaction {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const transaction = value as Partial<Transaction>;

  return (
    typeof transaction.id === "string" &&
    transaction.id.length > 0 &&
    typeof transaction.title === "string" &&
    transaction.title.trim().length > 0 &&
    typeof transaction.amount === "number" &&
    Number.isFinite(transaction.amount) &&
    transaction.amount > 0 &&
    typeof transaction.type === "string" &&
    TRANSACTION_TYPES.includes(transaction.type as TransactionType) &&
    typeof transaction.category === "string" &&
    TRANSACTION_CATEGORIES.includes(transaction.category as TransactionCategory) &&
    typeof transaction.date === "string" &&
    isValidDate(transaction.date)
  );
}

export function loadTransactions(): Transaction[] {
  try {
    const storedValue = localStorage.getItem(BUDGET_STORAGE_KEY);

    if (!storedValue) {
      return [];
    }

    const parsedValue: unknown = JSON.parse(storedValue);

    if (!Array.isArray(parsedValue)) {
      return [];
    }

    return parsedValue.filter(isTransaction);
  } catch {
    return [];
  }
}

export function saveTransactions(transactions: readonly Transaction[]): boolean {
  try {
    localStorage.setItem(BUDGET_STORAGE_KEY, JSON.stringify(transactions));
    return true;
  } catch {
    return false;
  }
}

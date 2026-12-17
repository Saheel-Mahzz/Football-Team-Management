import { useEffect, useState } from "react";

import { loadTransactions, saveTransactions } from "@/lib/budgetStorage";
import type {
  BudgetSummary,
  Transaction,
  TransactionCategoryFilter,
  TransactionDraft,
  TransactionFilters,
  TransactionTypeFilter,
} from "@/types/budget";

export function useBudget() {
  const [transactions, setTransactions] = useState<Transaction[]>(() =>
    loadTransactions(),
  );
  const [filters, setFilters] = useState<TransactionFilters>({
    type: "all",
    category: "all",
  });
  const [storageError, setStorageError] = useState(false);

  useEffect(() => {
    const didSave = saveTransactions(transactions);
    const timeoutId = window.setTimeout(() => {
      setStorageError(!didSave);
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [transactions]);

  const addTransaction = (draft: TransactionDraft): boolean => {
    const title = draft.title.trim();

    if (!title || !Number.isFinite(draft.amount) || draft.amount <= 0) {
      return false;
    }

    const transaction: Transaction = {
      ...draft,
      id: crypto.randomUUID(),
      title,
    };

    setTransactions((currentTransactions) => [
      ...currentTransactions,
      transaction,
    ]);
    return true;
  };

  const deleteTransaction = (id: string): void => {
    setTransactions((currentTransactions) =>
      currentTransactions.filter((transaction) => transaction.id !== id),
    );
  };

  const setTypeFilter = (type: TransactionTypeFilter): void => {
    setFilters((currentFilters) => ({ ...currentFilters, type }));
  };

  const setCategoryFilter = (category: TransactionCategoryFilter): void => {
    setFilters((currentFilters) => ({ ...currentFilters, category }));
  };

  const summary = transactions.reduce<BudgetSummary>(
    (totals, transaction) => {
      if (transaction.type === "income") {
        totals.income += transaction.amount;
      } else {
        totals.expenses += transaction.amount;
      }

      totals.balance = totals.income - totals.expenses;
      return totals;
    },
    { income: 0, expenses: 0, balance: 0 },
  );

  const filteredTransactions = transactions.filter((transaction) => {
    const matchesType =
      filters.type === "all" || transaction.type === filters.type;
    const matchesCategory =
      filters.category === "all" ||
      transaction.category === filters.category;

    return matchesType && matchesCategory;
  });

  return {
    transactions,
    storageError,
    filters,
    setFilters,
    setTypeFilter,
    setCategoryFilter,
    summary,
    filteredTransactions,
    addTransaction,
    deleteTransaction,
  };
}

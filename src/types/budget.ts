export type TransactionType = "income" | "expense";

export type TransactionCategory =
  | "Salary"
  | "Food"
  | "Transport"
  | "Housing"
  | "Utilities"
  | "Entertainment"
  | "Other";

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  type: TransactionType;
  category: TransactionCategory;
  date: string;
}

export type TransactionDraft = Omit<Transaction, "id">;

export type TransactionTypeFilter = "all" | TransactionType;
export type TransactionCategoryFilter = "all" | TransactionCategory;

export interface TransactionFilters {
  type: TransactionTypeFilter;
  category: TransactionCategoryFilter;
}

export interface BudgetSummary {
  income: number;
  expenses: number;
  balance: number;
}

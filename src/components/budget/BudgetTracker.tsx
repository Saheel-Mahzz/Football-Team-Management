import BudgetSummaryCard from "@/components/budget/BudgetSummaryCard";
import TransactionFilters from "@/components/budget/TransactionFilters";
import TransactionForm from "@/components/budget/TransactionForm";
import TransactionList from "@/components/budget/TransactionList";
import { useBudget } from "@/hooks/useBudget";

export default function BudgetTracker() {
  const {
    storageError,
    filters,
    setTypeFilter,
    setCategoryFilter,
    summary,
    filteredTransactions,
    addTransaction,
    deleteTransaction,
  } = useBudget();

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-6 sm:px-6">
      <div className="mx-auto grid max-w-5xl gap-6">
        <header>
          <h1 className="text-2xl font-bold text-slate-900">
            Personal Budget Tracker
          </h1>
        </header>

        {storageError && (
          <p
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
          >
            Could not save transactions in this browser.
          </p>
        )}

        <BudgetSummaryCard summary={summary} />
        <TransactionForm onAddTransaction={addTransaction} />

        <section className="grid gap-4">
          <h2 className="text-lg font-semibold text-slate-900">
            Transactions
          </h2>
          <TransactionFilters
            filters={filters}
            onTypeChange={setTypeFilter}
            onCategoryChange={setCategoryFilter}
          />
          <TransactionList
            transactions={filteredTransactions}
            onDeleteTransaction={deleteTransaction}
          />
        </section>
      </div>
    </main>
  );
}

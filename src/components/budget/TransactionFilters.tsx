import type {
  TransactionCategoryFilter,
  TransactionFilters as Filters,
  TransactionTypeFilter,
} from "@/types/budget";

interface TransactionFiltersProps {
  filters: Filters;
  onTypeChange: (type: TransactionTypeFilter) => void;
  onCategoryChange: (category: TransactionCategoryFilter) => void;
}

const CATEGORIES: readonly Exclude<TransactionCategoryFilter, "all">[] = [
  "Salary",
  "Food",
  "Transport",
  "Housing",
  "Utilities",
  "Entertainment",
  "Other",
];

export default function TransactionFilters({
  filters,
  onTypeChange,
  onCategoryChange,
}: TransactionFiltersProps) {
  return (
    <div className="grid gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-2">
      <label className="grid gap-1 text-sm font-medium text-slate-700">
        Type
        <select
          value={filters.type}
          onChange={(event) =>
            onTypeChange(event.target.value as TransactionTypeFilter)
          }
          className="rounded-lg border border-slate-300 px-3 py-2 font-normal text-slate-900 outline-none focus:border-slate-500"
        >
          <option value="all">All types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </label>

      <label className="grid gap-1 text-sm font-medium text-slate-700">
        Category
        <select
          value={filters.category}
          onChange={(event) =>
            onCategoryChange(event.target.value as TransactionCategoryFilter)
          }
          className="rounded-lg border border-slate-300 px-3 py-2 font-normal text-slate-900 outline-none focus:border-slate-500"
        >
          <option value="all">All categories</option>
          {CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}

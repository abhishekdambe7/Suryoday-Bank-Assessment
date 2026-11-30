import { Search } from 'lucide-react';

function HistorySearch({ value, onChange }) {
  return (
    <label className="flex h-[42px] min-w-[220px] flex-1 items-center gap-2 rounded-[10px] border border-slate-300 bg-white px-3 text-slate-500 focus-within:border-blue-800 focus-within:ring-2 focus-within:ring-blue-200 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-400 dark:focus-within:border-indigo-400 dark:focus-within:ring-indigo-950">
      <Search size={16} aria-hidden="true" />
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search by student name"
        aria-label="Search by student name"
        className="h-full min-w-0 flex-1 border-0 bg-transparent p-0 text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-slate-100 dark:placeholder:text-slate-500"
      />
    </label>
  );
}

export default HistorySearch;

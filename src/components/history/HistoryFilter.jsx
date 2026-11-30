function HistoryFilter({ value, onChange }) {
  return (
    <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300 max-sm:w-full">
      <span>Status</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-label="Filter by eligibility status"
        className="h-[42px] min-w-[150px] rounded-[10px] border border-slate-300 bg-white px-3 text-slate-900 outline-none focus:border-blue-800 focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-indigo-400 dark:focus:ring-indigo-950 max-[700px]:w-full"
      >
        <option value="all">All</option>
        <option value="eligible">Eligible</option>
        <option value="not-eligible">Not Eligible</option>
      </select>
    </label>
  );
}

export default HistoryFilter;

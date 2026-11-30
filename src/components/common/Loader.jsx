function Loader({ label = 'Loading...' }) {
  return (
    <div className="flex items-center gap-2.5 py-3 text-sm text-slate-700 dark:text-slate-300" role="status">
      <span className="h-[18px] w-[18px] animate-spin rounded-full border-2 border-blue-100 border-t-blue-900 dark:border-slate-700 dark:border-t-indigo-400" />
      <span>{label}</span>
    </div>
  );
}

export default Loader;

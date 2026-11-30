function RadioGroup({ label, name, value, options, onChange, error, required = false }) {
  return (
    <fieldset className="flex min-w-0 flex-col gap-1.5 border-0 p-0">
      <legend
        className={`text-sm font-semibold text-slate-700 dark:text-slate-200 ${
          required
            ? "required-label before:mr-1 before:font-bold before:text-red-700 before:content-['*'] dark:before:text-red-400"
            : ''
        }`}
      >
        {label}
      </legend>
      <div className="mt-1 flex flex-wrap gap-2">
        {options.map((option) => (
          <label
            key={option.value}
            className={`inline-flex min-h-10 cursor-pointer items-center gap-2 bg-white px-3 text-sm transition dark:bg-slate-900 ${
              value === option.value
                ? 'text-blue-900 dark:text-indigo-200'
                : 'text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              required={required}
              onChange={onChange}
              className="accent-blue-800 dark:accent-indigo-400"
            />
            {option.label}
          </label>
        ))}
      </div>
      {error ? <p className="m-0 text-[13px] text-red-700 dark:text-red-300">{error}</p> : null}
    </fieldset>
  );
}

export default RadioGroup;

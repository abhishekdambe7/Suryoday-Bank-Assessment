function SelectInput({
  label,
  name,
  value,
  onChange,
  groups,
  error,
  placeholder,
  required = false,
}) {
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <label
        htmlFor={name}
        className={`text-sm font-semibold text-slate-700 dark:text-slate-200 ${
          required
            ? "required-label before:mr-1 before:font-bold before:text-red-700 before:content-['*'] dark:before:text-red-400"
            : ''
        }`}
      >
        {label}
      </label>
      <select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className={`h-[42px] w-full rounded-[10px] border bg-white px-3 text-slate-900 outline-none transition focus:ring-2 dark:bg-slate-950 dark:text-slate-100 ${
          error
            ? 'border-red-500 focus:border-red-500 focus:ring-red-200 dark:focus:ring-red-950'
            : 'border-slate-300 focus:border-blue-800 focus:ring-blue-200 dark:border-slate-700 dark:focus:border-indigo-400 dark:focus:ring-indigo-950'
        }`}
        aria-invalid={error ? 'true' : 'false'}
      >
        <option value="">{placeholder}</option>
        {groups.map((group) => (
          <optgroup key={group.label} label={group.label}>
            {group.courses.map((course) => (
              <option key={course} value={course}>
                {course}
              </option>
            ))}
          </optgroup>
        ))}
      </select>
      {error ? <p className="m-0 text-[13px] text-red-700 dark:text-red-300">{error}</p> : null}
    </div>
  );
}

export default SelectInput;

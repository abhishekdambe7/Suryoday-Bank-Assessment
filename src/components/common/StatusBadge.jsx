export function normalizeStatus(status) {
  if (typeof status === 'boolean') {
    return status;
  }

  if (typeof status === 'string') {
    const text = status.trim().toLowerCase();
    if (text === 'true' || text === 'eligible' || text === 'yes') {
      return true;
    }
    if (
      text === 'false' ||
      text === 'not eligible' ||
      text === 'ineligible' ||
      text === 'no'
    ) {
      return false;
    }
  }

  return null;
}

function StatusBadge({ status }) {
  const eligible = normalizeStatus(status);

  if (eligible === true) {
    return <span className="inline-flex min-h-7 items-center rounded-full bg-green-100 px-2.5 text-[13px] font-bold text-green-800 dark:bg-green-950 dark:text-green-300">Eligible</span>;
  }

  if (eligible === false) {
    return <span className="inline-flex min-h-7 items-center rounded-full bg-red-100 px-2.5 text-[13px] font-bold text-red-800 dark:bg-red-950 dark:text-red-300">Not Eligible</span>;
  }

  return <span className="inline-flex min-h-7 items-center rounded-full bg-slate-200 px-2.5 text-[13px] font-bold text-slate-700 dark:bg-slate-700 dark:text-slate-200">Unknown</span>;
}

export default StatusBadge;

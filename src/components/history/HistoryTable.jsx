import StatusBadge from '../common/StatusBadge';

function formatDate(value) {
  if (!value) {
    return '—';
  }

  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? String(value) : date.toLocaleString();
}

function HistoryTable({ records }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <table className="w-full min-w-[640px] border-collapse">
        <thead className="bg-slate-50 text-slate-600 dark:bg-slate-800/70 dark:text-slate-300">
          <tr>
            <th className="border-b border-slate-200 px-4 py-3.5 text-left text-[13px] font-semibold dark:border-slate-700">Student Name</th>
            <th className="border-b border-slate-200 px-4 py-3.5 text-left text-[13px] font-semibold dark:border-slate-700">Course Applied</th>
            <th className="border-b border-slate-200 px-4 py-3.5 text-left text-[13px] font-semibold dark:border-slate-700">Eligibility Status</th>
            <th className="border-b border-slate-200 px-4 py-3.5 text-left text-[13px] font-semibold dark:border-slate-700">Submission Date</th>
          </tr>
        </thead>
        <tbody className="text-sm text-slate-700 dark:text-slate-300">
          {records.map((record) => (
            <tr key={record.id}>
              <td className="border-b border-slate-200 px-4 py-3.5 dark:border-slate-800">{record.studentName}</td>
              <td className="border-b border-slate-200 px-4 py-3.5 dark:border-slate-800">{record.course}</td>
              <td className="border-b border-slate-200 px-4 py-3.5 dark:border-slate-800"><StatusBadge status={record.status} /></td>
              <td className="border-b border-slate-200 px-4 py-3.5 dark:border-slate-800">{formatDate(record.submittedAt)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default HistoryTable;

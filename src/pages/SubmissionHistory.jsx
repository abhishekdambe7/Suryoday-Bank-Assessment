import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Loader from '../components/common/Loader';
import ErrorMessage from '../components/common/ErrorMessage';
import { normalizeStatus } from '../components/common/StatusBadge';
import HistorySearch from '../components/history/HistorySearch';
import HistoryFilter from '../components/history/HistoryFilter';
import HistoryTable from '../components/history/HistoryTable';
import EligibilityStatistics from '../components/history/EligibilityStatistics';
import { fetchHistory } from '../redux/slices/historySlice';
import {
  selectHistoryRecords,
  selectHistoryLoading,
  selectHistoryError,
} from '../redux/selectors';

function mapRecord(item, index) {
  const record = item && typeof item === 'object' ? item : {};
  const status = record.eligible ?? record.eligibilityStatus ?? record.status;

  return {
    id: record.id || record.submissionId || index,
    studentName: record.studentName || record.name || '—',
    course: record.desiredCourse || record.courseApplied || record.course || '—',
    status,
    eligible: normalizeStatus(status),
    submittedAt: record.submissionDate || record.submittedAt || record.createdAt || record.timestamp || record.date || '',
  };
}

function SubmissionHistory({ theme }) {
  const dispatch = useDispatch();
  const records = useSelector(selectHistoryRecords);
  const loading = useSelector(selectHistoryLoading);
  const error = useSelector(selectHistoryError);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    dispatch(fetchHistory());
  }, [dispatch, reloadKey]);

  const normalizedRecords = records.map(mapRecord);
  const filteredRecords = normalizedRecords.filter((record) => {
    const matchesName = record.studentName
      .toLowerCase()
      .includes(search.trim().toLowerCase());

    const matchesStatus =
      statusFilter === 'all' ||
      (statusFilter === 'eligible' && record.eligible === true) ||
      (statusFilter === 'not-eligible' && record.eligible === false);

    return matchesName && matchesStatus;
  });

  return (
    <section className="w-full">
      <div className="mb-5">
        <h1 className="mb-1.5 text-2xl font-bold text-blue-900 dark:text-indigo-200 min-[801px]:text-[28px]">Submission History</h1>
        <p className="mb-5 text-slate-500 dark:text-slate-400">Your previous eligibility checks appear here.</p>
      </div>

      <div className="mb-4 flex flex-wrap gap-3">
        <HistorySearch value={search} onChange={setSearch} />
        <HistoryFilter value={statusFilter} onChange={setStatusFilter} />
        <button
          type="button"
          className="h-[42px] rounded-[10px] border border-blue-200 bg-white px-4 font-semibold text-blue-900 transition hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-70 dark:border-indigo-800 dark:bg-slate-900 dark:text-indigo-200 dark:hover:bg-slate-800"
          onClick={() => setReloadKey((value) => value + 1)}
          disabled={loading}
        >
          Refresh
        </button>
      </div>

      {loading ? <Loader label="Loading submissions..." /> : null}

      {!loading && error ? (
        <div className="rounded-[14px] border border-slate-200 bg-white p-7 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <ErrorMessage>{error}</ErrorMessage>
          <button type="button" className="mt-4 min-h-10 rounded-lg border border-blue-200 bg-white px-4 font-semibold text-blue-900 transition hover:bg-blue-50 dark:border-indigo-800 dark:bg-slate-900 dark:text-indigo-200 dark:hover:bg-slate-800" onClick={() => setReloadKey((value) => value + 1)}>
            Try Again
          </button>
        </div>
      ) : null}

      {!loading && !error && records.length === 0 ? (
        <div className="rounded-[14px] border border-slate-200 bg-white p-7 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <p className="m-0 text-slate-600 dark:text-slate-300">No submissions yet.</p>
        </div>
      ) : null}

      {!loading && !error && filteredRecords.length > 0 ? (
        <EligibilityStatistics records={filteredRecords} theme={theme} />
      ) : null}

      {!loading && !error && records.length > 0 && filteredRecords.length === 0 ? (
        <div className="rounded-[14px] border border-slate-200 bg-white p-7 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <p className="m-0 text-slate-600 dark:text-slate-300">No records match your search.</p>
        </div>
      ) : null}

      {!loading && !error && filteredRecords.length > 0 ? (
        <HistoryTable records={filteredRecords} />
      ) : null}
    </section>
  );
}

export default SubmissionHistory;
